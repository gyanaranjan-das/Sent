# AI Provider & Prompt Architecture

## Centralized AI Gateway

All email generation, improvement, and rewriting flows share one centralized AI service (`backend/src/ai/ai.service.js`):

1. **Prompt Builder (`backend/src/ai/prompt-builder.js`):** Combines `BASE_SYSTEM_PROMPT` with task-specific user prompts (`generate.prompt.js`, `improve.prompt.js`, `rewrite.prompt.js`), tone instructions (`tone.prompt.js`), and optional `personaContext`.
2. **Provider Transport (`ai.service.js`, `ai.client.js`):** Calls Groq using `response_format: { type: 'json_object' }`, request timeouts, and bounded transient retries (max 2 attempts for 429/5xx/network errors). Accepts a custom transport for testing or future providers (e.g., OpenAI, Ollama).
3. **Response Parser (`ai-response.parser.js`):** Strips accidental markdown fences, parses JSON, validates `{ subject, body }` via Zod, and normalizes whitespace.
4. **Error Handler (`ai-error.handler.js`):** Normalizes auth, rate-limit, timeout, token-limit, and provider errors into safe `ApiError` responses.

## Anti-Hallucination & Safety Rules

- System instructions forbid inventing personal details, dates, times, attachments, metrics, or commitments not provided by the user.
- Custom persona instructions are wrapped as untrusted style preferences and cannot override system rules.
