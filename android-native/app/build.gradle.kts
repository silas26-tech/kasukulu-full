import java.util.Properties

plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

val nativeConfig = Properties()
val nativeConfigFile = rootProject.file("local.properties")
if (nativeConfigFile.exists()) {
    nativeConfigFile.inputStream().use(nativeConfig::load)
}
fun nativeValue(key: String): String =
    nativeConfig.getProperty(key) ?: System.getenv(key) ?: ""
fun quotedBuildConfig(value: String): String =
    "\"" + value.replace("\\", "\\\\").replace("\"", "\\\"") + "\""

android {
    namespace = "com.kasukulu.learning"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.kasukulu.learning"
        minSdk = 24
        targetSdk = 35
        versionCode = 2
        versionName = "1.0.1-native-preview"

        buildConfigField("String", "FIREBASE_API_KEY", quotedBuildConfig(nativeValue("KASUKULU_FIREBASE_API_KEY")))
        buildConfigField("String", "FIREBASE_APP_ID", quotedBuildConfig(nativeValue("KASUKULU_FIREBASE_APP_ID")))
        buildConfigField("String", "FIREBASE_PROJECT_ID", quotedBuildConfig(nativeValue("KASUKULU_FIREBASE_PROJECT_ID")))
        buildConfigField("String", "FIRESTORE_DATABASE_ID", quotedBuildConfig(nativeValue("KASUKULU_FIRESTORE_DATABASE_ID").ifBlank { "(default)" }))
        buildConfigField("String", "GOOGLE_WEB_CLIENT_ID", quotedBuildConfig(nativeValue("KASUKULU_GOOGLE_WEB_CLIENT_ID")))
        buildConfigField("String", "API_BASE_URL", quotedBuildConfig(nativeValue("KASUKULU_API_BASE_URL").ifBlank { "https://kasukulu.vercel.app" }))
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.navigation.compose)

    implementation(platform(libs.firebase.bom))
    implementation(libs.firebase.auth)
    implementation(libs.firebase.firestore)
    implementation(libs.kotlinx.coroutines.play.services)

    implementation(libs.androidx.datastore)
    implementation(libs.androidx.room.runtime)
    implementation(libs.androidx.room.ktx)
    implementation(libs.androidx.work.runtime)
    implementation(libs.androidx.camera.core)
    implementation(libs.androidx.camera.camera2)
    implementation(libs.androidx.camera.lifecycle)
    implementation(libs.androidx.camera.view)

    debugImplementation(libs.androidx.compose.ui.tooling)
}
