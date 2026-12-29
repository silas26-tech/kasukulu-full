# Kasukulu Native Android Migration

## Goal

Build a true Android application in Kotlin and Jetpack Compose alongside the existing React/Vite application. The native app must reuse the existing Firebase project, Authentication users, Firestore database and server APIs. This migration is additive: it must not reset, rename, bulk-edit or delete production learner records.

## Confirmed existing integration contracts

- Firebase project: `gen-lang-client-0141966922`
- Firestore database: `(default)`
- Existing browser app ID: `1:366523475047:web:a029aa5d085fd7b23120c2` (web-only; do not use as the Android app ID)
- Android package ID selected for the native app: `com.kasukulu.learning`
- Existing SMS-free phone/PIN accounts map a normalized Zambian phone number to `+260...@phone.kasukulu.app` and use the PIN as the Firebase password.
- Google sign-in currently uses a web popup. Native Google sign-in requires an Android-registered Firebase app, signing fingerprints and Credential Manager; popup code cannot be reused.
- Existing Firestore rules are strict. The native client must use the existing document paths and schema; do not loosen rules to make the app work.
- Existing AI and privileged operations are server-side. Native clients must send Firebase ID tokens to the existing API and must never contain Gemini or Firebase Admin credentials.
- Existing Capacitor Android workflow generates a WebView project from the web app. This native project is deliberately kept in `android-native/` so the two workflows do not overwrite each other.

## Implemented: existing phone/PIN sign-in

The native sign-in screen now uses Firebase Android Auth against the named Firebase app `kasukulu`. It reproduces the current web identity mapping exactly:

- `0977 123 456`, `977123456`, `+260977123456` and `260 977 123 456` normalize to `+260977123456`.
- The Firebase email credential is `260977123456@phone.kasukulu.app`.
- The existing 6–8 digit PIN remains the Firebase password.
- The app signs into the existing account only. It does not create a new user, send SMS, change a PIN or write Firestore.
- Firebase Auth persists the signed-in session on the device; the screen provides sign-out.
- Invalid details, network errors and rate limiting show learner-friendly messages.

This first native auth milestone is deliberately sign-in-only. Registration/profile completion, account recovery and Google Credential Manager must be implemented and tested separately before release. A successful sign-in currently displays the Firebase UID as a confirmation screen; it does not yet claim that profile, wing or learner progress has loaded.

## Architecture

Start with a single Gradle app module and keep feature boundaries in packages until the domain contracts are understood:

- `core/`: theme, navigation, common UI, network/authenticated API client
- `data/auth/`: Firebase Auth adapters and existing phone/PIN mapping
- `data/learner/`: learner profile and Firestore repositories
- `data/sync/`: cloud sync and safe local migration
- `data/offline/`: Room database and downloads
- `domain/`: learner, subject, lesson, assessment and access models
- `feature/auth/`, `feature/home/`, `feature/classroom/`, `feature/exams/`, `feature/practicals/`, `feature/admin/`, `feature/settings/`

Technology: Kotlin, Jetpack Compose, Navigation Compose, Firebase Android Auth/Firestore, Room, DataStore, WorkManager and CameraX where each feature needs them.

## Delivery phases

1. **Foundation (current):** standalone Gradle/Compose project, theme, Firebase configuration gate, documentation and CI build.
2. **Identity:** reproduce Zambian phone normalization and synthetic-email/PIN sign-in; preserve UID; native Google sign-in; profile completion and sign-out.
3. **Learner data:** map existing profile and progress documents, read/write contract tests, offline cache and conflict-safe sync.
4. **Learning wings:** Primary, Secondary, Grade 12, GCE and A-Level with existing learner access restrictions and subject selection.
5. **Learning features:** classroom, AI tutors via existing server, lessons, exercises, exams, mocks, practicals, competitions and marking.
6. **Device capabilities:** downloads, offline access, speech/audio, microphone, camera, file selection and notifications.
7. **Admin and commerce:** verified admin access across all wings, learner directory, subscriptions, payment verification and access controls.
8. **Release:** migration rehearsals, real-device testing, signed release, backup/rollback plan and staged distribution.

