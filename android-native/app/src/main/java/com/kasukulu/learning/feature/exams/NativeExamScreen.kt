package com.kasukulu.learning.feature.exams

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
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.RadioButton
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
import com.kasukulu.learning.data.exams.NativeExamRepository
import com.kasukulu.learning.data.exams.NativeExamRun
import com.kasukulu.learning.data.exams.NativeMockPaper
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private val ExamInk = Color(0xFF173A2D)
private val ExamMuted = Color(0xFF587064)
private val ExamGreen = Color(0xFF18784E)

@Composable
fun NativeExamScreen(
    learner: LearnerAccount,
    repository: NativeExamRepository,
    onBack: () -> Unit
) {
    var selectedSubject by rememberSaveable { mutableStateOf<String?>(null) }
    var selectedVariant by rememberSaveable { mutableStateOf(0) }
    var activePaper by remember { mutableStateOf<NativeMockPaper?>(null) }
    var loading by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf<String?>(null) }
    var answers by remember { mutableStateOf<Map<Int, Int>>(emptyMap()) }
    var submitted by remember { mutableStateOf(false) }
    var endsAt by remember { mutableStateOf(0L) }
    var secondsLeft by remember { mutableStateOf(0L) }
    val scope = rememberCoroutineScope()

    fun startPaper(subject: String, variant: Int) {
        selectedSubject = subject
        selectedVariant = variant
        loading = true
        error = null
        activePaper = null
        scope.launch {
            try {
                activePaper = repository.loadMock(learner, subject, variant)
            } catch (failure: Exception) {
                error = failure.message ?: "The mock paper could not be prepared."
            } finally {
                loading = false
            }
        }
    }

    LaunchedEffect(activePaper?.subject, activePaper?.variant) {
        val paper = activePaper ?: return@LaunchedEffect
        val saved = repository.loadRun(learner, paper.subject, paper.variant)
        answers = saved.answers
        submitted = saved.submitted
        endsAt = if (saved.endsAt > 0L) saved.endsAt
        else System.currentTimeMillis() + paper.durationMinutes * 60_000L
    }

    LaunchedEffect(activePaper?.subject, activePaper?.variant, answers, submitted, endsAt) {
        val paper = activePaper ?: return@LaunchedEffect
        repository.saveRun(
            learner,
            paper.subject,
            paper.variant,
            NativeExamRun(answers, submitted, endsAt)
        )
    }

    LaunchedEffect(activePaper?.subject, activePaper?.variant, endsAt, submitted) {
        val paper = activePaper ?: return@LaunchedEffect
        if (submitted || endsAt <= 0L) return@LaunchedEffect
        while (!submitted) {
            val remaining = endsAt - System.currentTimeMillis()
            if (remaining <= 0L) {
                secondsLeft = 0L
                submitted = true
                break
            }
            secondsLeft = remaining / 1000L
            delay(1000L)
        }
    }

    val paper = activePaper
    val score = paper?.questions?.indices?.count { index ->
        answers[index] == paper.questions[index].correctIndex
    } ?: 0
    val accuracy = if (paper != null && paper.questions.isNotEmpty()) score * 100 / paper.questions.size else 0
    val subjects = NativeExamSubjects.subjectsFor(learner.grade)

    Surface(modifier = Modifier.fillMaxSize(), color = Color(0xFFF5FAF6)) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(13.dp)
        ) {
            when {
                paper != null -> {
                    OutlinedButton(onClick = { activePaper = null; error = null }) { Text("Back to paper selection") }
                    Text("${paper.subject} · Paper ${paper.variant + 1}", color = ExamInk, fontSize = 25.sp, fontWeight = FontWeight.ExtraBold)
                    Text(
                        if (submitted) "Paper submitted" else "Time remaining: ${(secondsLeft / 60).toString().padStart(2, '0')}:${(secondsLeft % 60).toString().padStart(2, '0')}",
                        color = if (submitted) ExamGreen else ExamMuted,
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp
                    )
                    Text("${paper.questions.size} questions · choose one answer for each question", color = ExamMuted, fontSize = 13.sp)
                    paper.questions.forEachIndexed { index, question ->
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(16.dp)
                        ) {
                            Column(Modifier.padding(15.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
                                Text("Question ${index + 1}", color = ExamMuted, fontSize = 12.sp)
                                Text(question.question, color = ExamInk, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, lineHeight = 22.sp)
                                question.options.forEachIndexed { optionIndex, option ->
                                    Row(
                                        modifier = Modifier.fillMaxWidth().clickable {
                                            if (!submitted) answers = answers + (index to optionIndex)
                                        }.padding(vertical = 2.dp),
                                        horizontalArrangement = Arrangement.spacedBy(7.dp)
                                    ) {
                                        RadioButton(
                                            selected = answers[index] == optionIndex,
                                            onClick = { if (!submitted) answers = answers + (index to optionIndex) },
                                            enabled = !submitted
                                        )
                                        Text(option, color = ExamInk, modifier = Modifier.padding(top = 11.dp), fontSize = 14.sp)
                                    }
                                }
                                if (submitted) {
                                    val correct = answers[index] == question.correctIndex
                                    Text(
                                        if (correct) "Correct" else "Correct answer: ${question.options[question.correctIndex]}",
                                        color = if (correct) ExamGreen else Color(0xFF9B4B22),
                                        fontWeight = FontWeight.Bold,
                                        fontSize = 13.sp
                                    )
                                    if (question.explanation.isNotBlank()) {
                                        Text(question.explanation, color = ExamMuted, fontSize = 13.sp, lineHeight = 19.sp)
                                    }
                                    if (question.topic.isNotBlank()) Text("Topic: ${question.topic}", color = ExamMuted, fontSize = 11.sp)
                                }
                            }
                        }
                    }
                    if (!submitted) {
                        Button(onClick = { submitted = true }, modifier = Modifier.fillMaxWidth()) {
                            Text("Submit mock paper")
                        }
                    } else {
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                            shape = RoundedCornerShape(18.dp)
                        ) {
                            Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                                Text("Your result", color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                                Text("$score / ${paper.questions.size} · $accuracy%", color = ExamGreen, fontWeight = FontWeight.ExtraBold, fontSize = 27.sp)
                                Text("Read the explanations under each question to revise the areas you missed.", color = ExamInk, fontSize = 13.sp, lineHeight = 19.sp)
                            }
                        }
                        Button(onClick = { activePaper = null; selectedSubject = null }, modifier = Modifier.fillMaxWidth()) {
                            Text("Finish paper")
                        }
                    }
                }

                loading -> {
                    OutlinedButton(onClick = onBack) { Text("Back home") }
                    Spacer(Modifier.height(70.dp))
                    CircularProgressIndicator(color = ExamGreen)
                    Text("Preparing your ECZ-style mock paper...", color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                    Text("Kasukulu is checking your topic access and preparing questions.", color = ExamMuted, fontSize = 13.sp)
                }

                selectedSubject != null -> {
                    OutlinedButton(onClick = { selectedSubject = null; error = null }) { Text("Back to subjects") }
                    Text(selectedSubject!!, color = ExamInk, fontSize = 25.sp, fontWeight = FontWeight.ExtraBold)
                    Text("Choose a mock paper", color = ExamMuted, fontSize = 14.sp)
                    (0..2).forEach { variant ->
                        Card(
                            modifier = Modifier.fillMaxWidth().clickable { startPaper(selectedSubject!!, variant) },
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(16.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth().padding(17.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                    Text("Mock paper ${variant + 1}", color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                    Text("Timed · original questions · answer explanations", color = ExamMuted, fontSize = 12.sp)
                                }
                                Text("›", color = ExamGreen, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                    if (!error.isNullOrBlank()) {
                        Card(colors = CardDefaults.cardColors(containerColor = Color(0xFFFFF1E8)), shape = RoundedCornerShape(14.dp)) {
                            Text(error.orEmpty(), color = Color(0xFF8A431F), modifier = Modifier.padding(14.dp), fontSize = 13.sp)
                        }
                    }
                }

                subjects.isNotEmpty() -> {
                    OutlinedButton(onClick = onBack) { Text("Back home") }
                    Text("Exams & Tests", color = ExamInk, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold)
                    Text("${learner.grade} · ECZ-style mock examinations", color = ExamMuted, fontSize = 13.sp)
                    Text("Choose a subject to prepare a timed mock paper. Access is checked by Kasukulu's existing monthly topic rules.", color = ExamMuted, fontSize = 13.sp, lineHeight = 20.sp)
                    subjects.forEach { subject ->
                        Card(
                            modifier = Modifier.fillMaxWidth().clickable { selectedSubject = subject; error = null },
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(15.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth().padding(16.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(subject, color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 15.sp, modifier = Modifier.weight(1f))
                                Text("›", color = ExamGreen, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }

                else -> {
                    OutlinedButton(onClick = onBack) { Text("Back home") }
                    Text("Exams & Tests", color = ExamInk, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold)
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                        shape = RoundedCornerShape(18.dp)
                    ) {
                        Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Text("Exam papers are being aligned", color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                            Text(
                                when (learner.grade) {
                                    "A-Level" -> "The current exam endpoint still uses older Cambridge subject codes. Native A-Level papers will be enabled after the new Zambian pathway and subject assessment mapping is confirmed."
                                    "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6" -> "Primary CBC exam papers are being aligned to the 2026 EPSC assessment schemes and current grade-specific syllabus topics."
                                    else -> "The exam subject list for this grade is not yet connected to the current ECZ mock-paper service."
                                },
                                color = ExamInk,
                                fontSize = 14.sp,
                                lineHeight = 21.sp
                            )
                        }
                    }
                }
            }
        }
    }
}
