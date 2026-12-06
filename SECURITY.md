# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in **SENT** (such as credential exposure, prompt injection bypasses, XSS, or email delivery abuse), **please do not disclose it publicly** in GitHub Issues or Discussions.

Instead, report it privately to the maintainer:
- **Email:** `dasgyanaranjan835@gmail.com`

Please include:
- A clear description of the vulnerability and its potential impact.
- Steps to reproduce or a minimal proof of concept.
- Affected files or endpoints, if known.

We will acknowledge receipt promptly and work on a fix before any public disclosure.

## Security Practices in SENT

- API keys (`GROQ_API_KEY`, `RESEND_API_KEY`) must only reside in backend environment variables (`backend/.env`) and never in `frontend/`.
- All API payloads and AI JSON responses are validated with **Zod**.
- Custom persona instructions are treated as untrusted user data and isolated from system safety rules.
- Email delivery via Resend requires explicit user confirmation and never auto-sends.
