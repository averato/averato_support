# averato_support

The **support assistant** of the Averato payment system: an AI agent (an eAgent instance) that answers people's
support cases from the Messenger, in Bulgarian or English, and hands a case to a person when it should. **It is
marked as AI and holds no power over accounts.** It only reads the case and answers.

| File | What |
|---|---|
| `bridge.mjs` | between the Ledger's support queue and the eAgent: for each case waiting for an answer, it asks the assistant in that case's own conversation and posts its reply, or the reply and a hand-over to a person |
| `setup.mjs` | sets up the assistant's instance: its instructions, knowledge and the app's labels |
| `instructions.md` | how it answers: language, tone, what it never says or does, when it hands over (fraud warnings first) |
| `knowledge.md` | what it knows about the payment system |
| `labels.md` | the app's exact labels, so its directions match the screens |

The bridge holds the support key (`avs_…`). That key reaches only the support queue and support events.

```sh
LEDGER_URL=… SUPPORT_KEY_FILE=… EAGENT_URL=… EAGENT_TOKEN_FILE=… node bridge.mjs
EAGENT_URL=… EAGENT_TOKEN_FILE=… node setup.mjs
```

Licence: Apache-2.0 (LICENSE, NOTICE). Security: SECURITY.md (reports about prompt injection are welcome).
Contributing: CONTRIBUTING.md. Contact: contact@averato.com.
