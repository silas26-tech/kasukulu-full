# Kasukulu full repository audit

**Audit date:** 23 December 2026  
**Repository:** `silas26-tech/kasukulu-full`  
**Branch reviewed:** `main`

## Executive summary

The repository has a working automated frontend build and curriculum structure check. The latest verified pre-audit commit was `9963fa627f3b4e3ff2632a2fdb78a71e571dc2f3`; its GitHub Actions run passed TypeScript, curriculum audit and production build.

This audit found server-side monthly-access gaps and misleading admin dashboard figures. The code changes in this audit address those issues and add regression checks. Production deployment, Firebase rules publication, real mobile-money receipt and end-to-end learner journeys still require live environment access and testing.

## Fixed in this audit

### 1. Monthly topic access enforcement

**Finding:** Several tutor endpoints could return syllabus-specific teaching content without checking the learner's currently released monthly stage. The lesson-parts endpoint also returned cached content before checking subscription status.

**Change:** Added a shared server-side monthly-access check to:
- topic drills;
- lesson-part generation, before cache lookup;
- topic quizzes;
- mock papers;
- weak-spot practice.

Mock papers now draw only from topics released for the learner's current paid stage, and the cache key includes the released topic set so an older full-syllabus cached paper cannot bypass a later stage restriction.

The existing lesson, blackboard, marking and live-session checks remain in place. Guided past-paper help retains its active-subject-package check.

### 2. Admin dashboard accuracy

**Finding:** The overview showed hard-coded learner counts and percentages, plus unmeasured claims such as a specific server latency, hosting region, database tier and AI model.

**Change:** Removed those invented metrics. Grade distribution now comes from the saved learner profiles returned by Firestore. The UI clearly states that the query is capped at 500 profiles and that API latency and live service health are not measured by this dashboard.

Browser-local study progress is still browser-local; it must not be interpreted as platform-wide learner analytics.

### 3. Project documentation

**Finding:** The README was still the generic AI Studio starter template. The publishing guide incorrectly described Kasukulu as having no paid subscription access.

**Change:** Rewrote the README and publishing guide to describe Kasukulu, its learning tracks, rolling 30-day payment periods, manual Airtel Money/MTN Money verification, the separate frontend/API/proxy deployment concerns, Firebase named database and production checks. Removed the incorrect claim that the product is "100% free".

### 4. Automated regression checks

Added `scripts/audit-monthly-access.ts` and the `audit:access` npm script. CI now checks nine-stage ordering, topic allocation, small/empty subjects, exact payment-boundary unlocks, and the presence/order of server-side gates on the critical tutor routes.

### 5. Runtime compatibility

**Finding:** CI and deployment guidance specified Node 22, while the currently resolved Firebase client packages declare Node.js 24.12 or newer.

**Change:** Updated the package engine requirement, CI runtime, environment example and deployment documentation to Node.js 24.12 or newer. Production hosts must be updated to the same supported runtime before deployment.

## Outstanding risks and required work

### High priority — authentication and identity

1. **Phone + PIN is not phone-number verification.** The current signup flow creates an email/password account using a synthetic `@phone.kasukulu.app` email and sends no SMS code. Firestore rules and competition score submission treat this account pattern as verified. A person can therefore register a number they do not control. Before describing these accounts as phone-verified or relying on them for identity-sensitive actions, introduce an actual OTP/SMS verification provider or change the trust rules and product wording. Do not silently change this flow without a migration plan for existing accounts.
2. **Wallet endpoints are keyed by a browser device ID.** The 32-character device ID is generated/stored by the client; it is not a user authentication credential. Anyone who obtains that ID can request the associated wallet metadata and may be able to use the paid access check for that device. Bind wallets to authenticated Firebase UIDs or issue a server-signed, revocable wallet credential before treating the device ID as a security boundary.
3. **Administrator allowlists are not one source of truth.** The frontend can include `VITE_ADMIN_EMAILS`, and server admin APIs can include `ADMIN_EMAILS`, but Firestore `isAdmin()` currently allows only `razeensilas@gmail.com`. Additional admins may see the admin UI or use server endpoints but still fail Firestore directory access. Keep all three allowlists aligned and deploy the rules after any change.

