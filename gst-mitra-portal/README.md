# GST Mitra Portal

`gst-mitra-portal` is a polished e-learning and support portal for GST education. It uses Express, Prisma, and PostgreSQL on the API side, and Vite, Vue 3, Element Plus, Pinia, and Vue i18n on the front-end.

## Highlights

- Accessible module dashboard with keyboard-friendly navigation, high-contrast focus states, captions, and adjustable playback speed.
- Multilingual UI for English, Hindi, Garhwali, and Kumaoni.
- PWA/offline support with cached module data, FAQ data, captions, and placeholder video.
- Quiz engine with randomized questions, immediate feedback, scoring, local persistence, and progress sync.
- Express API with JOI validation, JWT authentication, Prisma schema, multer uploads, chatbot stub, and mocked email/SMS notifications.
- Seeded GST learning catalog with official GST Portal/CBIC reference links for registration, GSTR-1, GSTR-3B, ITC, invoicing, e-way bill, composition, and compliance recovery.
- Jest + Supertest API tests and Cypress user-flow tests.

## Screen captures

![GST Mitra dashboard](docs/screenshots/home.png)

![GST Mitra module viewer](docs/screenshots/module.png)

![GST Mitra mobile dashboard](docs/screenshots/mobile.png)

## Project structure

```text
gst-mitra-portal/
├── server/
│   ├── src/app.js
│   ├── src/prisma/schema.prisma
│   ├── src/routes/
│   ├── src/services/
│   ├── src/utils/
│   └── tests/
└── client/
    ├── src/components/
    ├── src/pages/
    ├── src/router/
    ├── src/store/
    ├── src/i18n/
    ├── src/service-worker.js
    └── cypress/e2e/
```

## Local setup

```bash
cd gst-mitra-portal
npm run install:all
```

Run the API:

```bash
cd server
cp .env.example .env
npm run dev
```

Run the front-end in a second terminal:

```bash
cd client
cp .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## PostgreSQL and Prisma

The API runs with seeded in-memory data when `DATABASE_URL` is not set. To use PostgreSQL:

```bash
cd server
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

Set `DATABASE_URL` in `server/.env`, for example:

```text
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/gst_mitra
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_ORIGIN=http://localhost:5173
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Health check and backing store mode. |
| `POST` | `/api/auth/register` | Register a learner. |
| `POST` | `/api/auth/login` | Sign in and receive a JWT. |
| `GET` | `/api/auth/me` | Current authenticated learner. |
| `GET` | `/api/modules` | Published modules with lessons and quizzes. |
| `GET` | `/api/modules/:id` | Single module view. |
| `POST` | `/api/modules` | Instructor/admin module creation with media upload. |
| `GET` | `/api/progress/me` | Learner progress. |
| `PUT` | `/api/progress/:lessonId` | Save lesson progress. |
| `POST` | `/api/progress/course-complete` | Record course completion and notify learner. |
| `POST` | `/api/chat` | Multilingual GST support chatbot. |
| `GET` | `/api/faq?locale=hi` | Localized FAQs. |

## Chatbot integration

`server/src/services/chatbot.js` includes commented integration points for Google Translate and an external chat API. Replace the stubs with provider clients, set `CHAT_API_URL` and `CHAT_API_KEY`, and keep the local GST fallback so learners still receive core guidance during outages.

## Testing

API tests:

```bash
npm run test:server
```

Front-end build:

```bash
npm run build:client
```

Cypress tests require the Vite dev server:

```bash
npm run dev:client
npm run test:e2e
```

## Deployment notes

- Use PostgreSQL with Prisma migrations in production.
- Set a strong `JWT_SECRET`.
- Configure SMTP and Twilio variables for real notifications.
- Serve the Vite build from a static host or CDN, and point `VITE_API_URL` at the deployed API if it is on a separate origin.
- Keep captions and downloadable resources versioned so the service worker cache can refresh predictably.
