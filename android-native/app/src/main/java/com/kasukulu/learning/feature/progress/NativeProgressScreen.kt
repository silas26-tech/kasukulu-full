package com.kasukulu.learning.feature.progress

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
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kasukulu.learning.data.learner.LearnerAccount
import com.kasukulu.learning.data.lesson.NativeLessonRepository
import com.kasukulu.learning.data.exams.NativeExamRepository
import com.kasukulu.learning.data.practicals.NativePracticalRepository

private val ProgressInk = Color(0xFF173A2D)
private val ProgressMuted = Color(0xFF587064)
private val ProgressGreen = Color(0xFF18784E)

@Composable
fun NativeProgressScreen(
    learner: LearnerAccount,
    lessonRepository: NativeLessonRepository,
    examRepository: NativeExamRepository,
    practicalRepository: NativePracticalRepository,
    onBack: () -> Unit
) {
    val local = lessonRepository.localStudySummary(learner.uid)
    val exams = examRepository.localSummary(learner.uid)
    val practicals = practicalRepository.localSummary(learner.uid)
    val accuracy = if (learner.quizAnswered > 0) {
        (learner.quizCorrect * 100) / learner.quizAnswered
    } else 0

    Surface(modifier = Modifier.fillMaxSize(), color = Color(0xFFF5FAF6)) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            OutlinedButton(onClick = onBack) { Text("Back home") }
            Text("My Progress", color = ProgressInk, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold)
            Text("${learner.wing} · ${learner.grade} · ${learner.school}", color = ProgressMuted, fontSize = 13.sp)
            Text("Learning records already synced from your Kasukulu account", color = ProgressMuted, fontSize = 12.sp)

            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                ProgressMetric("Topics studied", learner.topicsStudied.toString(), Modifier.weight(1f))
                ProgressMetric("Study sessions", learner.sessionsCompleted.toString(), Modifier.weight(1f))
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                ProgressMetric("Questions answered", learner.quizAnswered.toString(), Modifier.weight(1f))
                ProgressMetric("Correct answers", learner.quizCorrect.toString(), Modifier.weight(1f))
            }
            ProgressCard(
                "Quiz accuracy",
                if (learner.quizAnswered > 0) "$accuracy%" else "Not enough answers yet",
                "Based on ${learner.quizCorrect} correct answers out of ${learner.quizAnswered} recorded questions."
            )

            Text("On this device", color = ProgressInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                ProgressMetric("Cached lessons", local.cachedLessons.toString(), Modifier.weight(1f))
                ProgressMetric("Saved exercises", local.savedExercises.toString(), Modifier.weight(1f))
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                ProgressMetric("MCQ answers", local.mcqAnswers.toString(), Modifier.weight(1f))
                ProgressMetric("Written answers", local.writtenAnswers.toString(), Modifier.weight(1f))
            }
            Text("Exam practice on this device", color = ProgressInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                ProgressMetric("Papers started", exams.papersStarted.toString(), Modifier.weight(1f))
                ProgressMetric("Papers submitted", exams.papersSubmitted.toString(), Modifier.weight(1f))
            }
            ProgressMetric("Exam answers saved", exams.answersSaved.toString(), Modifier.fillMaxWidth())
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                ProgressMetric("Written sets", exams.writtenSetsStarted.toString(), Modifier.weight(1f))
                ProgressMetric("Written sets reviewed", exams.writtenSetsSubmitted.toString(), Modifier.weight(1f))
            }
            ProgressMetric("Written responses saved", exams.writtenAnswersSaved.toString(), Modifier.fillMaxWidth())
            Text("Practical logbook", color = ProgressInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                ProgressMetric("Subjects with entries", practicals.subjectsWithEntries.toString(), Modifier.weight(1f))
                ProgressMetric("Logbook entries", practicals.totalEntries.toString(), Modifier.weight(1f))
            }
            if (practicals.pendingSyncSubjects > 0) {
                ProgressCard(
                    "Logbook sync pending",
                    practicals.pendingSyncSubjects.toString(),
                    "Some practical logbook entries are saved on this device and will retry syncing when the connection is available."
                )
            }
            ProgressCard(
                "Your saved work",
                "Kept on this device",
                "Lesson content, exercise answers and mock-paper runs are stored locally. Native exercise and exam results have not yet been added to the Firebase progress summary, so these device counts are shown separately."
            )
            Spacer(Modifier.height(20.dp))
        }
    }
}

@Composable
private fun ProgressMetric(label: String, value: String, modifier: Modifier = Modifier) {
    Card(
        modifier = modifier,
        colors = CardDefaults.cardColors(containerColor = Color.White),
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(value, color = ProgressGreen, fontSize = 25.sp, fontWeight = FontWeight.ExtraBold)
            Text(label, color = ProgressMuted, fontSize = 12.sp, lineHeight = 16.sp)
        }
    }
}

@Composable
private fun ProgressCard(title: String, value: String, description: String) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text(title, color = ProgressInk, fontWeight = FontWeight.Bold, fontSize = 15.sp)
            Text(value, color = ProgressGreen, fontWeight = FontWeight.ExtraBold, fontSize = 21.sp)
            Text(description, color = ProgressInk, fontSize = 13.sp, lineHeight = 20.sp)
        }
    }
}
