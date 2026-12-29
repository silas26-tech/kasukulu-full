package com.kasukulu.learning.data.learner

import com.google.firebase.FirebaseApp
import com.google.firebase.firestore.FieldValue
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.SetOptions
import com.kasukulu.learning.BuildConfig
import kotlinx.coroutines.tasks.await
import org.json.JSONObject

data class LearnerAccount(
    val uid: String,
    val name: String,
    val school: String,
    val grade: String,
    val province: String,
    val district: String,
    val languageAid: String,
    val pace: String,
    val tutorId: String,
    val wing: String,
    val profileComplete: Boolean,
    val sessionsCompleted: Int,
    val quizAnswered: Int,
    val quizCorrect: Int,
    val topicsStudied: Int,
    val gceEnabled: Boolean = false,
    val gceSubjects: List<String> = emptyList(),
    val gceAttempt: String = "first",
    val gceExamDate: String = ""
)

class LearnerAccountRepository {
    private val firestore: FirebaseFirestore by lazy {
        FirebaseFirestore.getInstance(
            FirebaseApp.getInstance("kasukulu"),
            BuildConfig.FIRESTORE_DATABASE_ID
        )
    }

    /**
     * Completes only the signed-in learner's profile. Merge semantics preserve tutor settings,
     * existing progress documents and any unrelated account fields.
     */
    suspend fun saveProfile(uid: String, profile: NativeLearnerProfileDraft, tutorId: String = "banda") {
        val name = profile.name.trim()
        val school = profile.school.trim()
        val district = profile.district.trim()
        val province = profile.province.trim()
        val grade = profile.grade.trim()
        require(name.length in 2..60 && name.trim().split(Regex("\\s+")).size >= 2) { "Enter your first name and surname." }
        require(school.length in 2..100) { "Enter your school name." }
        require(district.length in 2..60) { "Enter your district." }
        require(province in ZambianProfileOptions.provinces) { "Choose your province." }
        require(grade in ZambianProfileOptions.grades) { "Choose your learning level." }
        require(profile.languageAid in ZambianProfileOptions.languages) { "Choose your language support." }
        require(profile.pace in ZambianProfileOptions.paces) { "Choose your preferred learning pace." }
        require(tutorId.isNotBlank() && tutorId.length <= 40) { "A default tutor must be assigned." }

        firestore.collection("learners").document(uid).set(
            mapOf(
                "tutorId" to tutorId,
                "profile" to mapOf(
                    "name" to name,
                    "school" to school,
                    "district" to district,
                    "grade" to grade,
                    "province" to province,
                    "languageAid" to profile.languageAid,
                    "pace" to profile.pace
                ),
                "updatedAt" to FieldValue.serverTimestamp()
            ),
            SetOptions.merge()
        ).await()
    }

    suspend fun load(uid: String): LearnerAccount {
        // Read only the signed-in learner's own documents. No profile or progress is overwritten.
        val profileSnapshot = firestore.collection("learners").document(uid).get().await()
        val root = profileSnapshot.data.orEmpty()
        val profile = (root["profile"] as? Map<*, *>).orEmpty()
        val name = profile["name"] as? String ?: ""
        val grade = profile["grade"] as? String ?: ""
        val complete = name.isNotBlank() && grade.isNotBlank() &&
            (profile["school"] as? String).orEmpty().isNotBlank() &&
            (profile["province"] as? String).orEmpty().isNotBlank() &&
            (profile["district"] as? String).orEmpty().isNotBlank()

        val progressSnapshot = firestore.collection("learner_data").document(uid).get().await()
        val sync = progressSnapshot.get("sync") as? Map<*, *> ?: emptyMap<Any, Any>()
        val progressRaw = sync["lubuto_study_progress_v1"] as? String
        val gceRaw = sync["kasukulu_gce_v1"] as? String
        val gce = try {
            if (gceRaw.isNullOrBlank()) JSONObject() else JSONObject(gceRaw)
        } catch (_: Exception) {
            JSONObject()
        }
        val gceEnabled = grade == "Grade 12" && gce.optBoolean("enabled", false)
        val gceSubjectsArray = gce.optJSONArray("subjects")
        val gceSubjects = if (gceSubjectsArray == null) emptyList() else
            (0 until gceSubjectsArray.length()).map { gceSubjectsArray.optString(it) }
                .filter { it.isNotBlank() }.distinct().take(9)
        val progress = try {
            if (progressRaw.isNullOrBlank()) JSONObject() else JSONObject(progressRaw)
        } catch (_: Exception) {
            JSONObject()
        }
        val topics = progress.optJSONArray("topicsStudied")?.length() ?: 0

        return LearnerAccount(
            uid = uid,
            name = name,
            school = profile["school"] as? String ?: "",
            grade = grade,
            province = profile["province"] as? String ?: "",
            district = profile["district"] as? String ?: "",
            languageAid = profile["languageAid"] as? String ?: "English Only",
            pace = profile["pace"] as? String ?: "Step-by-step",
            tutorId = root["tutorId"] as? String ?: "",
            wing = when {
                gceEnabled -> "GCE"
                grade == "A-Level" -> "A-Level"
                grade == "Grade 12" -> "Grade 12"
                grade.matches(Regex("Grade [1-7]")) -> "Primary"
                grade.matches(Regex("Grade (8|9|10|11)")) -> "Secondary"
                else -> "Profile completion needed"
            },
            profileComplete = complete,
            sessionsCompleted = progress.optInt("sessionsCompleted", 0),
            quizAnswered = progress.optInt("quizAnswered", 0),
            quizCorrect = progress.optInt("quizCorrect", 0),
            topicsStudied = topics,
            gceEnabled = gceEnabled,
            gceSubjects = gceSubjects,
            gceAttempt = if (gce.optString("attempt") == "resit") "resit" else "first",
            gceExamDate = gce.optString("examDate")
        )
    }
}
