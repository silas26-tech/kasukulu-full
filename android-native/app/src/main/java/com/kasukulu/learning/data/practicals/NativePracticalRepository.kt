package com.kasukulu.learning.data.practicals

import android.content.Context
import com.google.firebase.FirebaseApp
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FieldValue
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.SetOptions
import com.kasukulu.learning.BuildConfig
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull
import org.json.JSONArray
import org.json.JSONObject

data class NativePracticalLocalSummary(
    val subjectsWithEntries: Int,
    val totalEntries: Int,
    val pendingSyncSubjects: Int
)

data class NativePracticalLogEntry(
    val id: String,
    val activity: String,
    val date: String,
    val status: String,
    val observations: String = "",
    val conclusion: String = ""
)

class NativePracticalRepository(context: Context) {
    private val appContext = context.applicationContext
    private val preferences = appContext.getSharedPreferences("kasukulu_practical_logbooks_v1", Context.MODE_PRIVATE)

    private fun firestore(): FirebaseFirestore =
        FirebaseFirestore.getInstance(FirebaseApp.getInstance("kasukulu"), BuildConfig.FIRESTORE_DATABASE_ID)

    fun localSummary(uid: String): NativePracticalLocalSummary {
        val logbooks = readCache(uid)
        return NativePracticalLocalSummary(
            subjectsWithEntries = logbooks.count { it.value.isNotEmpty() },
            totalEntries = logbooks.values.sumOf { it.size },
            pendingSyncSubjects = pendingSubjects(uid).size
        )
    }

    suspend fun loadLogbooks(uid: String): Map<String, List<NativePracticalLogEntry>> {
        val local = readCache(uid)
        if (!isCurrentLearner(uid)) return local
        return try {
            val remote = withContext(Dispatchers.IO) {
                val snapshot = firestore()
                    .collection("practical_logbooks")
                    .document(uid)
                    .collection("subjects")
                    .get()
                    .await()
                snapshot.documents.mapNotNull { document ->
                    val raw = document.get("entries") as? List<*> ?: return@mapNotNull null
                    document.id to raw.mapNotNull(::parseEntry)
                }.toMap()
            }.toMutableMap()

            val pending = pendingSubjects(uid)
            pending.forEach { subjectId ->
                local[subjectId]?.let { remote[subjectId] = it }
            }
            saveCache(uid, remote)
            pending.forEach { subjectId ->
                val entries = remote[subjectId] ?: return@forEach
                if (trySaveRemote(uid, subjectId, entries)) clearPending(uid, subjectId)
            }
            remote
        } catch (_: Exception) {
            local
        }
    }

    suspend fun saveLogbook(
        uid: String,
        subjectId: String,
        entries: List<NativePracticalLogEntry>
    ): Boolean {
        require(subjectId in allowedSubjectIds) { "This practical subject is not enabled for logbook storage." }
        require(entries.size <= 200) { "This logbook has reached the maximum number of saved entries." }
        if (!isCurrentLearner(uid)) {
            throw IllegalStateException("Your Kasukulu account could not be verified. Please sign in again.")
        }

        val all = readCache(uid).toMutableMap()
        all[subjectId] = entries
        saveCache(uid, all)
        markPending(uid, subjectId)

        val synced = trySaveRemote(uid, subjectId, entries)
        if (synced) clearPending(uid, subjectId)
        return synced
    }

    private suspend fun trySaveRemote(
        uid: String,
        subjectId: String,
        entries: List<NativePracticalLogEntry>
    ): Boolean = try {
        val data = hashMapOf<String, Any>(
            "entries" to entries.map { entry ->
                mapOf(
                    "id" to entry.id,
                    "activity" to entry.activity,
                    "date" to entry.date,
                    "status" to entry.status,
                    "observations" to entry.observations,
                    "conclusion" to entry.conclusion
                )
            },
            "updatedAt" to FieldValue.serverTimestamp()
        )
        withTimeoutOrNull(8_000L) {
            withContext(Dispatchers.IO) {
                firestore()
                    .collection("practical_logbooks")
                    .document(uid)
                    .collection("subjects")
                    .document(subjectId)
                    .set(data, SetOptions.merge())
                    .await()
            }
            true
        } ?: false
    } catch (_: Exception) {
        false
    }

