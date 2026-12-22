# Kasukulu

**Learn it. Practise it. Own it.**

Kasukulu is an AI-supported study platform for Zambian learners. It combines syllabus-organised learning, AI tutors, guided practice, revision tools, ECZ/GCE preparation, A-Level learning and a mobile-friendly Progressive Web App.

Live application: https://kasukulu.vercel.app/

## Learning pathways

- **Primary:** Grades 1–7
- **Secondary:** Grades 8–11 (Forms 1–4)
- **Grade 12 / GCE:** ECZ school and private-candidate pathways
- **A-Level:** Advanced subject learning

The curriculum data is maintained in `src/data/`. The topic sequence follows the curriculum records included in this repository. Kasukulu's nine-stage monthly allocation is a recommended teaching pace; it must not be described as an official ECZ term timetable unless verified against an official syllabus.

## Learning access and payments

Packages provide 30-day access. A learner's access period starts when an administrator approves the payment, not on the first day of a calendar month. Monthly topic releases follow the learner's approved payment stages.

Payments are currently submitted using **Airtel Money or MTN Money** and verified manually by an administrator. Automatic mobile-money payment processing is not yet part of this repository's confirmed production workflow.

## Main technology

- React, TypeScript and Vite
- Express API and WebSocket server in `server.ts`
- Google Gemini AI services
- Firebase Authentication and a named Firestore database
- PWA support through `vite-plugin-pwa`

The frontend, API server and proxy/routing layer are separate deployment concerns. A successful frontend build does not prove that the API server, WebSocket route, Firebase rules or production proxy are working.

## Run locally

**Requirements:** Node.js 24.12 or newer and npm.

```bash
npm install
```

Create a local environment file from `.env.example` and configure the required development secrets. Never commit real API keys, service-account credentials or administrator secrets.

```bash
npm run dev
```

## Verification commands

```bash
npm run lint
npm run audit:curriculum
npm run audit:access
npm run build
```

GitHub Actions runs these checks on pushes and pull requests to `main`. They verify code compilation, curriculum record integrity, monthly-access regression cases and the frontend production build. They do not replace production testing.

## Deployment and operations

Read [PUBLISHING.md](./PUBLISHING.md) and [the deployment checklist](./docs/DEPLOYMENT_CHECKLIST.md) before releasing changes.

Production release checks must include the Vercel frontend, API/proxy and WebSocket routing, Firebase Authentication, the configured Firestore database and rules, AI service credentials, payment approval, and learner access/expiry journeys.
