# SENT — AI-Powered Email Writing & Communication Assistant

**Describe it. Refine it. Send it.**

SENT is an open-source, self-hostable AI email-writing assistant built with React, Vite, Node.js, Express, Groq, and Resend. It transforms short natural-language descriptions or rough drafts into structured, grammatically accurate, tone-controlled emails—without the bloat of a full email client or mandatory database.

## Key Capabilities

- **AI Email Generation (`/app/write`):** Turn brief descriptions and optional context into complete subject lines and email bodies.
- **5 Writing Tones & 3 Lengths:** `Formal`, `Friendly`, `Concise`, `Professional`, `Persuasive` × `Short`, `Medium`, `Detailed`.
- **Draft Improvement & Rewriting (`/app/improve`, `/app/rewrite`):** Fix grammar/clarity, shorten, expand, or transform tone while comparing against your original draft.
- **AI Persona Management (`/app/personas`):** 12 built-in roles (CEO, Hiring Manager, Professor, Technical PM, etc.), a Custom Persona Builder, and a Persona Request workflow.
- **Interactive Editor & Export:** Separated AI baseline vs. editable draft state, one-click clipboard copy, and optional explicit delivery via **Resend**.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS, Radix UI, Lucide React, Axios, React Router, React Hot Toast, Zod
- **Backend:** Node.js (ES Modules), Express.js, Zod, Groq SDK, Resend SDK, Helmet, CORS, Express Rate Limit, Pino
- **Testing:** Vitest, Supertest, React Testing Library

## Quick Start

### 1. Clone & Configure Backend

```bash
cd backend
npm install
cp .env.example .env
# Add GROQ_API_KEY (and optionally RESEND_API_KEY + RESEND_FROM_EMAIL)
npm run dev
```

### 2. Configure & Start Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` in your browser.

## Documentation

- [Architecture Overview](docs/architecture.md)
- [AI Provider & Prompt Architecture](docs/ai-architecture.md)
- [Persona Management System](docs/persona-system.md)
- [REST API Reference](docs/api-reference.md)
- [Development Guide](docs/development-guide.md)
- [Self-Hosting Guide](docs/self-hosting.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## Running Tests & Linters

```bash
# Backend (15 Vitest + Supertest tests)
cd backend && npm test && npm run lint

# Frontend (6 Vitest + React Testing Library tests & production build)
cd frontend && npm test && npm run lint && npm run build
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening a Pull Request.
