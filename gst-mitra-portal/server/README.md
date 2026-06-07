# GST Mitra Portal API

Express API for the GST Mitra e-learning and support portal.

## Quick start

```bash
cd server
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

For local demos without PostgreSQL, omit `DATABASE_URL`; the API uses a seeded in-memory repository. For production, set `DATABASE_URL` and run the Prisma commands above.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PORT` | API port, defaults to `4000`. |
| `DATABASE_URL` | PostgreSQL connection string for Prisma. |
| `JWT_SECRET` | Secret used to sign learner sessions. |
| `CLIENT_ORIGIN` | Comma-separated allowed front-end origins. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Optional email delivery. |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER` | Optional SMS delivery. |
| `CHAT_API_URL`, `CHAT_API_KEY` | External chatbot endpoint when replacing the stub. |

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Service health and backing-store mode. |
| `POST` | `/api/auth/register` | Create learner account and return JWT. |
| `POST` | `/api/auth/login` | Authenticate learner and return JWT. |
| `GET` | `/api/auth/me` | Return current user. Requires `Bearer` token. |
| `GET` | `/api/modules` | List published modules. Optional `language` query. |
| `GET` | `/api/modules/:id` | Get one module with lessons and quizzes. |
| `POST` | `/api/modules` | Create module with optional media upload. Instructor/admin only. |
| `GET` | `/api/progress/me` | Get learner progress. Requires auth. |
| `PUT` | `/api/progress/:lessonId` | Update lesson progress. Requires auth. |
| `POST` | `/api/progress/course-complete` | Record course completion and send notification. |
| `POST` | `/api/chat` | Ask multilingual GST support chatbot. Auth optional. |
| `GET` | `/api/faq?locale=hi` | Localized FAQ content. |

## Extending the chatbot

`src/services/chatbot.js` has two commented integration points:

1. Translate user input to English using Google Translate.
2. Send the normalized prompt to an external chat API with `CHAT_API_URL` and `CHAT_API_KEY`.

Keep the local knowledge-base fallback in place so the portal still answers core GST questions during provider outages.

## Tests

```bash
npm test
```

Tests run with `USE_MOCK_DB=true`, so they do not need PostgreSQL.

## Seed content

Run `npm run prisma:seed` after migrations to populate PostgreSQL with the same realistic GST modules used by demo mode. The catalog includes official reference links for GST Portal registration, GSTR-1, GSTR-3B, composition, and CBIC material for ITC, invoices, e-way bills, and e-invoicing.
