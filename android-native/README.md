# Kasukulu Native Android

This is the separate Kotlin + Jetpack Compose Android application. The existing React/Vite application and its current Capacitor packaging workflow remain unchanged during migration.

## Open in Android Studio

Open the `android-native` folder as the project. Use JDK 17 and Android SDK 36. The first build downloads Gradle and Android dependencies.

## Configure the existing Firebase project

Do not create a new Firebase project or Firestore database.

1. In the existing Firebase project `gen-lang-client-0141966922`, register an Android app with package name `com.kasukulu.learning`.
2. Add the Android app's SHA-1 and SHA-256 signing fingerprints when configuring Google sign-in.
3. Keep the existing Authentication users and default Firestore database. Do not import users or create replacement accounts.
4. Copy the Android Firebase app ID and existing project's web API key/project ID into the local configuration below. The Android app ID must be the newly registered Android app ID; the web app ID is not interchangeable.
5. Add the OAuth web client ID already used by Kasukulu for Credential Manager sign-in.

Create `android-native/local.properties` (never commit it):

```properties
KASUKULU_FIREBASE_API_KEY=your-existing-project-web-api-key
KASUKULU_FIREBASE_APP_ID=your-new-android-app-id
KASUKULU_FIREBASE_PROJECT_ID=gen-lang-client-0141966922
KASUKULU_FIRESTORE_DATABASE_ID=(default)
KASUKULU_GOOGLE_WEB_CLIENT_ID=your-existing-web-oauth-client-id
```

The Firebase client API key is not a server secret, but keep local configuration out of commits. Never put Gemini keys, Firebase Admin service-account credentials, payment credentials, or other server secrets in this project or an APK.

The app intentionally starts without Firebase if local configuration is absent, so the native shell can be built before Firebase Console setup is complete. The first native sign-in screen is implemented for existing phone/PIN accounts only. It uses the exact synthetic-email mapping in the web app, does not create users or send SMS, and does not write Firestore. Registration, profile completion and Google sign-in remain future milestones.

## Migration rules

- Existing Firebase Auth UIDs and Firestore records are canonical. Sign in to existing accounts; never recreate them.
- The current SMS-free phone/PIN scheme uses the synthetic email `+260...@phone.kasukulu.app`. Native sign-in must reproduce the exact normalization and credential mapping in `src/firebase.ts`.
- The Firestore database ID is `(default)`; do not silently connect to a new database.
- All AI requests go through the existing backend. No Gemini API key belongs in the APK.
- Server-side subscription, payment, learner-profile and admin checks remain authoritative.
- Local browser storage is not automatically imported. A separately tested migration/import path will be designed before moving users.
- The Capacitor app and web app remain available until native feature parity and release checks pass.


## Existing learner records

After phone/PIN sign-in, the preview reads the signed-in UID's existing `learners/{uid}` profile and `learner_data/{uid}` progress snapshot from the existing Firestore database. This first connection is read-only; no profile or progress documents are created, overwritten or migrated. Incomplete profiles are identified rather than filled with guessed information.
