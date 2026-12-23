// The support instance on the support eAgent: its profile (instructions.md) and its knowledge (knowledge.md).
//   EAGENT_URL=… EAGENT_TOKEN_FILE=… node setup.mjs
import fs from 'node:fs'
const E = process.env.EAGENT_URL, T = fs.readFileSync(process.env.EAGENT_TOKEN_FILE, 'utf8').trim()
const here = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8')
const call = async (method, path, body) => {
  const r = await fetch(E + path, { method, headers: { authorization: `Bearer ${T}`, 'content-type': 'application/json' }, body: JSON.stringify(body) })
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(`${method} ${path}: ${r.status} ${JSON.stringify(j).slice(0, 200)}`); return j
}
await call('PUT', '/api/v1/instances/averato-support', {
  name: 'Averato support assistant', kind: 'software',
  description: 'Answers Averato Messenger support cases in Bulgarian or English; hands a case to a person when needed.',
  // the facts are short: in the instructions themselves (no embeddings server needed, nothing to search)
  // the app's exact labels (labels.md: a copy of the Messenger's docs/APP_LABELS_FOR_SUPPORT.md, kept in step with it)
  instructions: `${here('instructions.md')}\n\n# The facts\n\n${here('knowledge.md')}\n\n${here('labels.md')}`, docs_domain: 'averato-support', tools: [],
  fast_path: false, model: process.env.LLM_MODEL || 'Qwen3-Coder-Next', max_tool_rounds: 3 })
const p = await call('GET', '/api/v1/instances/averato-support')
console.log('instance set up:', p.profile?.name, '| instructions', p.profile?.instructions?.length, 'characters')
