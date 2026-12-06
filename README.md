<div align="center">
  <img src="frontend/public/branding/sent-s-logo.png" alt="SENT folded S mark" width="64" height="64" />
  <h1>SENT</h1>
  <p><strong>Describe it. Refine it. Send it.</strong></p>
  <p>An open-source, self-hostable AI email writing studio built with React, Vite, Express, Groq, and Resend.</p>
</div>

---

## Why SENT Exists

Most people don't want another chatbot window where they have to copy-paste around conversational filler, nor do they want to hand over their Gmail OAuth tokens to a third-party inbox.

**SENT** is a focused writing utility:
- **Structured Output Only:** Every AI call returns schema-validated `{ subject, body }` JSON directly into an editable workspace.
- **Zero Hallucinated Facts:** System prompts forbid inventing dates, attachments, metrics, or commitments you never supplied.
- **Human-Controlled Editing:** Your manual edits stay separate from the AI baseline—compare originals, revert anytime, copy plain text, or explicitly confirm delivery via Resend.
- **No Mandatory Database:** Runs locally in minutes with static official personas, `localStorage` custom personas, and file-backed persona requests.

---

## Core Workflow

```text
Describe Intent  ──▶  Pick Tone, Length & Persona  ──▶  Groq JSON Inference  ──▶  Edit & Compare  ──▶  Copy / Send (Resend)
```

| Capability | Route | What It Does |
|---|---|---|
| **Landing & Live Preview** | `/` | Product overview, interactive tone switcher, 4-step live pipeline preview, and FAQ |
| **Write Email** | `/app/write` | Generate complete subject + body from natural-language descriptions and optional context |
| **Improve Email** | `/app/improve` | Fix grammar, polish clarity, shorten, or expand drafts with side-by-side original comparison |
| **Rewrite Email** | `/app/rewrite` | Transform existing emails across 5 tones and 3 lengths without altering factual meaning |
| **Persona Studio** | `/app/personas` | 12 built-in roles, Custom Persona Builder (`localStorage`), and official persona requests |
| **Discovery & SEO** | `/topical-map`, `/ai-info`, `/sitemap` | Pillar-cluster map, ICP keyword matrix, canonical AI facts, and `/entitymap.json` |

---

## Architecture

```text
sent/
├── frontend/              # React 19 + Vite + Tailwind CSS + Radix UI (see frontend/README.md)
├── backend/               # Node.js + Express REST API /api/v1 (see backend/README.md)
├── docs/                  # Architecture, AI design, API reference, self-hosting guides
└── .github/               # GitHub Actions CI, Dependabot, Issue & PR templates
```

---

## Quick Start

### Prerequisites
- **Node.js** `>= 20` (tested on `v26.13.0`)
- A **Groq API key** (`GROQ_API_KEY`)
- *(Optional)* A **Resend API key** (`RESEND_API_KEY`) and verified sender (`RESEND_FROM_EMAIL`) for live email delivery

### 1. Start the Backend API

```bash
cd backend
npm install
cp .env.example .env
# Edit backend/.env and add your GROQ_API_KEY (and optional RESEND_API_KEY)
npm run dev
```

### 2. Start the Frontend Studio

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `PORT` | No | `5000` | Express server port |
| `NODE_ENV` | No | `development` | `development` allows any `localhost` / `127.0.0.1` origin via CORS |
| `CLIENT_URL` | No | `http://localhost:5173` | Allowed frontend origin(s), comma-separated |
| `GROQ_API_KEY` | Yes (for AI) | — | Groq API key (never exposed to frontend) |
| `GROQ_MODEL` | No | `openai/gpt-oss-120b` | Supported Groq chat model ID |
| `RESEND_API_KEY` | Optional | — | Resend API key for email delivery |
| `RESEND_FROM_EMAIL` | Optional | — | Verified Resend sender address (e.g. `onboarding@resend.dev`) |

### Frontend (`frontend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_BASE_URL` | No | `http://localhost:5000/api/v1` | Backend REST API base URL |

---

## Verification & Quality Checks

All tests run cleanly without live API keys (external providers are mocked in automated suites):

```bash
# Backend: ESLint + 15 Vitest & Supertest tests
cd backend && npm run lint && npm test

# Frontend: ESLint + 6 Vitest & React Testing Library tests + Vite production build
cd frontend && npm run lint && npm test && npm run build
```

---

## Documentation

| Guide | Purpose |
|---|---|
| [Backend README](backend/README.md) | Express modules, AI pipeline, personas, and API endpoints |
| [Frontend README](frontend/README.md) | React module layout, hooks, theme tokens, and build |
| [Architecture](docs/architecture.md) | System boundaries and database-free design |
| [AI Architecture](docs/ai-architecture.md) | Prompt builder, JSON parser, and safety guardrails |
| [Persona System](docs/persona-system.md) | Official library, custom builder, and precedence rules |
| [API Reference](docs/api-reference.md) | Full `/api/v1` request and response contracts |
| [Development Guide](docs/development-guide.md) | Local setup and testing commands |
| [Self-Hosting Guide](docs/self-hosting.md) | Production deployment checklist |

---

## Contributing & Security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening a Pull Request.
- Report security vulnerabilities privately following [SECURITY.md](SECURITY.md).
- Track release notes in [CHANGELOG.md](CHANGELOG.md).
