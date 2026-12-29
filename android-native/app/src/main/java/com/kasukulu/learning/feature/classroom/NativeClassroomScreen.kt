package com.kasukulu.learning.feature.classroom

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kasukulu.learning.data.learner.LearnerAccount
import com.kasukulu.learning.feature.gce.NativeGceSubjects

private val ClassroomInk = Color(0xFF173A2D)
private val ClassroomGreen = Color(0xFF45C98F)
private val ClassroomMuted = Color(0xFF587064)

@Composable
fun NativeClassroomScreen(
    learner: LearnerAccount,
    onBack: () -> Unit,
    onStartLesson: (NativeSyllabusTopic) -> Unit
) {
    val grade = learner.grade
    var selectedSubject by rememberSaveable(learner.uid, learner.wing) { mutableStateOf<String?>(null) }
    var selectedTopicId by rememberSaveable(learner.uid, learner.wing) { mutableStateOf<String?>(null) }
    val primaryGrades = setOf("Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6")
    val formGrades = setOf("Grade 8", "Grade 9", "Grade 10", "Grade 11")
    val isPrimary = grade in primaryGrades
    val isForm = grade in formGrades
    val subjects = when {
        learner.wing == "GCE" -> NativeGceSubjects.selected(learner.gceSubjects).map { it.name }
        learner.wing == "A-Level" -> NativeALevelPathways.officialSubjects
        isPrimary -> NativePrimaryCurriculum.subjectsFor(grade)
        isForm -> NativeFormCurriculum.topics.filter { it.grade == grade }.map { it.subject }.distinct().sorted()
        else -> NativeCurriculum.subjectsFor(grade)
    }
    val selectedTopic = NativeCurriculum.topics.firstOrNull { it.id == selectedTopicId }
        ?: NativePrimaryCurriculumTopics.topics.firstOrNull { it.id == selectedTopicId }
        ?: NativeFormCurriculum.topics.firstOrNull { it.id == selectedTopicId }

    Surface(modifier = Modifier.fillMaxSize(), color = Color(0xFFF5FAF6)) {
        Column(modifier = Modifier.fillMaxSize().padding(20.dp)) {
            OutlinedButton(onClick = {
                if (selectedTopicId != null) selectedTopicId = null
                else if (selectedSubject != null) selectedSubject = null
                else onBack()
            }) {
                Text(if (selectedTopicId != null) "Back to topics" else if (selectedSubject != null) "Back to subjects" else "Back home")
            }
            Spacer(Modifier.height(14.dp))
            Text("My Classroom", fontSize = 28.sp, fontWeight = FontWeight.ExtraBold, color = ClassroomInk)
            Text("${learner.wing} · $grade · Your syllabus learning space", color = ClassroomMuted, fontSize = 14.sp)
            Spacer(Modifier.height(18.dp))

            when {
                selectedTopic != null -> {
                    Text(selectedTopic.subject, color = ClassroomMuted, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                    Text(
                        when (selectedTopic.sourceStatus) {
                            "SCOPE_CHECKED" -> "CBC syllabus scope checked"
                            "REVIEW_REQUIRED" -> "Draft topic pack · official syllabus review pending"
                            else -> "Legacy topic pack · transition review required"
                        },
                        color = ClassroomMuted,
                        fontSize = 12.sp
                    )
                    Spacer(Modifier.height(6.dp))
                    Text(selectedTopic.title, color = ClassroomInk, fontSize = 23.sp, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(12.dp))
                    Text(selectedTopic.summary, color = ClassroomInk, fontSize = 16.sp, lineHeight = 24.sp)
                    Spacer(Modifier.height(18.dp))
                    Text("Key terms", color = ClassroomInk, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                    selectedTopic.keyTerms.forEach { term ->
                        Text("• $term", color = ClassroomInk, modifier = Modifier.padding(top = 7.dp), fontSize = 15.sp)
                    }
                    if (selectedTopic.learningPoints.isNotEmpty()) {
                        Spacer(Modifier.height(18.dp))
                        Text("What you will learn", color = ClassroomInk, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                        selectedTopic.learningPoints.forEach { point ->
                            Text("• $point", color = ClassroomInk, modifier = Modifier.padding(top = 7.dp), fontSize = 15.sp, lineHeight = 21.sp)
                        }
                    }
                    Spacer(Modifier.height(18.dp))
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                        shape = RoundedCornerShape(18.dp)
                    ) {
                        Column(Modifier.padding(16.dp)) {
                            Text("Start thinking", color = ClassroomInk, fontWeight = FontWeight.Bold)
                            Spacer(Modifier.height(6.dp))
                            Text(selectedTopic.starterPrompt, color = ClassroomInk, lineHeight = 22.sp)
                        }
                    }
                    Spacer(Modifier.height(18.dp))
                    Button(
                        onClick = { onStartLesson(selectedTopic) },
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("Start lesson")
                    }
                    Text(
                        "Lessons use Kasukulu's existing authenticated tutor service. Generated lessons and your exercise answers are cached on this device.",
                        color = ClassroomMuted,
                        fontSize = 12.sp,
                        lineHeight = 18.sp
                    )
                }
                selectedSubject != null -> {
                    Text(selectedSubject!!, color = ClassroomInk, fontSize = 21.sp, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(12.dp))
                    if (isPrimary) {
                        val primaryTopics = NativePrimaryCurriculumTopics.topics.filter {
                            it.grade == grade && it.subject == selectedSubject
                        }
                        if (primaryTopics.isEmpty()) {
                            Card(
                                modifier = Modifier.fillMaxWidth(),
                                colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                                shape = RoundedCornerShape(18.dp)
                            ) {
                                Column(Modifier.padding(18.dp)) {
                                    Text("Official learning area · topic pack pending", color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                                    Spacer(Modifier.height(7.dp))
                                    Text(
                                        "This subject belongs to the current primary learning-area structure. Its grade-specific teaching topics have not yet been individually transcribed and checked against the published CDC syllabus. Kasukulu will not show unverified draft notes as official lessons.",
                                        color = ClassroomInk,
                                        lineHeight = 21.sp
                                    )
                                }
                            }
                        } else {
                            Text("CDC 2024 syllabus topics · ${primaryTopics.size} topics", color = ClassroomMuted, fontSize = 13.sp)
                            Spacer(Modifier.height(8.dp))
                            LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                                items(primaryTopics, key = { it.id }) { topic ->
                                    Card(
                                        modifier = Modifier.fillMaxWidth().clickable { selectedTopicId = topic.id },
                                        colors = CardDefaults.cardColors(containerColor = Color.White),
                                        shape = RoundedCornerShape(16.dp)
                                    ) {
                                        Column(Modifier.padding(16.dp)) {
                                            Text(topic.title, color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                            Spacer(Modifier.height(5.dp))
                                            Text(topic.summary, color = ClassroomMuted, fontSize = 13.sp, lineHeight = 19.sp)
                                            Spacer(Modifier.height(8.dp))
                                            Text("View topic  ›", color = Color(0xFF18784E), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        }
                                    }
                                }
                            }
                        }
                    } else if (isForm) {
                        val formTopics = NativeFormCurriculum.topics.filter {
                            it.grade == grade && it.subject == selectedSubject
                        }
                        if (formTopics.isEmpty()) {
                            Card(
                                modifier = Modifier.fillMaxWidth(),
                                colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                                shape = RoundedCornerShape(18.dp)
                            ) {
                                Column(Modifier.padding(18.dp)) {
                                    Text("Topic pack not available for this grade", color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                                    Spacer(Modifier.height(7.dp))
                                    Text("No scope-checked topic records were found for this subject and form. The app will not borrow topics from another form.", color = ClassroomInk, lineHeight = 21.sp)
                                }
                            }
                        } else {
                            Text("CBC scope-checked topics · ${formTopics.size} topics", color = ClassroomMuted, fontSize = 13.sp)
                            Spacer(Modifier.height(8.dp))
                            LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                                items(formTopics, key = { it.id }) { topic ->
                                    Card(
                                        modifier = Modifier.fillMaxWidth().clickable { selectedTopicId = topic.id },
                                        colors = CardDefaults.cardColors(containerColor = Color.White),
                                        shape = RoundedCornerShape(16.dp)
                                    ) {
                                        Column(Modifier.padding(16.dp)) {
                                            Text(topic.title, color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                            Spacer(Modifier.height(5.dp))
                                            Text(topic.summary, color = ClassroomMuted, fontSize = 13.sp, lineHeight = 19.sp)
                                            Spacer(Modifier.height(8.dp))
                                            Text("View topic  ›", color = Color(0xFF18784E), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        }
                                    }
                                }
                            }
                        }
                    } else if (learner.wing == "A-Level") {
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                            shape = RoundedCornerShape(18.dp)
                        ) {
                            Column(Modifier.padding(18.dp)) {
                                Text("Official subject reference · syllabus review pending", color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                                Spacer(Modifier.height(7.dp))
                                Text(
                                    "This subject is listed in the 2023 Zambia Education Curriculum Framework. The Ministry's December 2026 announcement confirms the A-Level pathways and a maximum of four subjects, but the public source does not yet provide the complete approved subject-combination matrix or final subject-specific syllabus. Draft legacy topics are therefore withheld until reviewed.",
                                    color = ClassroomInk,
                                    lineHeight = 21.sp
                                )
                            }
                        }
                    } else {
                        val topicSubject = if (learner.wing == "GCE") NativeGceSubjects.findByName(selectedSubject!!)?.topicSubject ?: selectedSubject!! else selectedSubject!!
                        val topics = NativeCurriculum.topicsFor(grade, topicSubject)
                        if (topics.isEmpty()) {
                            Card(
                                modifier = Modifier.fillMaxWidth(),
                                colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                                shape = RoundedCornerShape(18.dp)
                            ) {
                                Column(Modifier.padding(18.dp)) {
                                    Text("Topic pack not connected yet", color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                                    Spacer(Modifier.height(7.dp))
                                    Text(NativeCurriculum.subjectStatus(grade, topicSubject), color = ClassroomInk, lineHeight = 21.sp)
                                    Spacer(Modifier.height(7.dp))
                                    Text(
                                        "We are keeping this subject visible so the learner can see the correct curriculum structure, but lessons will only appear after its official topic content has been checked and added.",
                                        color = ClassroomMuted,
                                        fontSize = 13.sp,
                                        lineHeight = 19.sp
                                    )
                                }
                            }
                        } else LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                            items(topics, key = { it.id }) { topic ->
                                Card(
                                    modifier = Modifier.fillMaxWidth().clickable { selectedTopicId = topic.id },
                                    colors = CardDefaults.cardColors(containerColor = Color.White),
                                    shape = RoundedCornerShape(16.dp)
                                ) {
                                    Column(Modifier.padding(16.dp)) {
                                        Text(topic.title, color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                        Spacer(Modifier.height(5.dp))
                                        Text(topic.summary, color = ClassroomMuted, fontSize = 13.sp, lineHeight = 19.sp)
                                        Spacer(Modifier.height(8.dp))
                                        Text("View topic  ›", color = Color(0xFF18784E), fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                    }
                                }
                            }
                        }
                    }
                }
                subjects.isNotEmpty() -> {
                    Text("Choose a subject", color = ClassroomInk, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                    if (grade == "Grade 7") {
                        Spacer(Modifier.height(10.dp))
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = Color(0xFFF1F4F1)),
                            shape = RoundedCornerShape(18.dp)
                        ) {
                            Column(Modifier.padding(16.dp)) {
                                Text("Legacy Grade 7 curriculum", color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 15.sp)
                                Text("Kept separate for learners following the previous school structure. The current CBC primary level covers Grades 1–6; source-verified Grade 4–6 topics appear in their own grade sections.", color = ClassroomMuted, fontSize = 13.sp, lineHeight = 19.sp)
                            }
                        }
                    }
                    if (learner.wing == "GCE") {
                        Spacer(Modifier.height(10.dp))
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                            shape = RoundedCornerShape(18.dp)
                        ) {
                            Column(Modifier.padding(16.dp)) {
                                Text("Your private-candidate subjects", color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                Text("Only the subjects selected in your GCE setup are shown here. Subject-specific topic packs are labelled when their source review is incomplete.", color = ClassroomInk, fontSize = 13.sp, lineHeight = 19.sp)
                            }
                        }
                    }
                    if (grade == "A-Level") {
                        Spacer(Modifier.height(12.dp))
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                            shape = RoundedCornerShape(18.dp)
                        ) {
                            Column(Modifier.padding(16.dp)) {
                                Text("New Zambian A-Level · maximum four subjects", color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                Text("12 specialist areas named by the Ministry", color = ClassroomMuted, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                Spacer(Modifier.height(6.dp))
                                NativeALevelPathways.pathways.forEach { pathway ->
                                    Text("• $pathway", color = ClassroomInk, fontSize = 13.sp, modifier = Modifier.padding(top = 3.dp))
                                }
                                Spacer(Modifier.height(10.dp))
                                Text("Five broad framework clusters", color = ClassroomInk, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                NativeALevelPathways.broadClusters.forEach { cluster ->
                                    Text("• $cluster", color = ClassroomMuted, fontSize = 12.sp, modifier = Modifier.padding(top = 2.dp))
                                }
                                Spacer(Modifier.height(7.dp))
                                Text(
                                    "The 26 framework subjects are listed below for reference. Approved subject combinations and final subject-specific syllabi are still pending, so legacy Cambridge lesson topics are not shown.",
                                    color = ClassroomMuted,
                                    fontSize = 12.sp,
                                    lineHeight = 17.sp
                                )
                            }
                        }
                    }
                    Spacer(Modifier.height(12.dp))
                    LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        items(subjects, key = { it }) { subject ->
                            val topicSubject = if (learner.wing == "GCE") NativeGceSubjects.findByName(subject)?.topicSubject ?: subject else subject
                            val count = when {
                                isPrimary -> NativePrimaryCurriculumTopics.topics.count { it.grade == grade && it.subject == subject }
                                isForm -> NativeFormCurriculum.topics.count { it.grade == grade && it.subject == subject }
                                learner.wing == "A-Level" -> 0
                                else -> NativeCurriculum.topicsFor(grade, topicSubject).size
                            }
                            Card(
                                modifier = Modifier.fillMaxWidth().clickable { selectedSubject = subject },
                                colors = CardDefaults.cardColors(containerColor = Color.White),
                                shape = RoundedCornerShape(16.dp)
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth().padding(17.dp),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(subject, color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                        Text(if (learner.wing == "A-Level") "Syllabus review pending" else if (count > 0) "$count syllabus topics" else "Topic pack pending", color = ClassroomMuted, fontSize = 13.sp)
                                        Text(
                                            NativeCurriculum.subjectStatus(grade, subject),
                                            color = ClassroomMuted,
                                            fontSize = 11.sp,
                                            lineHeight = 15.sp
                                        )
                                    }
                                    Text("›", color = ClassroomGreen, fontSize = 25.sp, fontWeight = FontWeight.Bold)
                                }
                            }
                        }
                    }
                }
                else -> {
                    Card(
                        colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                        shape = RoundedCornerShape(18.dp)
                    ) {
                        Column(Modifier.padding(18.dp)) {
                            Text(
                                if (learner.wing == "GCE") "Complete your GCE subject selection" else "Your grade's syllabus pack is being connected",
                                color = ClassroomInk,
                                fontWeight = FontWeight.Bold,
                                fontSize = 18.sp
                            )
                            Spacer(Modifier.height(8.dp))
                            Text(
                                if (learner.wing == "GCE") "No GCE subjects were found in your synced candidate profile. Open the GCE setup in Kasukulu, choose your subjects and sign in again after your settings sync." else "We are keeping the curriculum separate by grade and pathway. This prevents older Form topics from being shown as the current CBC syllabus. No topics have been invented for this grade.",
                                color = ClassroomInk,
                                lineHeight = 22.sp
                            )
                        }
                    }
                }
            }
        }
    }
}
