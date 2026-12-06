# Changelog

All notable changes to **SENT** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [0.1.0] — Unreleased (Initial Public MVP)

### Added
- **Frontend Workspace (`frontend/`):** React + Vite + Tailwind CSS + Radix UI studio with Landing Page (`/`), Write (`/app/write`), Improve (`/app/improve`), Rewrite (`/app/rewrite`), and Personas (`/app/personas`).
- **Backend REST API (`backend/`):** Node.js + Express (`/api/v1`) with Helmet, CORS, rate limiting, Pino structured logging, and Zod request/response validation.
- **AI Integration:** Groq SDK provider with structured JSON output (`{ subject, body }`), anti-hallucination prompt guardrails, and transient retry handling.
- **Persona Management System:** 12 official built-in personas, Custom Persona Builder (LocalStorage + API validation), and Persona Request submission.
- **Email Delivery & Export:** One-click plain-text clipboard copy and optional Resend API delivery with explicit user confirmation.
- **SEO & Discovery:** `entitymap.json`, `sitemap.xml`, `/sitemap`, `/topical-map`, and `/ai-info`.
- **Testing & CI:** Vitest + Supertest (backend) and Vitest + React Testing Library (frontend).
