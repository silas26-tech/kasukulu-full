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
import com.kasukulu.learning.feature.gce.NativeGceSubjects
import com.kasukulu.learning.data.exams.NativeExamRepository
import com.kasukulu.learning.data.exams.NativeExamRun
import com.kasukulu.learning.data.exams.NativeMockPaper
import com.kasukulu.learning.data.exams.NativeWrittenPracticeSet
import com.kasukulu.learning.data.exams.NativeWrittenRun
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private data class ExamSubjectChoice(val displayName: String, val serviceSubject: String)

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
    var selectedSubjectLabel by rememberSaveable { mutableStateOf<String?>(null) }
    var selectedVariant by rememberSaveable { mutableStateOf(0) }
    var activePaper by remember { mutableStateOf<NativeMockPaper?>(null) }
    var activeWrittenSet by remember { mutableStateOf<NativeWrittenPracticeSet?>(null) }
    var writtenAnswers by remember { mutableStateOf<Map<Int, String>>(emptyMap()) }
    var writtenSubmitted by remember { mutableStateOf(false) }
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
        activeWrittenSet = null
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

    fun startWritten(subject: String, variant: Int) {
        selectedSubject = subject
        selectedVariant = variant
        loading = true
        error = null
        activePaper = null
        activeWrittenSet = null
        scope.launch {
            try {
                activeWrittenSet = repository.loadWrittenPractice(learner, subject, variant)
            } catch (failure: Exception) {
                error = failure.message ?: "Written practice could not be prepared."
            } finally {
                loading = false
            }
        }
    }

    LaunchedEffect(activeWrittenSet?.subject, activeWrittenSet?.variant) {
        val set = activeWrittenSet ?: return@LaunchedEffect
        val saved = repository.loadWrittenRun(learner, set.subject, set.variant)
        writtenAnswers = saved.answers
        writtenSubmitted = saved.submitted
    }

    LaunchedEffect(activeWrittenSet?.subject, activeWrittenSet?.variant, writtenAnswers, writtenSubmitted) {
        val set = activeWrittenSet ?: return@LaunchedEffect
        repository.saveWrittenRun(learner, set.subject, set.variant, NativeWrittenRun(writtenAnswers, writtenSubmitted))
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
    val writtenSet = activeWrittenSet
    val score = paper?.questions?.indices?.count { index ->
        answers[index] == paper.questions[index].correctIndex
    } ?: 0
    val accuracy = if (paper != null && paper.questions.isNotEmpty()) score * 100 / paper.questions.size else 0
    val supportedSubjects = if (learner.grade == "Grade 9" && learner.wing != "GCE") emptyList() else NativeExamSubjects.subjectsFor(learner.grade)
    val choices = if (learner.wing == "GCE") {
        NativeGceSubjects.selected(learner.gceSubjects).mapNotNull { gce ->
            gce.examSubject?.takeIf { it in supportedSubjects }?.let { ExamSubjectChoice(gce.name, it) }
        }.distinctBy { it.serviceSubject }
    } else {
        supportedSubjects.map { ExamSubjectChoice(it, it) }
    }
    val unsupportedGceSubjects = if (learner.wing == "GCE") {
        NativeGceSubjects.selected(learner.gceSubjects).filter { it.examSubject == null || it.examSubject !in supportedSubjects }
    } else emptyList()

    Surface(modifier = Modifier.fillMaxSize(), color = Color(0xFFF5FAF6)) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(13.dp)
        ) {
            when {
                writtenSet != null -> {
                    OutlinedButton(onClick = { activeWrittenSet = null }) { Text("Back to subject") }
                    Text("${selectedSubjectLabel ?: writtenSet.subject} · Written practice ${writtenSet.variant + 1}", color = ExamInk, fontSize = 24.sp, fontWeight = FontWeight.ExtraBold)
                    Text("Write your answers first. Then compare them with the marking guide and model answer.", color = ExamMuted, fontSize = 13.sp, lineHeight = 19.sp)
                    writtenSet.questions.forEachIndexed { index, question ->
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(16.dp)
                        ) {
                            Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                Text("Question ${index + 1} · ${question.marks} marks", color = ExamMuted, fontSize = 12.sp)
                                Text(question.question, color = ExamInk, fontWeight = FontWeight.SemiBold, fontSize = 15.sp, lineHeight = 22.sp)
                                Text("Command word: ${question.commandWord} · Topic: ${question.topic}", color = ExamMuted, fontSize = 12.sp)
                                OutlinedTextField(
                                    value = writtenAnswers[index].orEmpty(),
                                    onValueChange = { if (!writtenSubmitted) writtenAnswers = writtenAnswers + (index to it) },
                                    modifier = Modifier.fillMaxWidth(),
                                    enabled = !writtenSubmitted,
                                    minLines = 4,
                                    label = { Text("Your written answer") }
                                )
                                if (writtenSubmitted) {
                                    Text("Marking guide", color = ExamInk, fontWeight = FontWeight.Bold)
                                    question.markingPoints.forEach { point -> Text("• $point", color = ExamInk, fontSize = 13.sp, lineHeight = 19.sp) }
                                    if (question.modelAnswer.isNotBlank()) {
                                        Text("Model answer", color = ExamInk, fontWeight = FontWeight.Bold)
                                        Text(question.modelAnswer, color = ExamInk, fontSize = 14.sp, lineHeight = 21.sp)
                                    }
                                }
                            }
                        }
                    }
                    if (!writtenSubmitted) {
                        Button(onClick = { writtenSubmitted = true }, modifier = Modifier.fillMaxWidth()) { Text("Show marking guide") }
                    } else {
                        Card(colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)), shape = RoundedCornerShape(16.dp)) {
                            Text(
                                "Self-check your response against the marking points. Written answers are saved on this device; they are not automatically graded.",
                                color = ExamInk,
                                modifier = Modifier.padding(16.dp),
                                fontSize = 13.sp,
                                lineHeight = 19.sp
                            )
                        }
                        OutlinedButton(
                            onClick = { writtenAnswers = emptyMap(); writtenSubmitted = false },
                            modifier = Modifier.fillMaxWidth()
                        ) { Text("Try these questions again") }
                    }
                }

                paper != null -> {
                    OutlinedButton(onClick = { activePaper = null; error = null }) { Text("Back to paper selection") }
                    Text("${selectedSubjectLabel ?: paper.subject} · Paper ${paper.variant + 1}", color = ExamInk, fontSize = 25.sp, fontWeight = FontWeight.ExtraBold)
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
                    Text(selectedSubjectLabel ?: selectedSubject!!, color = ExamInk, fontSize = 25.sp, fontWeight = FontWeight.ExtraBold)
                    Text("Choose a mock paper", color = ExamMuted, fontSize = 14.sp)
                    Text("Multiple-choice mock papers", color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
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
                    Spacer(Modifier.height(8.dp))
                    Text("Written-answer practice", color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                    (0..2).forEach { variant ->
                        Card(
                            modifier = Modifier.fillMaxWidth().clickable { startWritten(selectedSubject!!, variant) },
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(16.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth().padding(17.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                    Text("Written set ${variant + 1}", color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                    Text("5 questions · marking points · model answers", color = ExamMuted, fontSize = 12.sp)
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

                choices.isNotEmpty() -> {
                    OutlinedButton(onClick = onBack) { Text("Back home") }
                    Text("Exams & Tests", color = ExamInk, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold)
                    Text(if (learner.grade == "Grade 9") "${learner.wing} · Form 2 · internal assessment practice" else "${learner.wing} · ${learner.grade} · ECZ-style mock examinations", color = ExamMuted, fontSize = 13.sp)
                    Text("Choose a subject to prepare a timed mock paper. Access is checked by Kasukulu's existing monthly topic rules.", color = ExamMuted, fontSize = 13.sp, lineHeight = 20.sp)
                    choices.forEach { choice ->
                        Card(
                            modifier = Modifier.fillMaxWidth().clickable {
                                selectedSubject = choice.serviceSubject
                                selectedSubjectLabel = choice.displayName
                                error = null
                            },
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(15.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth().padding(16.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(choice.displayName, color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 15.sp, modifier = Modifier.weight(1f))
                                Text("›", color = ExamGreen, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                    if (unsupportedGceSubjects.isNotEmpty()) {
                        Spacer(Modifier.height(8.dp))
                        Text("GCE subjects awaiting exam-service mapping", color = ExamInk, fontWeight = FontWeight.Bold, fontSize = 15.sp)
                        unsupportedGceSubjects.forEach { gce ->
                            Text("• ${gce.name} — subject-specific mock mapping pending", color = ExamMuted, fontSize = 12.sp)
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
                                when {
                                    learner.grade == "Grade 9" -> "The ECZ Junior Secondary School Leaving Examination was discontinued from 2026. We will connect Form 2 internal assessment practice to the current CBC subject catalogue; this screen will not present the discontinued Grade 9 public examination."
                                    learner.wing == "GCE" -> "Your selected GCE subjects are loaded from your synced candidate profile, but none currently match the existing Grade 12 mock-paper service. The GCE paper mapping is being completed without substituting unrelated subjects."
                                    learner.grade == "A-Level" -> "The CDC Digital Library has published 26 new Zambian A-Level subject syllabi. Native topic and assessment mappings are still being built against those syllabi, and the approved four-subject combination matrix is pending. Legacy Cambridge mock papers will not be shown."
                                    learner.grade in setOf("Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6") -> "Primary CBC exam papers are being aligned to the 2026 EPSC assessment schemes and current grade-specific syllabus topics."
                                    else -> "The exam subject list for this grade is not yet connected to the current ECZ mock-paper service."
                                },
                                color = ExamInk,
                                fontSize = 14.sp,
                                lineHeight = 21.sp
                            )
                            if (learner.wing == "GCE") {
                                unsupportedGceSubjects.forEach { gce ->
                                    Text("• ${gce.name} — subject-specific mock mapping pending", color = ExamMuted, fontSize = 12.sp)
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
