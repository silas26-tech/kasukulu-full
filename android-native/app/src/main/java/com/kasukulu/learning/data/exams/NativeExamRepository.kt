package com.kasukulu.learning.data.exams

import android.content.Context
import com.google.firebase.FirebaseApp
import com.google.firebase.auth.FirebaseAuth
import com.kasukulu.learning.BuildConfig
import com.kasukulu.learning.data.learner.LearnerAccount
import com.kasukulu.learning.feature.exams.NativeExamSubjects
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.UUID

data class NativeExamQuestion(
    val question: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanation: String,
    val topic: String
)

data class NativeMockPaper(
    val subject: String,
    val durationMinutes: Int,
    val variant: Int,
    val questions: List<NativeExamQuestion>
)

data class NativeWrittenPracticeQuestion(
    val question: String,
    val commandWord: String,
    val marks: Int,
    val markingPoints: List<String>,
    val modelAnswer: String,
    val topic: String
)

data class NativeWrittenPracticeSet(
    val subject: String,
    val variant: Int,
    val questions: List<NativeWrittenPracticeQuestion>
)

data class NativeWrittenRun(
    val answers: Map<Int, String> = emptyMap(),
    val submitted: Boolean = false
)

data class NativeExamRun(
    val answers: Map<Int, Int> = emptyMap(),
    val submitted: Boolean = false,
    val endsAt: Long = 0L
)

data class NativeExamLocalSummary(
    val papersStarted: Int,
    val papersSubmitted: Int,
    val answersSaved: Int,
    val writtenSetsStarted: Int,
    val writtenSetsSubmitted: Int,
    val writtenAnswersSaved: Int
)

class NativeExamRepository(context: Context) {
    private val preferences = context.applicationContext.getSharedPreferences("kasukulu_native_exams_v1", Context.MODE_PRIVATE)
    private val devicePreferences = context.applicationContext.getSharedPreferences("kasukulu_native_lessons_v1", Context.MODE_PRIVATE)

    suspend fun loadMock(learner: LearnerAccount, subject: String, variant: Int): NativeMockPaper {
        if (!NativeExamSubjects.subjectsFor(learner.grade).contains(subject)) {
            throw IllegalArgumentException("This subject is not available in the current ECZ mock-paper catalogue for your grade.")
        }
        val key = paperKey(learner, subject, variant)
        val cached = preferences.getString(key, null)
        val user = try {
            FirebaseAuth.getInstance(FirebaseApp.getInstance("kasukulu")).currentUser
        } catch (_: Exception) {
            null
        }
        if (user?.uid != learner.uid) {
            throw IllegalStateException("Your Kasukulu account could not be verified. Please sign in again.")
        }
        val token = try {
            user.getIdToken(false).await()?.token
        } catch (_: Exception) {
            null
        }?.takeIf { it.isNotBlank() }
        if (token.isNullOrBlank()) {
            if (!cached.isNullOrBlank()) cachedPaper(cached, variant.coerceIn(0, 2))?.let { return it }
            throw IllegalStateException("Your Kasukulu session could not be verified. Please sign in again.")
        }

        return try {
            val response = withContext(Dispatchers.IO) {
                postMock(learner, subject, variant.coerceIn(0, 2), token)
            }
            val paper = parsePaper(response, subject, variant.coerceIn(0, 2))
            preferences.edit().putString(
                key,
                JSONObject().put("cachedAt", System.currentTimeMillis()).put("payload", response).toString()
            ).apply()
            paper
        } catch (error: IOException) {
            if (!cached.isNullOrBlank()) {
                cachedPaper(cached, variant.coerceIn(0, 2)) ?: throw IllegalStateException(
                    "Connect to the internet to verify access and refresh this mock paper."
                )
            } else throw error
        }
    }

