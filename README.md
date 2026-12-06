# SENT — AI-Powered Email Writing & Communication Assistant

**Describe it. Refine it. Send it.**

SENT is a full-stack MVP web application for AI-assisted email generation, rewriting, grammar/clarity refinement, editing, copying, and optional delivery via Resend.

## Project Structure

- `backend/` — Node.js + Express REST API (`/api/v1`) with Groq LLM integration and Resend email delivery.
- `frontend/` — React + Vite + Tailwind CSS composition studio.

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Add your GROQ_API_KEY, GROQ_MODEL, RESEND_API_KEY, and RESEND_FROM_EMAIL
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints (`/api/v1`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Server health & capability status |
| `POST` | `/emails/generate` | Generate a new email from natural-language instructions |
| `POST` | `/emails/improve` | Improve grammar, clarity, length, or polish of an existing draft |
| `POST` | `/emails/rewrite` | Rewrite an email using a selected tone and length |
| `POST` | `/emails/send` | Send an email explicitly via Resend |

## Running Backend Tests

```bash
cd backend
npm test
```
