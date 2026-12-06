# SENT Frontend

React 19 + Vite + Tailwind CSS + Radix UI workspace for composing, refining, comparing, copying, and sending emails.

## Directory Layout

```text
frontend/
├── public/
│   ├── branding/        # Standalone folded S mark
│   ├── favicon/         # Browser favicon
│   ├── entitymap.json   # Schema.org JSON-LD entity graph
│   └── sitemap.xml      # XML sitemap
└── src/
    ├── components/      # Layout (Navbar, Footer, WorkspaceSidebar), UI primitives (Radix), Reveal, ErrorBoundary
    ├── constants/       # Writing tones, email lengths, improvement modes, quick examples
    ├── data/            # Topical map, info gain stack & ICP keyword research data
    ├── hooks/           # useEmailGeneration, useEmailImprovement, useEmailRewrite, useEmailDelivery, useClipboard, usePersonas
    ├── modules/         # Feature modules: landing-page, dashboard, email-generation, email-editor, personas, etc.
    ├── pages/           # About, Sitemap, TopicalMap, AiInfo, NotFound
    ├── services/        # Centralized Axios client & endpoint services
    └── utils/           # Client-side Zod form schemas & email formatting helpers
```

## Routes

| Route | View |
|---|---|
| `/` | Landing page with interactive tone preview, animated 4-step workflow, and FAQ |
| `/app/write` | AI email generation workspace |
| `/app/improve` | Draft improvement workspace with Original vs. Improved comparison |
| `/app/rewrite` | Tone and length rewriting workspace |
| `/app/personas` | Official Persona Library, Custom Persona Builder (`localStorage`), and Request form |
| `/about`, `/topical-map`, `/ai-info`, `/sitemap` | Product, SEO architecture, AI facts, and HTML sitemap pages |

## Scripts

```bash
npm run dev      # Start Vite dev server (default port 5173)
npm run build    # Production build with route-level lazy chunking
npm test         # Run 6 Vitest + React Testing Library tests
npm run lint     # Run ESLint across src/ and tests/
npm run format   # Format with Prettier
```