    private fun isCurrentLearner(uid: String): Boolean = try {
        FirebaseAuth.getInstance(FirebaseApp.getInstance("kasukulu")).currentUser?.uid == uid
    } catch (_: Exception) {
        false
    }

    private fun parseEntry(value: Any?): NativePracticalLogEntry? {
        val data = value as? Map<*, *> ?: return null
        val id = data["id"] as? String ?: return null
        val activity = data["activity"] as? String ?: return null
        return NativePracticalLogEntry(
            id = id,
            activity = activity,
            date = data["date"] as? String ?: "",
            status = data["status"] as? String ?: "planned",
            observations = data["observations"] as? String ?: "",
            conclusion = data["conclusion"] as? String ?: ""
        )
    }

    private fun readCache(uid: String): Map<String, List<NativePracticalLogEntry>> {
        return try {
            val raw = preferences.getString(cacheKey(uid), null) ?: return emptyMap()
            val json = JSONObject(raw)
            val result = mutableMapOf<String, List<NativePracticalLogEntry>>()
            json.keys().forEach { subjectId ->
                val array = json.optJSONArray(subjectId) ?: return@forEach
                result[subjectId] = (0 until array.length()).mapNotNull { index ->
                    parseEntry(array.optJSONObject(index)?.toMap())
                }
            }
            result
        } catch (_: Exception) {
            emptyMap()
        }
    }

    private fun saveCache(uid: String, logbooks: Map<String, List<NativePracticalLogEntry>>) {
        val json = JSONObject()
        logbooks.forEach { (subjectId, entries) ->
            val array = JSONArray()
            entries.forEach { entry ->
                array.put(
                    JSONObject()
                        .put("id", entry.id)
                        .put("activity", entry.activity)
                        .put("date", entry.date)
                        .put("status", entry.status)
                        .put("observations", entry.observations)
                        .put("conclusion", entry.conclusion)
                )
            }
            json.put(subjectId, array)
        }
        preferences.edit().putString(cacheKey(uid), json.toString()).apply()
    }

    private fun JSONObject.toMap(): Map<String, Any?> {
        val result = mutableMapOf<String, Any?>()
        keys().forEach { key -> result[key] = opt(key) }
        return result
    }

    private fun cacheKey(uid: String) = "logbooks:$uid"
    private fun pendingKey(uid: String) = "pending:$uid"

    private fun pendingSubjects(uid: String): MutableSet<String> =
        preferences.getStringSet(pendingKey(uid), emptySet())?.toMutableSet() ?: mutableSetOf()

    private fun markPending(uid: String, subjectId: String) {
        val set = pendingSubjects(uid)
        set.add(subjectId)
        preferences.edit().putStringSet(pendingKey(uid), set).apply()
    }

    private fun clearPending(uid: String, subjectId: String) {
        val set = pendingSubjects(uid)
        set.remove(subjectId)
        preferences.edit().putStringSet(pendingKey(uid), set).apply()
    }

    private val allowedSubjectIds = setOf(
        "biology", "chemistry", "physics", "agricultural_science", "geography",
        "computer_studies", "art_and_design", "musical_arts_education",
        "design_and_technology", "fashion_and_fabrics", "food_and_nutrition",
        "home_management", "physical_education", "hospitality_management",
        "travel_and_tourism",
        "english_language", "zambian_languages", "mathematics_and_science",
        "creative_and_technology_studies", "mathematics", "science", "social_studies",
        "technology_studies", "home_economics", "expressive_arts"
    )
}
