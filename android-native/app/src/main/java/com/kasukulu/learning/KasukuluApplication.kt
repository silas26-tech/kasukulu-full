package com.kasukulu.learning

import android.app.Application
import com.google.firebase.FirebaseApp
import com.google.firebase.FirebaseOptions

class KasukuluApplication : Application() {
    override fun onCreate() {
        super.onCreate()

        // The Android Firebase app must be registered in the existing Kasukulu project.
        // Missing local configuration is intentionally non-fatal for a clean first build.
        if (
            BuildConfig.FIREBASE_API_KEY.isNotBlank() &&
            BuildConfig.FIREBASE_APP_ID.isNotBlank() &&
            BuildConfig.FIREBASE_PROJECT_ID.isNotBlank()
        ) {
            val options = FirebaseOptions.Builder()
                .setApiKey(BuildConfig.FIREBASE_API_KEY)
                .setApplicationId(BuildConfig.FIREBASE_APP_ID)
                .setProjectId(BuildConfig.FIREBASE_PROJECT_ID)
                .build()
            if (FirebaseApp.getApps(this).none { it.name == "kasukulu" }) {
                FirebaseApp.initializeApp(this, options, "kasukulu")
            }
        }
    }
}
