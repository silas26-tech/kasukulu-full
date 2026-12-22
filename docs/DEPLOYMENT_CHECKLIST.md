# Kasukulu deployment and release checklist

## Before a production release

1. Pull the latest `main` branch and run `npm install`, `npm run audit:curriculum`, `npm run audit:access`, `npm run lint`, and `npm run build` with Node.js 24.12 or newer.
2. Confirm the GitHub Actions workflow is green for the exact commit being released.
3. Configure required server environment variables in the hosting provider. Never commit service-account JSON, API keys, or admin secrets.
4. Confirm Firebase Admin SDK credentials are configured. Payment approval, private wallet reads, and verified competition score publishing require the server Admin SDK.
5. Deploy the Firestore rules from this repository to the configured named database:
   `npx firebase-tools deploy --only firestore:rules --project gen-lang-client-0141966922`
   Run this only after signing in to Firebase CLI with an account that has permission to deploy rules.
6. Confirm the Firebase console shows the latest rules version. A GitHub commit alone does not deploy Firestore rules.
7. Confirm Vercel has completed a production deployment for the same commit. A GitHub check cannot override Vercel build quotas or account limits.
8. Test a learner registration, package order, admin approval, wallet refresh, paid past-paper tutor request, and competition marking/score publishing in production.

## Important environment and service dependencies

- `GEMINI_API_KEY`: required for AI tutor and marking requests.
- `FIREBASE_SERVICE_ACCOUNT_JSON` or the hosting platform's application-default credentials: required for trusted server-side Firestore and Firebase Auth operations.
- `ADMIN_EMAILS`: optional comma-separated additional verified administrator emails. The primary admin is configured in the server and security rules.
- `ADMIN_USAGE_KEY`: optional secret for the usage-cost report.
- `LIVE_ENABLED` and `LIVE_MAX_MINUTES`: optional live voice controls.

## What the automated checks cover

The GitHub workflow runs TypeScript validation, a curriculum data-integrity audit (duplicate IDs, required topic fields and tutor references), and a production frontend build.

These checks do not prove that every topic matches every page of the latest Ministry/ECZ syllabus, that mobile-money payments have actually arrived, that Firebase rules are deployed, or that Vercel has released the commit. Those need the production checks above.
