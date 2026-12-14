# AI (`src/ai`)

Gemini integration, prompt templates, and chat/order parsers.

- `prompts/` — System prompts for Magic Paste, Missing Info Check, etc.
- `parsers/` — Parsers and structured output helpers (`demoParser.ts` is currently a browser-only placeholder for the landing demo).

**Rules:**
1. Call Gemini **only from the server** so the API key never reaches the browser.
2. Use made-up sample chats while on the free tier (privacy rule).