### High priority — operations and payment integrity

4. **Competition signing secret must be stable.** If `COMPETITION_SIGNING_SECRET` is absent, the server generates a random secret at startup. Signed receipts then stop verifying after a restart. Configure a persistent secret in production.
5. **Rate limits and AI usage counters are in memory.** They reset on restart and are not shared across multiple server instances. Use a shared durable store if the service scales beyond one process or needs enforceable billing limits.
6. **Production deployment has not been verified by this repository audit.** GitHub CI success does not prove Vercel deployment, proxy routing, WebSocket connectivity, backend credentials, Firestore rules publication or payment processing. Confirm each separately against the same release commit.
7. **The current manual payment flow needs real transaction testing.** Verify submitted orders, admin approval, duplicate approval rejection, wallet update, early renewal, late renewal and grade changes in the live Firebase project.

### High priority — learner privacy and legal readiness

8. **Data protection readiness is not established by code.** Confirm the appropriate Data Protection Commission registration, privacy notice, data retention/deletion process, processor arrangements and parental/guardian consent safeguards before expanding collection of children's personal data.
9. **Learner directory pagination is incomplete.** The current Firestore listener requests at most 500 profiles. The dashboard count is now labelled accordingly; add cursor pagination before using it as a complete register.

### Content, assessment and access

10. **Curriculum audit checks structure, not official syllabus accuracy.** It validates required fields, unique topic IDs and tutor references. It does not compare every topic, objective, sequence or term allocation with the latest official ECZ/Ministry syllabus. Each grade and subject still needs a content verification pass.
11. **Past-paper provenance and copyright need a separate review.** The paper catalogue itself labels third-party listings as unverified. Confirm permission/licensing for every actual PDF, question and marking scheme before publishing or charging for access. Do not describe third-party copies as official ECZ papers.
12. **Monthly allocation is recommended pacing.** The nine-stage plan preserves the order of the syllabus records but is not an official ECZ term calendar. School-calendar overrides have not yet been built.
13. **Offline expiry is an application control, not DRM.** Expired notes are hidden/removed by the app, but a learner can still copy, screenshot or otherwise save material while access is active. Browser storage and device clocks are not tamper-proof.
14. **Past-paper PDFs and guided tutoring are separate controls.** Guided tutor help checks for an active subject package. The current `PAYWALL.papers` setting is false and PDF links may remain available independently. Decide whether PDFs themselves should be paid-only, then enforce that requirement at the asset-serving layer—not only by hiding a button.

### Repository hygiene

15. The repository contains a nested project-copy folder under `src/components/kasukulu full` and Windows shortcut files under `src/components`. The nested folder is excluded from TypeScript compilation, but it creates confusion and may be an intentional backup. It has not been deleted in this audit; confirm whether it should be archived or removed.

## Verification status

| Check | Status |
|---|---|
| TypeScript and frontend build | Previously passed on commit `9963fa6`; rerun after audit commits |
| Curriculum structure audit | Previously passed; rerun after audit commits |
| Monthly access regression audit | Added; pending CI result |
| Server endpoint integration tests | Not yet implemented |
| Firebase rules deployed to production | Not verified |
| Vercel deployment for audited commit | Not verified |
| API proxy and live WebSocket production test | Not verified |
| Real payment and renewal test | Not verified |
| Mobile Chrome/PWA installation test | Not verified |
| DPC registration and child-consent readiness | External action required |

## Recommended next release gate

Do not call Kasukulu production-ready until the high-priority identity, wallet-authorisation, admin-rule alignment, stable competition secret and live deployment checks have been resolved. Run the complete learner journey with a test account before inviting paying learners.
