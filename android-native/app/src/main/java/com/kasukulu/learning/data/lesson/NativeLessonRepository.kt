package com.kasukulu.learning.data.lesson

import android.content.Context
import com.google.firebase.FirebaseApp
import com.google.firebase.auth.FirebaseAuth
import com.kasukulu.learning.BuildConfig
import com.kasukulu.learning.data.learner.LearnerAccount
import com.kasukulu.learning.feature.classroom.NativeCurriculum
import com.kasukulu.learning.feature.classroom.NativeSyllabusTopic
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.UUID

data class NativeLocalStudySummary(
    val cachedLessons: Int,
    val savedExercises: Int,
    val mcqAnswers: Int,
    val writtenAnswers: Int
)

data class NativeLessonSection(
    val heading: String,
    val explanation: String,
    val example: String,
    val exampleSteps: List<String>,
    val keyPoint: String,
    val checkQuestion: String,
    val checkAnswer: String
)

data class NativeQuizQuestion(
    val question: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanation: String
)

data class NativeWrittenQuestion(
    val question: String,
    val maxMarks: Int,
    val markingPoints: List<String>,
    val modelAnswer: String
)

data class NativeDefinition(val term: String, val meaning: String)
data class NativeEczExample(val question: String, val answer: String)

data class NativeLessonProgress(
    val mcqAnswers: Map<Int, Int> = emptyMap(),
    val writtenAnswers: Map<Int, String> = emptyMap(),
    val submitted: Boolean = false
)

data class NativeLesson(
    val title: String,
    val objective: String,
    val introduction: String,
    val estimatedMinutes: Int,
    val sections: List<NativeLessonSection>,
    val summary: List<String>,
    val mustKnow: List<String>,
    val examTip: String,
    val definitions: List<NativeDefinition>,
    val eczExamples: List<NativeEczExample>,
    val mcq: List<NativeQuizQuestion>,
    val written: List<NativeWrittenQuestion>,
    val part: String
)

class NativeLessonRepository(context: Context) {
    private val appContext = context.applicationContext
    private val preferences = appContext.getSharedPreferences("kasukulu_native_lessons_v1", Context.MODE_PRIVATE)

    suspend fun loadLesson(learner: LearnerAccount, topic: NativeSyllabusTopic, part: String = ""): NativeLesson {
        val key = cacheKey(learner, topic, part)
        val cached = preferences.getString(key, null)
        val currentUser = try {
            FirebaseAuth.getInstance(FirebaseApp.getInstance("kasukulu")).currentUser
        } catch (_: Exception) {
            null
        }
        if (currentUser?.uid != learner.uid) {
            throw IllegalStateException("Your Kasukulu account could not be verified. Please sign in again.")
        }
        val token = try {
            currentUser.getIdToken(false).await()?.token
        } catch (_: Exception) {
            null
        }?.takeIf { it.isNotBlank() }

        if (token.isNullOrBlank()) {
            if (!cached.isNullOrBlank()) cachedLesson(cached)?.let { return it }
            throw IllegalStateException("Your Kasukulu session could not be verified. Please sign in again.")
        }

        return try {
            val response = withContext(Dispatchers.IO) {
                postLesson(learner, topic, part, token)
            }
            preferences.edit().putString(key, JSONObject().put("cachedAt", System.currentTimeMillis()).put("payload", response).toString()).apply()
            parseLesson(response)
        } catch (error: IOException) {
            if (!cached.isNullOrBlank()) {
                cachedLesson(cached) ?: throw IllegalStateException(
                    "Connect to the internet to verify access and refresh this lesson."
                )
            } else {
                throw error
            }
        }
    }

    fun loadProgress(learner: LearnerAccount, topic: NativeSyllabusTopic, part: String = ""): NativeLessonProgress {
        val raw = preferences.getString(progressKey(learner, topic, part), null) ?: return NativeLessonProgress()
        return try {
            val json = JSONObject(raw)
            val mcqJson = json.optJSONObject("mcq") ?: JSONObject()
            val writtenJson = json.optJSONObject("written") ?: JSONObject()
            val mcq = mutableMapOf<Int, Int>()
            val written = mutableMapOf<Int, String>()
            mcqJson.keys().forEach { key -> key.toIntOrNull()?.let { mcq[it] = mcqJson.optInt(key) } }
            writtenJson.keys().forEach { key -> key.toIntOrNull()?.let { written[it] = writtenJson.optString(key) } }
            NativeLessonProgress(mcq, written, json.optBoolean("submitted", false))
        } catch (_: Exception) {
            NativeLessonProgress()
        }
    }

