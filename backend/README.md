# SENT Backend (`/api/v1`)

Modular Node.js + Express REST API (ES Modules) powering AI email generation, draft improvement, rewriting, persona management, and optional Resend email delivery.

## Directory Layout

```text
backend/src/
├── ai/                  # Groq client, centralized AI service, JSON parser, error handler & prompt templates
├── config/              # Env, CORS, Groq, and Resend configuration
├── constants/           # Supported writing tones, lengths, and improvement modes
├── integrations/        # Resend plain-text delivery client
├── middleware/          # Zod validator, rate limiters, 404, and centralized error handler
├── modules/
│   ├── email-generation/
│   ├── email-improvement/
│   ├── email-rewrite/
│   └── email-delivery/
├── personas/            # 12 official personas, Zod schemas, context builder, repo & routes
├── routes/              # Health route & /api/v1 router
├── utils/               # Pino logger (redacted), ApiError, ApiResponse, text/email formatters
└── validators/          # Reusable Zod request schemas
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/v1/health` | Server health & `aiConfigured` / `emailDeliveryConfigured` flags |
| `POST` | `/api/v1/emails/generate` | Generate `{ subject, body, tone, length }` from description & optional persona |
| `POST` | `/api/v1/emails/improve` | Improve existing draft (`polish`, `grammar`, `shorten`, `expand`) |
| `POST` | `/api/v1/emails/rewrite` | Rewrite email in a target tone and length |
| `POST` | `/api/v1/emails/send` | Submit plain-text email via Resend (`{ to, subject, body }`) |
| `GET` | `/api/v1/personas` | List all 12 official built-in personas |
| `GET` | `/api/v1/personas/:id` | Get a specific persona by ID |
| `POST` | `/api/v1/personas/custom` | Create a custom persona |
| `PUT` | `/api/v1/personas/custom/:id` | Update a custom persona (`403` on official personas) |
| `DELETE` | `/api/v1/personas/custom/:id` | Delete a custom persona (`403` on official personas) |
| `POST` | `/api/v1/personas/requests` | Submit a new official persona request (persisted to `backend/data/persona-requests.json`) |

## Scripts

```bash
npm run dev      # Start with node --watch
npm start        # Production start
npm test         # Run 15 Vitest unit & Supertest integration tests
npm run lint     # Run ESLint across src/ and tests/
npm run format   # Format with Prettier
```
