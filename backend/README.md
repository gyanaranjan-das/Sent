# SENT Backend (`/api/v1`)

Node.js + Express REST API (ES Modules) for AI email generation, improvement, rewriting, personas, and Resend delivery.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Required in `.env`: `GROQ_API_KEY` (and `GROQ_MODEL`, default `openai/gpt-oss-120b`). Optional for sending: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`.

## Endpoints

- `GET /api/v1/health`
- `POST /api/v1/emails/generate` · `/improve` · `/rewrite` · `/send`
- `GET /api/v1/personas` · `GET /api/v1/personas/:id`
- `POST|PUT|DELETE /api/v1/personas/custom` · `POST /api/v1/personas/requests`

## Scripts

```bash
npm run dev   # Watch mode
npm test      # 15 Vitest + Supertest tests
npm run lint  # ESLint
```