## Safety gates

- No production writes during the initial foundation.
- Never create a second account for an existing learner.
- Never change Firestore rules or production schemas without a compatibility test and explicit review.
- Never assume localStorage content is in Firestore. Inventory and build a learner-approved migration/import path.
- Do not ship native Google sign-in until package/SHA registration is complete.
- Do not replace the live web/Capacitor app until all critical workflows pass on physical Android devices.
- Every phase must build and test before merge to `main`.


## Implemented: native learner account and progress read

After an existing phone/PIN account signs in, the Android app now reads that same UID's records from the existing Firestore database:

- `learners/{uid}`: learner profile, school, grade, province, district, language support, pace and tutor ID.
- `learner_data/{uid}`: the existing `sync.lubuto_study_progress_v1` snapshot, including session, quiz and topic counts.
- The selected wing is derived from the stored grade: Primary (Grades 1–7), Secondary (Grades 8–11), Grade 12 or A-Level.
- Missing/incomplete profiles and Firestore/network errors are shown separately so learners are not silently assigned a fabricated profile.
- This milestone is read-only. It does not create or modify learner documents, merge device-local progress, or alter Firestore rules.

This is the first real connection of the native signed-in identity to existing learner records. It is not yet the full classroom or profile-completion flow. Before enabling learner writes, add schema-compatible profile completion and a conflict-safe progress sync implementation, then verify it against the current Firestore rules.


## Implemented: first native learner home and navigation shell

The native app now opens a learner home dashboard after the existing account and profile load succeeds. It shows the learner's name, saved grade and derived wing, school, and cloud progress summary. The home offers clear destinations for My Classroom, Exams & Tests, My Practicals and My Progress. This is a navigation/UI milestone only: those feature destinations currently explain which module is next and do not pretend that the full classroom, exam or practical engines are already native. Learners see only the wing derived from their own stored grade; the dashboard does not offer cross-wing switching.


## Native learner feature milestones (December 2026)

- My Classroom now reads the learner's grade-specific subject/topic catalogue and opens lessons through the existing authenticated Kasukulu lesson API.
- The native catalogue contains 961 Form 1–4 topics across 26 scope-checked CBC subjects. Primary topic packs remain source-limited where final Ministry syllabi are not yet published; old Primary drafts are not labelled as verified.
- A-Level displays the 12 specialist areas named in the December 2026 Ministry announcement separately from the five broad clusters in the 2023 framework. Draft A-Level topic packs remain marked for review.
- Exams & Tests uses the existing authenticated ECZ mock and written-practice endpoints for grades whose exact subject list is supported by the current server catalogue. Primary CBC and new A-Level papers remain unavailable until their assessment mappings are ready.
- My Practicals displays 30 supplementary guides across 15 subjects, follows ECZ's 2026 Forms 1–3 SBA / Form 4 no-SBA guidance, and stores learner logbooks under the existing private Firestore path.
- My Progress separates existing Firebase progress records from device-local native lessons, exam attempts and answers. Native exam/lesson progress is not yet written into the Firebase progress document.
- Firebase Android registration is prepared in `docs/NATIVE_ANDROID_FIREBASE_SETUP.md`; the app still needs to be registered in the existing Firebase project and configured with its Android App ID and signing fingerprints.
- The installable APK and real-device release test remain a later milestone.


## Firebase identity and GCE separation

- Native phone/PIN sign-in reuses the existing synthetic-email Firebase identity and UID; it does not send SMS or create a duplicate identity.
- Native sign-up is available. After Firebase Auth creates the account, full name, school, province, district and grade are mandatory before the learner dashboard opens.
- The native learner repository reads the private `kasukulu_gce_v1` sync record. A Grade 12 account with GCE enabled is routed to the standalone GCE wing, and its classroom, exams and practicals are filtered to the candidate's selected subjects.
- GCE subject-specific exam papers are enabled only where the existing exam service has an exact matching Grade 12 subject label. Other selected GCE subjects are shown as pending rather than mapped to an unrelated paper.
- The current Firebase setup still requires the Android app registration and the owner to publish the reviewed Firestore rules updates.
