# Native Android Firebase registration checklist

This setup is for the Kotlin app only. It must use the existing Kasukulu Firebase project:

- Project ID: `gen-lang-client-0141966922`
- Firestore database: `(default)`
- Android application/package ID: `com.kasukulu.learning`

Do not create another Firebase project, database, Auth user or learner record.

## 1. Get the Android signing fingerprints

On Windows, open PowerShell in the `android-native` folder and run:

```powershell
.\gradlew.bat :app:signingReport
```

Under the `debug` variant, copy the SHA-1 and SHA-256 values. These identify the debug build on your computer. A signed release build will have different fingerprints and must be registered separately before Google sign-in is enabled in production.

## 2. Register the Android app in the existing Firebase project

1. Open the Firebase Console and select the existing project whose project ID is `gen-lang-client-0141966922`.
2. Open Project settings, then Your apps.
3. Add an Android app. Do not add a second web app.
4. Enter package name exactly: `com.kasukulu.learning`.
5. Add the debug SHA-1 and SHA-256 fingerprints from step 1.
6. Finish registration and copy the Android app's Firebase App ID. It starts with `1:` and ends with `:android:...`.
7. Keep the existing Authentication providers, existing users and existing Firestore database unchanged.

The current native project uses explicit `FirebaseOptions` from local build configuration. It does not require committing `google-services.json`.

## 3. Set local build configuration

Create `android-native/local.properties` on your computer. This file is ignored by Git and must not be committed.

```properties
KASUKULU_FIREBASE_API_KEY=the_existing_project_web_api_key
KASUKULU_FIREBASE_APP_ID=the_new_android_app_id
KASUKULU_FIREBASE_PROJECT_ID=gen-lang-client-0141966922
KASUKULU_FIRESTORE_DATABASE_ID=(default)
KASUKULU_GOOGLE_WEB_CLIENT_ID=
KASUKULU_API_BASE_URL=https://kasukulu.vercel.app
```

Use the existing project's Web API key from its current Firebase app configuration. Use the newly registered Android App ID for `KASUKULU_FIREBASE_APP_ID`; do not copy the web App ID into that field. Google sign-in is not yet enabled in the native app, so the web client ID can remain blank until the Credential Manager milestone. The API base URL is the HTTPS backend origin used for native AI lessons; it can be overridden locally if the production API origin changes. Do not put a trailing `/api` on this value.

## 4. Verify safely

1. Build and install a debug build on a test Android phone.
2. Sign in only with an existing Kasukulu phone/PIN account.
3. Confirm the signed-in UID matches the existing Firebase Authentication user.
4. Confirm the app reads only that UID's existing `learners/{uid}` and `learner_data/{uid}` documents.
5. Do not change Firestore rules to work around an error. Check the selected project, App ID, database ID and the existing rules first.

The current account and profile integration is read-only. It does not create, update or delete learner records. Do not test with a real learner's credentials on a shared device.

## Important boundaries

- Firebase client API keys are not server credentials, but keep local configuration out of commits.
- Never place Gemini keys, Firebase Admin service-account JSON, payment credentials or other server secrets in the Android app.
- Register release signing fingerprints separately before enabling production Google sign-in.
- Firebase registration does not itself finish native registration, profile completion, Google sign-in or learner-data sync. Those remain separate milestones.


## Existing learner sync data used by native GCE

The web GCE setup is synced under the learner's private `learner_data/{uid}.sync` map as `kasukulu_gce_v1`. It contains the enabled flag, selected subject IDs, attempt type and exam date. A timestamp ensures the latest saved settings win across devices.

After the web update is deployed, an existing GCE learner should sign in to the web app while online once so the current GCE setup is uploaded. The native app then reads that same record and routes the learner to the standalone GCE wing. Only selected subjects are shown; unsupported exam-service mappings are labelled pending rather than replaced with unrelated subjects.

The updated `firestore.rules` adds the GCE key to the existing owner-only sync allowlist and raises the maximum sync-key count from 11 to 12. It does not broaden who can read or write learner data. The same rules file includes the two practical logbook subject IDs documented in `docs/NATIVE_PRACTICALS.md`.

Review and publish the updated rules in the existing Firebase project before expecting GCE settings or the two additional practical logbooks to sync. The code changes do not publish rules automatically.

## Phone/PIN account registration

The native sign-in uses the same SMS-free synthetic-email identity as the existing web app:

- Sign-in reuses the existing Firebase Authentication user and UID.
- New account creation uses Firebase Email/Password authentication with the normalized Zambian phone number mapped to the existing `@phone.kasukulu.app` identity format.
- Keep the Email/Password provider enabled in Firebase Authentication. This is the provider used by existing phone/PIN accounts; the native app does not send SMS.
- A duplicate phone number is rejected as an existing account; the learner is directed to sign in instead of creating a second identity.
- After account creation, full name, school, province, district and grade are mandatory before the dashboard opens. The profile is saved to the same UID's `learners/{uid}` document using the existing profile fields.
- Incomplete profiles remain sign-in capable but cannot enter the learner dashboard until completed. No Auth user or learner record is automatically deleted.

GCE candidate settings are selected in the existing GCE setup and synced privately to the same learner UID. A Grade 12 account is shown in the standalone GCE wing only when its synced GCE profile is enabled.
