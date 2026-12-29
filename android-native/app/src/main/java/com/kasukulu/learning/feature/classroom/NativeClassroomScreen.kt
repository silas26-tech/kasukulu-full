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

private val ClassroomInk = Color(0xFF173A2D)
private val ClassroomGreen = Color(0xFF45C98F)
private val ClassroomMuted = Color(0xFF587064)

@Composable
fun NativeClassroomScreen(
    grade: String,
    onBack: () -> Unit
) {
    var selectedSubject by rememberSaveable(grade) { mutableStateOf<String?>(null) }
    var selectedTopicId by rememberSaveable(grade) { mutableStateOf<String?>(null) }
    val subjects = NativeCurriculum.subjectsFor(grade)
    val selectedTopic = NativeCurriculum.topics.firstOrNull { it.id == selectedTopicId }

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
            Text("$grade · Your syllabus learning space", color = ClassroomMuted, fontSize = 14.sp)
            Spacer(Modifier.height(18.dp))

            when {
                selectedTopic != null -> {
                    Text(selectedTopic.subject, color = ClassroomMuted, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                    Spacer(Modifier.height(6.dp))
                    Text(selectedTopic.title, color = ClassroomInk, fontSize = 23.sp, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(12.dp))
                    Text(selectedTopic.summary, color = ClassroomInk, fontSize = 16.sp, lineHeight = 24.sp)
                    Spacer(Modifier.height(18.dp))
                    Text("Key terms", color = ClassroomInk, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                    selectedTopic.keyTerms.forEach { term ->
                        Text("• $term", color = ClassroomInk, modifier = Modifier.padding(top = 7.dp), fontSize = 15.sp)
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
                    Text(
                        "This topic is connected to the native syllabus catalogue. The full AI lesson, exercise and saved-work flow is the next classroom integration.",
                        color = ClassroomMuted,
                        fontSize = 13.sp,
                        lineHeight = 19.sp
                    )
                }
                selectedSubject != null -> {
                    val topics = NativeCurriculum.topicsFor(grade, selectedSubject!!)
                    Text(selectedSubject!!, color = ClassroomInk, fontSize = 21.sp, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(12.dp))
                    LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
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
                subjects.isNotEmpty() -> {
                    Text("Choose a subject", color = ClassroomInk, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(12.dp))
                    LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        items(subjects, key = { it }) { subject ->
                            val count = NativeCurriculum.topicsFor(grade, subject).size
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
                                        Text("$count syllabus topics", color = ClassroomMuted, fontSize = 13.sp)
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
                            Text("Your grade's syllabus pack is being connected", color = ClassroomInk, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                            Spacer(Modifier.height(8.dp))
                            Text(
                                "We are keeping the curriculum separate by grade and pathway. This prevents older Form topics from being shown as the current CBC syllabus. No topics have been invented for this grade.",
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
