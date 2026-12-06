# Persona Management System

SENT supports three persona experiences integrated into the centralized AI pipeline:

1. **Built-in Persona Library (`backend/src/personas/predefined/persona-library.js`):** 12 read-only official roles (`CEO`, `Hiring Manager`, `Professor`, `Sales Executive`, `Customer Support Agent`, `Recruiter`, `Founder`, `Student`, `Technical Project Manager`, `Business Consultant`, `Marketing Manager`, `HR Manager`).
2. **Custom Persona Builder (`frontend/src/modules/personas/PersonasPage.jsx`):** Users can create, edit, delete, and select custom personas stored in browser `localStorage` and validated against `customPersonaSchema` (`backend/src/personas/schemas/persona.schema.js`).
3. **Persona Requests (`POST /api/v1/personas/requests`):** Users can request new official personas. Requests are validated by `personaRequestSchema`, deduplicated, and stored with status `Pending`.

## Precedence Rules

- Explicit user-selected **tone** and **length** always take precedence over persona defaults.
- User-provided facts always override inferred persona context.
- Official personas cannot be modified or deleted via API (`403 FORBIDDEN_OFFICIAL_PERSONA`).
