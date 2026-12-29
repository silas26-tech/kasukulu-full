package com.kasukulu.learning.feature.practicals

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kasukulu.learning.data.learner.LearnerAccount
import com.kasukulu.learning.data.practicals.NativePracticalLogEntry
import com.kasukulu.learning.data.practicals.NativePracticalRepository
import com.kasukulu.learning.feature.gce.NativeGceSubjects
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.UUID

private val PracticalInk = Color(0xFF173A2D)
private val PracticalMuted = Color(0xFF587064)
private val PracticalGreen = Color(0xFF18784E)

@Composable
fun NativePracticalScreen(
    learner: LearnerAccount,
    repository: NativePracticalRepository,
    onBack: () -> Unit
) {
    val baseInfo = remember(learner.grade) { NativePracticalCurriculum.infoFor(learner.grade) }
    val info = if (learner.wing == "GCE") {
        val selected = NativeGceSubjects.selected(learner.gceSubjects)
        baseInfo.copy(
            title = "GCE candidate · practical revision",
            subjects = baseInfo.subjects.filter { subject -> selected.any { it.name == subject || it.topicSubject == subject } }
        )
    } else baseInfo
    var selectedSubject by rememberSaveable { mutableStateOf<String?>(null) }
    var selectedGuideId by rememberSaveable { mutableStateOf<String?>(null) }
    var logbooks by remember(learner.uid) { mutableStateOf<Map<String, List<NativePracticalLogEntry>>>(emptyMap()) }
    var loading by remember(learner.uid) { mutableStateOf(true) }
    var syncMessage by remember { mutableStateOf("Your practical logbook is private to your account.") }
    val scope = rememberCoroutineScope()

    LaunchedEffect(learner.uid) {
        logbooks = repository.loadLogbooks(learner.uid)
        loading = false
    }

    val currentGuide = NativePracticalGuides.guides.firstOrNull { it.id == selectedGuideId }
    val subjectId = selectedSubject?.let(NativePracticalCurriculum::subjectId)

    fun saveEntries(id: String, entries: List<NativePracticalLogEntry>) {
        logbooks = logbooks + (id to entries)
        scope.launch {
            val synced = repository.saveLogbook(learner.uid, id, entries)
            syncMessage = if (synced) {
                "Logbook saved to your Kasukulu account."
            } else {
                "Saved on this device. It will sync when a connection is available."
            }
        }
    }

    Surface(modifier = Modifier.fillMaxSize(), color = Color(0xFFF5FAF6)) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(13.dp)
        ) {
            when {
                currentGuide != null && selectedSubject != null -> {
                    OutlinedButton(onClick = { selectedGuideId = null }) { Text("Back to ${selectedSubject}") }
                    Text(currentGuide.title, color = PracticalInk, fontSize = 25.sp, fontWeight = FontWeight.ExtraBold)
                    Text(currentGuide.subject, color = PracticalMuted, fontSize = 13.sp)
                    PracticalCard("Purpose", currentGuide.objective)
                    PracticalListCard("Apparatus and materials", currentGuide.materials)
                    PracticalListCard("Safety precautions", currentGuide.safety)
                    PracticalListCard("Procedure", currentGuide.steps)
                    PracticalListCard("What to record", currentGuide.record)
                    PracticalListCard("Review questions", currentGuide.questions)
                    Button(
                        onClick = {
                            val id = subjectId ?: return@Button
                            val entries = (logbooks[id] ?: emptyList()) + NativePracticalLogEntry(
                                id = UUID.randomUUID().toString(),
                                activity = currentGuide.title,
                                date = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date()),
                                status = "planned"
                            )
                            saveEntries(id, entries)
                            selectedGuideId = null
                        },
                        modifier = Modifier.fillMaxWidth()
                    ) { Text("Add activity to my logbook") }
                }

                selectedSubject != null && subjectId != null -> {
                    OutlinedButton(onClick = { selectedSubject = null }) { Text("Back to practical subjects") }
                    Text(selectedSubject!!, color = PracticalInk, fontSize = 25.sp, fontWeight = FontWeight.ExtraBold)
                    Text("Choose a practical guide", color = PracticalMuted, fontSize = 14.sp)
                    NativePracticalGuides.guidesFor(selectedSubject!!).forEach { guide ->
                        Card(
                            modifier = Modifier.fillMaxWidth().clickable { selectedGuideId = guide.id },
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(16.dp)
                        ) {
                            Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                                Text(guide.title, color = PracticalInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                Text(guide.objective, color = PracticalMuted, fontSize = 13.sp, lineHeight = 19.sp)
                                Text("Open practical guide  ›", color = PracticalGreen, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                            }
                        }
                    }

                    Spacer(Modifier.height(4.dp))
                    Text("My practical logbook", color = PracticalInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                    val entries = logbooks[subjectId].orEmpty()
                    if (entries.isEmpty()) {
                        Text("No activities recorded yet. Open a guide and add it to your logbook.", color = PracticalMuted, fontSize = 13.sp)
                    } else {
                        entries.forEach { entry ->
                            var observations by remember(entry.id) { mutableStateOf(entry.observations) }
                            var conclusion by remember(entry.id) { mutableStateOf(entry.conclusion) }
                            var status by remember(entry.id) { mutableStateOf(entry.status) }
                            Card(
                                modifier = Modifier.fillMaxWidth(),
                                colors = CardDefaults.cardColors(containerColor = Color.White),
                                shape = RoundedCornerShape(16.dp)
                            ) {
                                Column(Modifier.padding(15.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                    Text(entry.activity, color = PracticalInk, fontWeight = FontWeight.Bold)
                                    Text("Date: ${entry.date}", color = PracticalMuted, fontSize = 12.sp)
                                    Text("Status: ${status.replace('-', ' ')}", color = PracticalGreen, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                    Row(horizontalArrangement = Arrangement.spacedBy(7.dp)) {
                                        OutlinedButton(onClick = { status = "in-progress" }) { Text("In progress") }
                                        OutlinedButton(onClick = { status = "completed" }) { Text("Completed") }
                                    }
                                    OutlinedTextField(
                                        value = observations,
                                        onValueChange = { observations = it },
                                        modifier = Modifier.fillMaxWidth(),
                                        minLines = 2,
                                        label = { Text("Observations / results") }
                                    )
                                    OutlinedTextField(
                                        value = conclusion,
                                        onValueChange = { conclusion = it },
                                        modifier = Modifier.fillMaxWidth(),
                                        minLines = 2,
                                        label = { Text("Conclusion") }
                                    )
                                    Button(
                                        onClick = {
                                            val updated = entries.map {
                                                if (it.id == entry.id) it.copy(
                                                    observations = observations,
                                                    conclusion = conclusion,
                                                    status = status
                                                ) else it
                                            }
                                            saveEntries(subjectId, updated)
                                        },
                                        modifier = Modifier.fillMaxWidth()
                                    ) { Text("Save logbook entry") }
                                }
                            }
                        }
                    }
                    Text(syncMessage, color = PracticalMuted, fontSize = 12.sp)
                }

                else -> {
                    OutlinedButton(onClick = onBack) { Text("Back home") }
                    Text("My Practicals", color = PracticalInk, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold)
                    Text(info.title, color = PracticalMuted, fontSize = 14.sp)
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                        shape = RoundedCornerShape(18.dp)
                    ) {
                        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
                            Text(info.sbaLabel, color = PracticalInk, fontWeight = FontWeight.Bold)
                            Text(info.message, color = PracticalInk, fontSize = 13.sp, lineHeight = 20.sp)
                        }
                    }
                    if (loading) {
                        Text("Loading your practical logbook...", color = PracticalMuted)
                    } else if (info.subjects.isEmpty()) {
                        PracticalCard("Practical content is being prepared", info.message)
                    } else {
                        Text("Choose a subject", color = PracticalInk, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                        info.subjects.forEach { subject ->
                            val count = NativePracticalGuides.guidesFor(subject).size
                            Card(
                                modifier = Modifier.fillMaxWidth().clickable { selectedSubject = subject },
                                colors = CardDefaults.cardColors(containerColor = Color.White),
                                shape = RoundedCornerShape(15.dp)
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth().padding(16.dp),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                                        Text(subject, color = PracticalInk, fontWeight = FontWeight.Bold, fontSize = 15.sp)
                                        Text("$count practical guides · ${logbooks[NativePracticalCurriculum.subjectId(subject)].orEmpty().size} logbook entries", color = PracticalMuted, fontSize = 12.sp)
                                    }
                                    Text("›", color = PracticalGreen, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                                }
                            }
                        }
                        Text("These Kasukulu activities are supplementary practice guides. Your teacher sets and records official SBA tasks.", color = PracticalMuted, fontSize = 12.sp, lineHeight = 18.sp)
                    }
                }
            }
        }
    }
}

@Composable
private fun PracticalCard(title: String, body: String) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text(title, color = PracticalInk, fontWeight = FontWeight.Bold, fontSize = 15.sp)
            Text(body, color = PracticalInk, fontSize = 14.sp, lineHeight = 21.sp)
        }
    }
}

@Composable
private fun PracticalListCard(title: String, items: List<String>) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text(title, color = PracticalInk, fontWeight = FontWeight.Bold, fontSize = 15.sp)
            items.forEachIndexed { index, item ->
                Text("${index + 1}. $item", color = PracticalInk, fontSize = 14.sp, lineHeight = 20.sp)
            }
        }
    }
}
