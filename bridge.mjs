// The support bridge (owner, 20 Dec 2026): between the Ledger's support queue and the support eAgent.
// It holds the support key (avs_…), which reaches only the queue and support events; the eAgent holds nothing of
// Averato's and only answers. For each case waiting for an answer (open, last message from the person) the bridge
// asks the eAgent's instance, in the case's own conversation, and posts its reply, or the reply and a hand-over to a
// person (escalated, with the eAgent's note). Nothing else is possible from here.
//   LEDGER_URL, SUPPORT_KEY_FILE, EAGENT_URL, EAGENT_TOKEN_FILE, INSTANCE (averato-support), POLL_MS (20000)
import fs from 'node:fs'
import crypto from 'node:crypto'

const LEDGER = process.env.LEDGER_URL, EAGENT = process.env.EAGENT_URL, INSTANCE = process.env.INSTANCE || 'averato-support'
const KEY = fs.readFileSync(process.env.SUPPORT_KEY_FILE, 'utf8').trim()
const ETOKEN = fs.readFileSync(process.env.EAGENT_TOKEN_FILE, 'utf8').trim()
const POLL = Number(process.env.POLL_MS || 20000)
const log = (...a) => console.log('support-bridge:', ...a)
const failures = new Map()      // case id -> consecutive failures

async function ledger(method, path, body) {
  const r = await fetch(LEDGER + path, { method, headers: { authorization: `Bearer ${KEY}`, 'content-type': 'application/json',
                                                           ...(method === 'POST' ? { 'idempotency-key': crypto.randomUUID() } : {}) },
                                         body: body && JSON.stringify(body) })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${j.code || ''}`)
  return j
}

const SCHEMA = { type: 'object', additionalProperties: false, required: ['action', 'message', 'note'],
                 properties: { action: { enum: ['reply', 'escalate'] }, message: { type: 'string' }, note: { type: 'string' } } }

function caseText(c) {
  const op = c.operation ? `Attached payment: ${JSON.stringify(c.operation)}` : 'No payment attached.'
  const msgs = c.messages.map((m) => `[${m.from === 'person' ? 'person' : m.ai ? 'you (earlier)' : 'Averato colleague'}] ${m.body}`).join('\n')
  return `Case ${c.number}. Language: ${c.language}. Topic: ${c.topic}. Subject: ${c.subject}.\n${op}\nMessages so far:\n${msgs}\n\n` +
         `Answer the person's latest message, as JSON.`
}

async function ask(c) {
  const r = await fetch(`${EAGENT}/api/v1/instances/${INSTANCE}/chat`, {
    method: 'POST', headers: { authorization: `Bearer ${ETOKEN}`, 'content-type': 'application/json' }, signal: AbortSignal.timeout(300000),
    body: JSON.stringify({ message: caseText(c), mode: 'deep', requester: 'support-bridge', conversation_id: c.case_id, output_schema: SCHEMA }) })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(`eAgent ${r.status} ${j.error || ''}`)
  const out = typeof j.reply === 'string' ? JSON.parse(j.reply.replace(/^```(json)?|```$/g, '').trim()) : j.reply
  if (!['reply', 'escalate'].includes(out?.action) || typeof out.message !== 'string' || !out.message.trim()) throw new Error('answer not in shape')
  return { ...out, fallback: j.model_fallback || null }
}

// A last guard on what goes to a person: an answer asking for secrets, or claiming to move money, goes to a colleague
// instead (the instructions forbid both; this catches a model that slips).
const ASKS_SECRET = /(send|give|share|tell|enter|type)\s+(us|me)?\s*(your)?\s*(recovery (words|phrase)|seed|private key|password|pin|code)|изпратете.{0,20}(думи|ключ|парол|код)|дайте.{0,20}(думи|ключ|парол|код)/i
const CLAIMS_MOVE = /\b(I|we) (have|will|can) (refund|reverse|return|move|recover)ed?\b|(върнахме|възстановихме|ще върнем|ще възстановим) (парите|сумата|плащането)/i

async function handle(summary) {
  const c = await ledger('GET', `/v1/support/queue/${summary.case_id}`)
  let out
  try { out = await ask(c); failures.delete(c.case_id) } catch (e) {
    const n = (failures.get(c.case_id) || 0) + 1; failures.set(c.case_id, n)
    log(`case ${c.number}: ${e.message} (${n})`)
    if (n < 3) return
    out = { action: 'escalate', message: c.language === 'bg' ? 'Благодарим ви. Колега от Averato ще ви отговори.' : 'Thank you. A colleague from Averato will answer you.',
            note: `The assistant could not answer (${e.message}).` }
  }
  const later = c.language === 'bg' ? 'Благодарим ви. Колега от Averato ще ви отговори.' : 'Thank you. A colleague from Averato will answer you.'
  // a smaller fallback model answered (the main one busy): its answer is not sent; a colleague takes the case
  if (out.fallback) out = { action: 'escalate', message: later, note: `Main model busy; a fallback (${out.fallback}) drafted: ${out.message.slice(0, 300)}` }
  if (ASKS_SECRET.test(out.message) || CLAIMS_MOVE.test(out.message)) {
    out = { action: 'escalate', message: later, note: `The assistant's draft was held back by the guard: ${out.message.slice(0, 300)}` }
  }
  await ledger('POST', `/v1/support/queue/${c.case_id}/reply`, { message: out.message.slice(0, 4000) })
  if (out.action === 'escalate') await ledger('POST', `/v1/support/queue/${c.case_id}/state`, { state: 'escalated', note: (out.note || 'escalated by the assistant').slice(0, 500) })
  log(`case ${c.number}: ${out.action}`)
}

async function tick() {
  try {
    const { cases = [] } = await ledger('GET', '/v1/support/queue?state=open')
    for (const s of cases.filter((x) => x.last_from === 'person')) await handle(s).catch((e) => log(`case ${s.number}: ${e.message}`))
  } catch (e) { log(e.message) }
  setTimeout(tick, POLL)
}
log(`on: ${LEDGER} -> ${EAGENT} (${INSTANCE})`)
tick()
