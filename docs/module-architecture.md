# SENT — Module Architecture

## Frontend Modules (`frontend/src/`)
- **Application Shell**: `App.jsx`, `components/layout/Navbar.jsx`, `components/layout/Footer.jsx`, `components/feedback/ErrorBoundary.jsx`
- **Branding & Identity**: `modules/branding/BrandLogo.jsx`, `public/branding/sent-s-logo.png`, `public/favicon/sent-s-logo.png`
- **Landing Page**: `modules/landing-page/LandingPage.jsx` (`/`)
- **Dashboard / Workspace**: `modules/dashboard/DashboardPage.jsx` (`/workspace`, `/dashboard`)
- **Email Generation & Improvement**: `modules/email-generation/ComposePanel.jsx`
- **Tone Selection**: `modules/tone-selection/ToneSelector.jsx`
- **Length Control**: `modules/length-control/LengthSelector.jsx`
- **Email Editor**: `modules/email-editor/EmailEditor.jsx`
- **Copy & Export**: `modules/copy-export/CopyExportBar.jsx`
- **Email Delivery**: `modules/email-delivery/SendEmailModal.jsx`

## Backend Modules (`backend/src/`)
- **Server & Config**: `app.js`, `server.js`, `config/{env,cors,groq,resend}.js`
- **Routing**: `routes/index.routes.js`, `routes/health.routes.js`
- **Feature Modules**: `modules/{email-generation,email-improvement,email-rewrite,email-delivery}/`
- **AI & Prompts**: `ai/{ai.client,ai.service,ai-response.parser,ai-error.handler,prompt-builder}.js`, `ai/prompts/`
- **Integrations, Validators, Middleware & Utils**: `integrations/resend.client.js`, `validators/`, `middleware/`, `utils/`