    suspend fun loadWrittenPractice(learner: LearnerAccount, subject: String, variant: Int): NativeWrittenPracticeSet {
        if (!NativeExamSubjects.subjectsFor(learner.grade).contains(subject)) {
            throw IllegalArgumentException("Written practice is not available for this subject and grade.")
        }
        val key = writtenPaperKey(learner, subject, variant)
        val cached = preferences.getString(key, null)
        val user = try {
            FirebaseAuth.getInstance(FirebaseApp.getInstance("kasukulu")).currentUser
        } catch (_: Exception) {
            null
        }
        if (user?.uid != learner.uid) throw IllegalStateException("Your Kasukulu account could not be verified. Please sign in again.")
        val token = try { user.getIdToken(false).await()?.token } catch (_: Exception) { null }?.takeIf { it.isNotBlank() }
        if (token.isNullOrBlank()) {
            if (!cached.isNullOrBlank()) cachedWrittenSet(cached, variant.coerceIn(0, 2))?.let { return it }
            throw IllegalStateException("Your Kasukulu session could not be verified. Please sign in again.")
        }
        return try {
            val response = withContext(Dispatchers.IO) {
                postWrittenPractice(learner, subject, variant.coerceIn(0, 2), token)
            }
            val set = parseWrittenSet(response, subject, variant.coerceIn(0, 2))
            preferences.edit().putString(
                key,
                JSONObject().put("cachedAt", System.currentTimeMillis()).put("payload", response).toString()
            ).apply()
            set
        } catch (error: IOException) {
            if (!cached.isNullOrBlank()) cachedWrittenSet(cached, variant.coerceIn(0, 2))
                ?: throw IllegalStateException("Connect to the internet to verify access and refresh written practice.")
            else throw error
        }
    }

    fun loadWrittenRun(learner: LearnerAccount, subject: String, variant: Int): NativeWrittenRun {
        val raw = preferences.getString(writtenRunKey(learner, subject, variant), null) ?: return NativeWrittenRun()
        return try {
            val json = JSONObject(raw)
            val answerJson = json.optJSONObject("answers") ?: JSONObject()
            val answers = mutableMapOf<Int, String>()
            answerJson.keys().forEach { key -> key.toIntOrNull()?.let { answers[it] = answerJson.optString(key) } }
            NativeWrittenRun(answers, json.optBoolean("submitted", false))
        } catch (_: Exception) { NativeWrittenRun() }
    }

    fun saveWrittenRun(learner: LearnerAccount, subject: String, variant: Int, run: NativeWrittenRun) {
        val answers = JSONObject()
        run.answers.forEach { (index, answer) -> answers.put(index.toString(), answer) }
        preferences.edit().putString(
            writtenRunKey(learner, subject, variant),
            JSONObject().put("answers", answers).put("submitted", run.submitted).toString()
        ).apply()
    }