    fun saveProgress(
        learner: LearnerAccount,
        topic: NativeSyllabusTopic,
        progress: NativeLessonProgress,
        part: String = ""
    ) {
        val mcq = JSONObject()
        progress.mcqAnswers.forEach { (index, answer) -> mcq.put(index.toString(), answer) }
        val written = JSONObject()
        progress.writtenAnswers.forEach { (index, answer) -> written.put(index.toString(), answer) }
        val json = JSONObject()
            .put("mcq", mcq)
            .put("written", written)
            .put("submitted", progress.submitted)
        preferences.edit().putString(progressKey(learner, topic, part), json.toString()).apply()
    }

    private fun progressKey(learner: LearnerAccount, topic: NativeSyllabusTopic, part: String): String =
        "progress:${learner.uid}:${learner.grade}:${topic.id}:$part"

    private fun postLesson(
        learner: LearnerAccount,
        topic: NativeSyllabusTopic,
        part: String,
        token: String?
    ): JSONObject {
        val tutorId = NativeCurriculum.tutorFor(topic.subject, topic.grade, topic.tutorId)
        if (tutorId.isBlank()) throw IllegalStateException("A tutor has not yet been assigned to this subject.")

        val profile = JSONObject()
            .put("name", learner.name)
            .put("grade", learner.grade)
            .put("school", learner.school)
            .put("province", learner.province)
            .put("district", learner.district)
            .put("languageAid", learner.languageAid)
            .put("pace", learner.pace)
            .put("tutorId", tutorId)

        val body = JSONObject()
            .put("tutorId", tutorId)
            .put("profile", profile)
            .put("topicId", topic.id)
            .put(
                "customTopic",
                buildString {
                    append("NATIVE PRIMARY CBC TOPIC\n")
                    append("Grade: ${topic.grade}\nSubject: ${topic.subject}\n")
                    append("Topic: ${topic.title}\n")
                    append("Syllabus summary: ${topic.summary}\n")
                    append("Key terms: ${topic.keyTerms.joinToString(", ")}\n")
                    if (topic.learningPoints.isNotEmpty()) {
                        append("Learning points: ${topic.learningPoints.joinToString("; ")}\n")
                    }
                    append("Learner level: age-appropriate primary education.\n")
                    append("Teach from the supplied topic specification; do not substitute a different topic. ")
                    append("Explain every key term in order, use a familiar Zambian example, check understanding ")
                    append("before moving on, and finish with short practice and feedback. ")
                    if (topic.grade in setOf("Grade 1", "Grade 2", "Grade 3")) {
                        append("Use short sentences, concrete objects, songs, stories, pictures and guided play. ")
                        append("Avoid senior-secondary terminology and avoid assuming independent internet research.")
                    } else {
                        append("Use clear upper-primary explanations, worked examples, diagrams described in words, ")
                        append("and progressively harder questions appropriate to the grade.")
                    }
                }
            )
            .put("part", part)

        val base = BuildConfig.API_BASE_URL.trimEnd('/')
        if (!base.startsWith("https://")) {
            throw IllegalStateException("Kasukulu's lesson service must use a secure HTTPS address.")
        }
        val connection = (URL("$base/api/tutor/lesson").openConnection() as HttpURLConnection)
        try {
            connection.requestMethod = "POST"
            connection.connectTimeout = 20_000
            connection.readTimeout = 120_000
            connection.doOutput = true
            connection.setRequestProperty("Content-Type", "application/json; charset=utf-8")
            connection.setRequestProperty("Accept", "application/json")
            connection.setRequestProperty("X-Kasukulu-Device", deviceId())
            if (!token.isNullOrBlank()) connection.setRequestProperty("X-Kasukulu-Auth", token)
            connection.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }

            val status = connection.responseCode
            val stream = if (status in 200..299) connection.inputStream else connection.errorStream
            val responseText = stream?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }.orEmpty()
            val response = try {
                JSONObject(responseText)
            } catch (_: Exception) {
                JSONObject().put("error", "The lesson service returned an unreadable response.")
            }
            if (status !in 200..299 || response.has("error")) {
                throw IllegalStateException(response.optString("error").ifBlank {
                    "The lesson could not be prepared. Please try again."
                })
            }
            if (response.optJSONArray("sections")?.length()?.let { it > 0 } != true ||
                response.optJSONArray("mcq") == null ||
                response.optJSONArray("written") == null
            ) {
                throw IllegalStateException("The lesson came back incomplete. Please try again.")
            }
            return response
        } finally {
            connection.disconnect()
        }
    }

    private fun cachedLesson(raw: String): NativeLesson? = try {
        val wrapper = JSONObject(raw)
        val cachedAt = wrapper.optLong("cachedAt", 0L)
        val maxOfflineAgeMs = 24L * 60L * 60L * 1000L
        if (cachedAt <= 0L || System.currentTimeMillis() - cachedAt > maxOfflineAgeMs) {
            null
        } else {
            wrapper.optJSONObject("payload")?.let(::parseLesson)
        }
    } catch (_: Exception) {
        null
    }

    fun localStudySummary(uid: String): NativeLocalStudySummary {
        val all = preferences.all
        val lessonPrefix = "lesson:${uid}:"
        val progressPrefix = "progress:${uid}:"
        val lessonCount = all.keys.count { it.startsWith(lessonPrefix) }
        var mcqAnswered = 0
        var writtenAnswered = 0
        var savedExercises = 0
        all.forEach { (key, value) ->
            if (key.startsWith(progressPrefix) && value is String) {
                try {
                    val json = JSONObject(value)
                    val mcq = json.optJSONObject("mcq") ?: JSONObject()
                    val written = json.optJSONObject("written") ?: JSONObject()
                    mcqAnswered += mcq.length()
                    writtenAnswered += written.length()
                    if (mcq.length() > 0 || written.length() > 0) savedExercises++
                } catch (_: Exception) {
                    // Ignore an unreadable local progress record.
                }
            }
        }
        return NativeLocalStudySummary(lessonCount, savedExercises, mcqAnswered, writtenAnswered)
    }

    private fun deviceId(): String {
        val saved = preferences.getString("device_id", null)
        if (!saved.isNullOrBlank()) return saved
        val created = UUID.randomUUID().toString().replace("-", "")
        preferences.edit().putString("device_id", created).apply()
        return created
    }

    private fun cacheKey(learner: LearnerAccount, topic: NativeSyllabusTopic, part: String): String =
        "lesson:${learner.uid}:${learner.grade}:${learner.languageAid}:${topic.id}:$part"

    private fun parseLesson(json: JSONObject): NativeLesson {
        val sections = json.arrayObjects("sections") { item ->
            NativeLessonSection(
                heading = item.optString("heading"),
                explanation = item.optString("explanation"),
                example = item.optString("example"),
                exampleSteps = item.stringList("exampleSteps"),
                keyPoint = item.optString("keyPoint"),
                checkQuestion = item.optString("checkQuestion"),
                checkAnswer = item.optString("checkAnswer")
            )
        }
        val mcq = json.arrayObjects("mcq") { item ->
            NativeQuizQuestion(
                question = item.optString("question"),
                options = item.stringList("options"),
                correctIndex = item.optInt("correctIndex", 0),
                explanation = item.optString("explanation")
            )
        }
        val written = json.arrayObjects("written") { item ->
            NativeWrittenQuestion(
                question = item.optString("question"),
                maxMarks = item.optInt("maxMarks", 0),
                markingPoints = item.stringList("markingPoints"),
                modelAnswer = item.optString("modelAnswer")
            )
        }
        return NativeLesson(
            title = json.optString("title"),
            objective = json.optString("objective"),
            introduction = json.optString("introduction"),
            estimatedMinutes = json.optInt("estimatedMinutes", 15),
            sections = sections,
            summary = json.stringList("summary"),
            mustKnow = json.stringList("mustKnow"),
            examTip = json.optString("examTip"),
            definitions = json.arrayObjects("definitions") { NativeDefinition(it.optString("term"), it.optString("meaning")) },
            eczExamples = json.arrayObjects("eczExamples") { NativeEczExample(it.optString("question"), it.optString("answer")) },
            mcq = mcq,
            written = written,
            part = json.optString("part")
        )
    }

    private fun JSONObject.stringList(name: String): List<String> =
        optJSONArray(name).orEmptyList().mapNotNull { value ->
            if (value is String && value.isNotBlank()) value else null
        }

    private fun <T> JSONObject.arrayObjects(name: String, map: (JSONObject) -> T): List<T> =
        optJSONArray(name).orEmptyList().mapNotNull { value ->
            (value as? JSONObject)?.let(map)
        }

    private fun JSONArray?.orEmptyList(): List<Any?> {
        if (this == null) return emptyList()
        return (0 until length()).map { index -> opt(index) }
    }
}
