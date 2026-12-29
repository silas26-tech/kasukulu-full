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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kasukulu.learning.data.learner.LearnerAccount
import com.kasukulu.learning.data.lesson.NativeLesson
import com.kasukulu.learning.data.lesson.NativeLessonProgress
import com.kasukulu.learning.data.lesson.NativeLessonRepository
import com.kasukulu.learning.feature.classroom.NativeSyllabusTopic

private val LessonInk = Color(0xFF173A2D)
private val LessonMuted = Color(0xFF587064)

@Composable
fun NativeLessonScreen(
    learner: LearnerAccount,
    topic: NativeSyllabusTopic,
    lesson: NativeLesson,
    repository: NativeLessonRepository,
    onBack: () -> Unit
) {
    val initialProgress = remember(lesson.title, topic.id) {
        repository.loadProgress(learner, topic)
    }
    var mcqAnswers by remember(lesson.title, topic.id) { mutableStateOf(initialProgress.mcqAnswers) }
    var writtenAnswers by remember(lesson.title, topic.id) { mutableStateOf(initialProgress.writtenAnswers) }
    var submitted by remember(lesson.title, topic.id) { mutableStateOf(initialProgress.submitted) }

    LaunchedEffect(mcqAnswers, writtenAnswers, submitted) {
        repository.saveProgress(
            learner,
            topic,
            NativeLessonProgress(mcqAnswers, writtenAnswers, submitted)
        )
    }

    val score = lesson.mcq.indices.count { index ->
        mcqAnswers[index] == lesson.mcq[index].correctIndex
    }

    Surface(modifier = Modifier.fillMaxSize(), color = Color(0xFFF5FAF6)) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            OutlinedButton(onClick = onBack) { Text("Back to topic") }
            Text(lesson.title.ifBlank { topic.title }, color = LessonInk, fontSize = 27.sp, fontWeight = FontWeight.ExtraBold)
            Text("${learner.grade} · ${topic.subject} · about ${lesson.estimatedMinutes} minutes", color = LessonMuted, fontSize = 13.sp)
            Text("A recently opened lesson may be available offline for up to 24 hours. Your exercise answers are saved on this device.", color = LessonMuted, fontSize = 12.sp)

            if (lesson.objective.isNotBlank()) {
                LessonCard("Lesson objective", lesson.objective)
            }
            if (lesson.introduction.isNotBlank()) {
                LessonCard("Introduction", lesson.introduction)
            }

            Text("Learn step by step", color = LessonInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            lesson.sections.forEachIndexed { index, section ->
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    shape = RoundedCornerShape(18.dp)
                ) {
                    Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text("Part ${index + 1}", color = LessonMuted, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                        Text(section.heading, color = LessonInk, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                        Text(section.explanation, color = LessonInk, fontSize = 15.sp, lineHeight = 22.sp)
                        if (section.example.isNotBlank()) {
                            Text("Worked example", color = LessonInk, fontWeight = FontWeight.Bold)
                            Text(section.example, color = LessonInk, fontSize = 14.sp, lineHeight = 21.sp)
                        }
                        section.exampleSteps.forEachIndexed { step, text ->
                            Text("${step + 1}. $text", color = LessonInk, fontSize = 14.sp, lineHeight = 20.sp)
                        }
                        if (section.keyPoint.isNotBlank()) {
                            Text("Remember: ${section.keyPoint}", color = Color(0xFF18784E), fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                        }
                        if (section.checkQuestion.isNotBlank()) {
                            Text("Quick check: ${section.checkQuestion}", color = LessonInk, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                            if (section.checkAnswer.isNotBlank()) {
                                Text("Answer: ${section.checkAnswer}", color = LessonMuted, fontSize = 14.sp)
                            }
                        }
                    }
                }
            }

            if (lesson.definitions.isNotEmpty()) {
                Text("Important definitions", color = LessonInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                lesson.definitions.forEach { definition ->
                    LessonCard(definition.term, definition.meaning)
                }
            }
            if (lesson.mustKnow.isNotEmpty()) {
                LessonListCard("What you must know", lesson.mustKnow)
            }
            if (lesson.summary.isNotEmpty()) {
                LessonListCard("Lesson summary", lesson.summary)
            }
            if (lesson.examTip.isNotBlank()) {
                LessonCard("ECZ examination tip", lesson.examTip)
            }
            if (lesson.eczExamples.isNotEmpty()) {
                Text("Exam-style examples", color = LessonInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                lesson.eczExamples.forEachIndexed { index, example ->
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        shape = RoundedCornerShape(16.dp)
                    ) {
                        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
                            Text("Example ${index + 1}", color = LessonMuted, fontSize = 12.sp)
                            Text(example.question, color = LessonInk, fontWeight = FontWeight.SemiBold)
                            Text(example.answer, color = LessonInk, fontSize = 14.sp, lineHeight = 21.sp)
                        }
                    }
                }
            }

            Text("Exercise", color = LessonInk, fontSize = 22.sp, fontWeight = FontWeight.ExtraBold)
            Text("Try the questions yourself before checking your work.", color = LessonMuted, fontSize = 14.sp)

            lesson.mcq.forEachIndexed { index, question ->
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    shape = RoundedCornerShape(16.dp)
                ) {
                    Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text("Question ${index + 1}", color = LessonMuted, fontSize = 12.sp)
                        Text(question.question, color = LessonInk, fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
                        question.options.forEachIndexed { optionIndex, option ->
                            Row(
                                modifier = Modifier.fillMaxWidth().clickable {
                                    if (!submitted) mcqAnswers = mcqAnswers + (index to optionIndex)
                                }.padding(vertical = 3.dp),
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                RadioButton(
                                    selected = mcqAnswers[index] == optionIndex,
                                    onClick = { if (!submitted) mcqAnswers = mcqAnswers + (index to optionIndex) },
                                    enabled = !submitted
                                )
                                Text(option, color = LessonInk, modifier = Modifier.padding(top = 11.dp), fontSize = 14.sp)
                            }
                        }
                        if (submitted) {
                            val correct = mcqAnswers[index] == question.correctIndex
                            Text(if (correct) "Correct" else "Review this answer", color = if (correct) Color(0xFF18784E) else Color(0xFF9B4B22), fontWeight = FontWeight.Bold)
                            if (question.explanation.isNotBlank()) Text(question.explanation, color = LessonMuted, fontSize = 13.sp, lineHeight = 19.sp)
                        }
                    }
                }
            }

            lesson.written.forEachIndexed { index, question ->
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    shape = RoundedCornerShape(16.dp)
                ) {
                    Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(9.dp)) {
                        Text("Written question ${index + 1} · ${question.maxMarks} marks", color = LessonMuted, fontSize = 12.sp)
                        Text(question.question, color = LessonInk, fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
                        OutlinedTextField(
                            value = writtenAnswers[index].orEmpty(),
                            onValueChange = { if (!submitted) writtenAnswers = writtenAnswers + (index to it) },
                            modifier = Modifier.fillMaxWidth(),
                            enabled = !submitted,
                            minLines = 3,
                            label = { Text("Write your answer") }
                        )
                        if (submitted) {
                            if (question.markingPoints.isNotEmpty()) LessonListCard("Marking points", question.markingPoints)
                            if (question.modelAnswer.isNotBlank()) LessonCard("Model answer", question.modelAnswer)
                        }
                    }
                }
            }

            if (!submitted) {
                Button(
                    onClick = { submitted = true },
                    modifier = Modifier.fillMaxWidth(),
                    enabled = lesson.mcq.isEmpty() || mcqAnswers.isNotEmpty() || writtenAnswers.isNotEmpty()
                ) { Text("Check my answers") }
            } else {
                LessonCard(
                    "Your multiple-choice score",
                    "$score / ${lesson.mcq.size} correct. Compare your written responses with the marking points and model answers."
                )
                OutlinedButton(
                    onClick = {
                        mcqAnswers = emptyMap()
                        writtenAnswers = emptyMap()
                        submitted = false
                    },
                    modifier = Modifier.fillMaxWidth()
                ) { Text("Try the exercise again") }
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}

@Composable
private fun LessonCard(title: String, body: String) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
            Text(title, color = LessonInk, fontWeight = FontWeight.Bold, fontSize = 15.sp)
            Text(body, color = LessonInk, fontSize = 14.sp, lineHeight = 21.sp)
        }
    }
}

@Composable
private fun LessonListCard(title: String, items: List<String>) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
            Text(title, color = LessonInk, fontWeight = FontWeight.Bold, fontSize = 15.sp)
            items.forEach { item -> Text("• $item", color = LessonInk, fontSize = 14.sp, lineHeight = 20.sp) }
        }
    }
}