    private fun postWrittenPractice(learner: LearnerAccount, subject: String, variant: Int, token: String): JSONObject {
        val profile = JSONObject()
            .put("name", learner.name)
            .put("grade", learner.grade)
            .put("school", learner.school)
            .put("province", learner.province)
            .put("district", learner.district)
            .put("languageAid", learner.languageAid)
            .put("pace", learner.pace)
        val body = JSONObject().put("profile", profile).put("subject", subject).put("variant", variant)
        val base = BuildConfig.API_BASE_URL.trimEnd('/')
        if (!base.startsWith("https://")) throw IllegalStateException("Kasukulu's exam service must use HTTPS.")
        val connection = URL("$base/api/tutor/written-practice").openConnection() as HttpURLConnection
        try {
            connection.requestMethod = "POST"
            connection.connectTimeout = 20_000
            connection.readTimeout = 120_000
            connection.doOutput = true
            connection.setRequestProperty("Content-Type", "application/json; charset=utf-8")
            connection.setRequestProperty("Accept", "application/json")
            connection.setRequestProperty("X-Kasukulu-Auth", token)
            connection.setRequestProperty("X-Kasukulu-Device", deviceId())
            connection.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }
            val status = connection.responseCode
            val stream = if (status in 200..299) connection.inputStream else connection.errorStream
            val text = stream?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }.orEmpty()
            val response = try { JSONObject(text) } catch (_: Exception) {
                JSONObject().put("error", "The written-practice service returned an unreadable response.")
            }
            if (status !in 200..299 || response.has("error")) {
                throw IllegalStateException(response.optString("error").ifBlank { "Written practice could not be prepared." })
            }
            if (response.optJSONArray("questions")?.length()?.let { it > 0 } != true) {
                throw IllegalStateException("The written-practice set contains no questions.")
            }
            return response
        } finally {
            connection.disconnect()
        }
    }

    private fun parseWrittenSet(json: JSONObject, subject: String, variant: Int): NativeWrittenPracticeSet {
        val array = json.optJSONArray("questions") ?: throw IllegalStateException("No written questions were returned.")
        val questions = (0 until array.length()).mapNotNull { index ->
            val item = array.optJSONObject(index) ?: return@mapNotNull null
            val question = item.optString("question")
            val marks = item.optInt("marks", 0)
            val points = item.optJSONArray("markingPoints").orEmptyStrings()
            if (question.isBlank() || marks <= 0 || points.isEmpty()) return@mapNotNull null
            NativeWrittenPracticeQuestion(
                question = question,
                commandWord = item.optString("commandWord"),
                marks = marks,
                markingPoints = points,
                modelAnswer = item.optString("modelAnswer"),
                topic = item.optString("topic")
            )
        }
        if (questions.isEmpty()) throw IllegalStateException("The written-practice set did not contain usable questions.")
        return NativeWrittenPracticeSet(subject, variant, questions)
    }

    private fun cachedWrittenSet(raw: String, variant: Int): NativeWrittenPracticeSet? = try {
        val wrapper = JSONObject(raw)
        val cachedAt = wrapper.optLong("cachedAt", 0L)
        val maxOfflineAgeMs = 24L * 60L * 60L * 1000L
        if (cachedAt <= 0L || System.currentTimeMillis() - cachedAt > maxOfflineAgeMs) null
        else wrapper.optJSONObject("payload")?.let { parseWrittenSet(it, it.optString("subject"), variant) }
    } catch (_: Exception) { null }

    fun loadRun(learner: LearnerAccount, subject: String, variant: Int): NativeExamRun {
        val raw = preferences.getString(runKey(learner, subject, variant), null) ?: return NativeExamRun()
        return try {
            val json = JSONObject(raw)
            val answerJson = json.optJSONObject("answers") ?: JSONObject()
            val answers = mutableMapOf<Int, Int>()
            answerJson.keys().forEach { key -> key.toIntOrNull()?.let { answers[it] = answerJson.optInt(key) } }
            NativeExamRun(answers, json.optBoolean("submitted", false), json.optLong("endsAt", 0L))
        } catch (_: Exception) {
            NativeExamRun()
        }
    }

    fun saveRun(learner: LearnerAccount, subject: String, variant: Int, run: NativeExamRun) {
        val answers = JSONObject()
        run.answers.forEach { (index, option) -> answers.put(index.toString(), option) }
        val json = JSONObject()
            .put("answers", answers)
            .put("submitted", run.submitted)
            .put("endsAt", run.endsAt)
        preferences.edit().putString(runKey(learner, subject, variant), json.toString()).apply()
    }

    fun localSummary(uid: String): NativeExamLocalSummary {
        val all = preferences.all
        val prefix = "run:$uid:"
        var started = 0
        var submitted = 0
        var answers = 0
        var writtenStarted = 0
        var writtenSubmitted = 0
        var writtenAnswers = 0
        all.forEach { (key, value) ->
            if (key.startsWith(prefix) && value is String) {
                started++
                try {
                    val json = JSONObject(value)
                    answers += json.optJSONObject("answers")?.length() ?: 0
                    if (json.optBoolean("submitted")) submitted++
                } catch (_: Exception) {
                    // Ignore invalid local run records.
                }
            } else if (key.startsWith("written-run:$uid:") && value is String) {
                writtenStarted++
                try {
                    val json = JSONObject(value)
                    writtenAnswers += json.optJSONObject("answers")?.length() ?: 0
                    if (json.optBoolean("submitted")) writtenSubmitted++
                } catch (_: Exception) {
                    // Ignore invalid written-practice records.
                }
            }
        }
        return NativeExamLocalSummary(started, submitted, answers, writtenStarted, writtenSubmitted, writtenAnswers)
    }

    private fun postMock(
        learner: LearnerAccount,
        subject: String,
        variant: Int,
        token: String
    ): JSONObject {
        val profile = JSONObject()
            .put("name", learner.name)
            .put("grade", learner.grade)
            .put("school", learner.school)
            .put("province", learner.province)
            .put("district", learner.district)
            .put("languageAid", learner.languageAid)
            .put("pace", learner.pace)
        val body = JSONObject()
            .put("profile", profile)
            .put("subject", subject)
            .put("variant", variant)
        val base = BuildConfig.API_BASE_URL.trimEnd('/')
        if (!base.startsWith("https://")) {
            throw IllegalStateException("Kasukulu's exam service must use a secure HTTPS address.")
        }
        val connection = URL("$base/api/tutor/mock").openConnection() as HttpURLConnection
        try {
            connection.requestMethod = "POST"
            connection.connectTimeout = 20_000
            connection.readTimeout = 120_000
            connection.doOutput = true
            connection.setRequestProperty("Content-Type", "application/json; charset=utf-8")
            connection.setRequestProperty("Accept", "application/json")
            connection.setRequestProperty("X-Kasukulu-Auth", token)
            connection.setRequestProperty("X-Kasukulu-Device", deviceId())
            connection.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }
            val status = connection.responseCode
            val stream = if (status in 200..299) connection.inputStream else connection.errorStream
            val text = stream?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }.orEmpty()
            val response = try { JSONObject(text) } catch (_: Exception) {
                JSONObject().put("error", "The exam service returned an unreadable response.")
            }
            if (status !in 200..299 || response.has("error")) {
                throw IllegalStateException(response.optString("error").ifBlank { "The mock paper could not be prepared." })
            }
            if (response.optJSONArray("questions")?.length()?.let { it > 0 } != true) {
                throw IllegalStateException("The exam paper came back without questions.")
            }
            return response
        } finally {
            connection.disconnect()
        }
    }

    private fun parsePaper(json: JSONObject, subject: String, variant: Int): NativeMockPaper {
        val array = json.optJSONArray("questions") ?: throw IllegalStateException("The mock paper has no questions.")
        val questions = (0 until array.length()).mapNotNull { index ->
            val item = array.optJSONObject(index) ?: return@mapNotNull null
            val options = item.optJSONArray("options").orEmptyStrings()
            val correctIndex = item.optInt("correctIndex", -1)
            val question = item.optString("question")
            if (question.isBlank() || options.size != 4 || correctIndex !in 0..3) return@mapNotNull null
            NativeExamQuestion(
                question = question,
                options = options,
                correctIndex = correctIndex,
                explanation = item.optString("explanation"),
                topic = item.optString("topic")
            )
        }
        if (questions.isEmpty()) throw IllegalStateException("The mock paper did not contain usable questions.")
        return NativeMockPaper(subject, json.optInt("durationMinutes", 20), variant, questions)
    }

    private fun cachedPaper(raw: String, variant: Int): NativeMockPaper? = try {
        val wrapper = JSONObject(raw)
        val cachedAt = wrapper.optLong("cachedAt", 0L)
        val maxOfflineAgeMs = 24L * 60L * 60L * 1000L
        if (cachedAt <= 0L || System.currentTimeMillis() - cachedAt > maxOfflineAgeMs) null
        else wrapper.optJSONObject("payload")?.let { parsePaper(it, it.optString("subject"), variant) }
    } catch (_: Exception) {
        null
    }

    private fun JSONArray?.orEmptyStrings(): List<String> {
        if (this == null) return emptyList()
        return (0 until length()).mapNotNull { index -> optString(index).takeIf { it.isNotBlank() } }
    }

    private fun deviceId(): String {
        val saved = devicePreferences.getString("device_id", null)
        if (!saved.isNullOrBlank()) return saved
        val created = UUID.randomUUID().toString().replace("-", "")
        devicePreferences.edit().putString("device_id", created).apply()
        return created
    }

    private fun paperKey(learner: LearnerAccount, subject: String, variant: Int) =
        "paper:${learner.uid}:${learner.grade}:$subject:$variant"

    private fun writtenPaperKey(learner: LearnerAccount, subject: String, variant: Int) =
        "written-paper:${learner.uid}:${learner.grade}:$subject:$variant"

    private fun writtenRunKey(learner: LearnerAccount, subject: String, variant: Int) =
        "written-run:${learner.uid}:${learner.grade}:$subject:$variant"

    private fun runKey(learner: LearnerAccount, subject: String, variant: Int) =
        "run:${learner.uid}:${learner.grade}:$subject:$variant"
}
