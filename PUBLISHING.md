# Kasukulu publishing and operations guide

Kasukulu is a full-stack application. The React/Vite frontend, Express API/WebSocket server, Firebase services and any proxy/edge routing must all be configured. Publishing the frontend alone does not publish the backend.

## 1. Local verification

Use Node.js 24.12 or newer for the frontend build and backend service.

```bash
npm install
npm run lint
npm run audit:curriculum
npm run audit:access
npm run build
```

To run the application locally:

```bash
npm run dev
```

The Vite preview command only previews the built frontend; it does not independently run the Express API or WebSocket server.

## 2. Production components

Maintain and verify each production component separately:

1. **Frontend:** the Vercel project serving `https://kasukulu.vercel.app/`. Confirm its production deployment corresponds to the intended Git commit.
2. **API and WebSocket server:** deploy `server.ts` as a Node.js 24.12+ service. The service must support the `/api/*` endpoints and the `/live` WebSocket path used by the application.
3. **Proxy/routing layer:** confirm the deployed Kasukulu proxy forwards API and WebSocket traffic to the correct backend origin, preserves required headers, and uses the correct upstream protocol. A working frontend URL does not prove that proxy routing works.
4. **Firebase:** configure Firebase Authentication and the **`(default)` Firestore database** in project `gen-lang-client-0141966922`. This matches `firebase-applet-config.json` and `firebase.json`; do not create or target a separate named database for this app.

Do not point production traffic at a development server. Keep secrets on the backend host, not in frontend `VITE_*` variables.

## 3. Backend environment

Review `.env.example`. Common production settings include:

- `GEMINI_API_KEY` — required for AI tutoring and related Gemini services.
- `FIREBASE_SERVICE_ACCOUNT_JSON` or host application-default credentials — required for trusted server-side Firebase operations.
- `COMPETITION_SIGNING_SECRET` — set a stable, long random secret so signed competition receipts remain verifiable across server restarts.
- `ADMIN_EMAILS` — optional comma-separated additional verified administrator emails; keep this aligned with Firestore rules before granting additional administrators.
- `ADMIN_USAGE_KEY` — optional secret for the private usage-cost endpoint.
- `AI_DAILY_BUDGET`, `AI_USER_DAILY`, `AI_RATE_LIMIT` — AI usage controls.
- `LIVE_ENABLED`, `LIVE_MAX_MINUTES`, `LIVE_MAX_PER_IP` — live voice controls.
- `TRUST_PROXY_HOPS` — set to match the actual number of trusted reverse proxies in front of the API.

Never commit real secrets, service-account JSON, or admin keys. Avoid putting server credentials in any variable prefixed with `VITE_`.

## 4. Firestore rules

The repository's `firebase.json` targets the `(default)` database in project `gen-lang-client-0141966922`. After reviewing the rules and confirming the correct Firebase project, deploy them with an authorised Firebase CLI account:

```bash
npx firebase-tools deploy --only firestore:rules --project gen-lang-client-0141966922
```

Then open Firebase Console and confirm the rules were published to the intended named database. A GitHub commit does not deploy Firestore rules.

The rules include owner-only access to `learner_data/{uid}` for cross-device progress sync, as well as the learner profile and administrator-protected collections. A learner can read or write only the document matching their authenticated Firebase UID; collection listing is not allowed. If additional administrator emails are added to the server environment, update and review the Firestore rules and frontend admin allowlist consistently before treating those users as full administrators.

## 5. Payment operations

Kasukulu currently uses manual Airtel Money / MTN Money payment submission and administrator verification. The server validates package IDs, prices, grades and selected subjects again before approving access.

Before opening payments to learners, test:

1. Submit a valid order.
2. Confirm the order appears in the admin payment queue.
3. Approve it once and confirm the wallet is updated.
4. Attempt to approve the same order again; it must be rejected.
5. Confirm the purchased subject and first monthly stage unlock.
6. Test early renewal, renewal after expiry, grade changes and rejected payments.
7. Confirm expired access is denied by server endpoints, including cached lesson-part and mock-paper responses.

Automatic mobile-money collection is not documented as live. Do not advertise it until a provider integration has been implemented and tested.

## 6. Release checks

For every release:

- Confirm the exact commit has a successful GitHub Actions run.
- Confirm the Vercel production deployment succeeded for that commit.
- Confirm the proxy routes `/api/*` and `/live` to the intended backend.
- Check the backend health endpoint and perform a real tutor request.
- Test Google and phone/PIN sign-in flows.
- Test a learner profile save and the administrator learner directory.
- Test payment submission, approval, wallet refresh and monthly topic locks.
- Test guided past-paper access and competition marking/score submission.
- Test Android Chrome installation, microphone permissions, offline behaviour and expiry handling.
- Review logs, AI usage limits and error responses.

The automated CI checks do not prove production availability, live mobile-money receipt, complete syllabus accuracy, Firestore rule deployment or browser installability.

## 7. Google Play and paid digital learning

Kasukulu includes paid digital learning access. Do not rely on the old claim that the app is "100% free" or assume that a PWA wrapper is automatically compliant with Google Play policies. Before publishing a Play Store version, review the current Google Play payments, subscriptions, privacy, child-safety and user-data policies for the exact distribution model and countries. This guide is not a certification of Play Store compliance.
