# REST API Reference (`/api/v1`)

All responses use a consistent envelope:
- **Success:** `{ "success": true, "message": "...", "data": { ... } }`
- **Error:** `{ "success": false, "message": "...", "error": { "code": "...", "details": [] } }`

## Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/v1/health` | Returns server status and `aiConfigured` / `emailDeliveryConfigured` capability flags |
| `POST` | `/api/v1/emails/generate` | Generate email `{ description, tone, length, context?, personaId?, persona? }` |
| `POST` | `/api/v1/emails/improve` | Improve draft `{ subject?, body, mode, tone, instructions?, personaId?, persona? }` |
| `POST` | `/api/v1/emails/rewrite` | Rewrite draft `{ subject?, body, tone, length, personaId?, persona? }` |
| `POST` | `/api/v1/emails/send` | Deliver plain-text email `{ to, subject, body }` via Resend |
| `GET` | `/api/v1/personas` | List all 12 official built-in personas |
| `GET` | `/api/v1/personas/:id` | Retrieve persona details by ID |
| `POST` | `/api/v1/personas/custom` | Create a custom persona |
| `PUT` | `/api/v1/personas/custom/:id` | Update a custom persona |
| `DELETE` | `/api/v1/personas/custom/:id` | Delete a custom persona |
| `POST` | `/api/v1/personas/requests` | Submit a new official persona request |
