# Self-Hosting Guide

SENT is designed to be self-hosted without a database.

## Backend Deployment (Render / Railway / VPS)

1. Set environment variables in your host:
   - `NODE_ENV=production`
   - `PORT=5000` (or platform-assigned port)
   - `CLIENT_URL=https://your-frontend-domain.com`
   - `GROQ_API_KEY=your_groq_api_key`
   - `GROQ_MODEL=openai/gpt-oss-120b` (or any model enabled on your Groq key)
   - Optional for email delivery:
     - `RESEND_API_KEY=your_resend_api_key`
     - `RESEND_FROM_EMAIL=verified@your-domain.com`
2. Start command: `npm start` inside `backend/`.
3. Verify `GET /api/v1/health` returns `200 OK`.

## Frontend Deployment (Vercel / Netlify / Static Host)

1. Set build environment variable:
   - `VITE_API_BASE_URL=https://your-backend-domain.com/api/v1`
2. Build command: `npm run build` inside `frontend/`.
3. Output directory: `frontend/dist`.
4. Ensure SPA rewrites route all non-asset paths to `/index.html`.
