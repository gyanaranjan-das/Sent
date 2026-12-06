<div align="center">
  <img src="frontend/public/branding/sent-s-logo.png" alt="SENT logo" width="56" height="56" />
  <h1>SENT</h1>
  <p><strong>Describe it. Refine it. Send it.</strong></p>
  <p>Open-source AI email writing studio built with React, Express, Groq, and Resend.</p>
</div>

## Features

- **Generate (`/app/write`):** Turn natural-language prompts into structured `{ subject, body }` drafts.
- **Improve & Rewrite (`/app/improve`, `/app/rewrite`):** Fix grammar, polish clarity, or switch across 5 tones and 3 lengths with side-by-side comparison.
- **Personas (`/app/personas`):** 12 built-in roles + Custom Persona Builder (`localStorage`).
- **Copy & Optional Delivery:** One-click clipboard copy or explicit user-confirmed sending via Resend.

## Quick Start

```bash
# 1. Backend
cd backend && npm install && cp .env.example .env
# Add GROQ_API_KEY (and optionally RESEND_API_KEY + RESEND_FROM_EMAIL)
npm run dev

# 2. Frontend (new terminal)
cd frontend && npm install && cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Tests & Build

```bash
cd backend && npm run lint && npm test
cd frontend && npm run lint && npm test && npm run build
```

## Docs

[Backend](backend/README.md) · [Frontend](frontend/README.md) · [API Reference](docs/api-reference.md) · [Self-Hosting](docs/self-hosting.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)
