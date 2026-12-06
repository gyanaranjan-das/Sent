# Development Guide

## Prerequisites

- Node.js 20+ (tested on Node 26)
- npm 10+
- A Groq API key (`GROQ_API_KEY`)
- Optional: A Resend API key (`RESEND_API_KEY`) and verified sender (`RESEND_FROM_EMAIL`)

## Local Setup

```bash
# 1. Backend
cd backend
npm install
cp .env.example .env
npm run dev

# 2. Frontend
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Verification Commands

```bash
# Backend unit & Supertest integration tests + ESLint
cd backend
npm test
npm run lint

# Frontend Vitest + React Testing Library tests, ESLint, and Vite build
cd frontend
npm test
npm run lint
npm run build
```
