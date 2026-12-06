# SENT Architecture

SENT is a modular full-stack monolith consisting of two independently runnable JavaScript (ES Modules) applications:

- **`frontend/`**: React 19 + Vite + Tailwind CSS + Radix UI client application.
- **`backend/`**: Node.js + Express REST API (`/api/v1`) integrating Groq (AI) and Resend (optional email delivery).

## Design Principles

1. **No Mandatory Database:** Built-in personas live in static JS config, custom personas persist in browser `localStorage` (`sent_custom_personas_v1`), and persona requests persist to `backend/data/persona-requests.json`.
2. **Backend-Only Secrets:** `GROQ_API_KEY` and `RESEND_API_KEY` are never exposed to Vite or browser code.
3. **Controller → Service → Integration Separation:** Route handlers validate payloads with Zod and delegate to services; AI and Resend clients live in isolated modules.
4. **Explicit Human Control:** Email delivery requires explicit user confirmation and never triggers automatically.
