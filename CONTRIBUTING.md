# Contributing to SENT

Thank you for your interest in contributing to **SENT**! We welcome bug reports, documentation improvements, AI quality feedback, persona proposals, and pull requests.

## Getting Started

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your-username>/Sent.git
   cd Sent
   ```
3. **Create a feature branch** using a descriptive prefix:
   - `feature/<topic>` (e.g., `feature/openai-provider`)
   - `fix/<topic>` (e.g., `fix/email-generation-error`)
   - `docs/<topic>` (e.g., `docs/self-hosting-guide`)
   - `test/<topic>` (e.g., `test/ai-generation`)

## Development Setup

See [docs/development-guide.md](docs/development-guide.md) for full local setup instructions.

```bash
# Backend
cd backend && npm install && cp .env.example .env && npm run dev

# Frontend (new terminal)
cd frontend && npm install && cp .env.example .env && npm run dev
```

## Code & Commit Standards

- Use JavaScript **ES Modules** (`import`/`export`).
- Keep backend logic modular (controller → service → integration/AI).
- Validate all external inputs with **Zod**.
- Never commit `.env` files, API keys, or private credentials.
- Run tests and linters before opening a Pull Request:
  ```bash
  cd backend && npm test && npm run lint
  cd frontend && npm test && npm run lint && npm run build
  ```
- Follow Conventional Commits (e.g., `feat: ...`, `fix: ...`, `docs: ...`, `test: ...`, `refactor: ...`).

## Proposing Official Personas

1. Review existing personas in `backend/src/personas/predefined/persona-library.js`.
2. Add your persona configuration following `persona.schema.js` or open a **Persona Contribution Proposal** issue.
3. Ensure no unverified claims or unsafe instructions are included.
