package com.kasukulu.learning.feature.home

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kasukulu.learning.data.learner.LearnerAccount
import com.kasukulu.learning.feature.classroom.NativeClassroomScreen

private val Green = Color(0xFF45C98F)
private val Ink = Color(0xFF173A2D)
private val Muted = Color(0xFF587064)

private data class HomeDestination(
    val title: String,
    val subtitle: String,
    val symbol: String,
    val status: String
)

private val destinations = listOf(
    HomeDestination("My Classroom", "Lessons and AI tutors", "📚", "Classroom connection is next"),
    HomeDestination("Exams & Tests", "Practise ECZ-style questions", "✍️", "Assessment engine is next"),
    HomeDestination("My Practicals", "Practical work and logbooks", "🧪", "Practical workspace is next"),
    HomeDestination("My Progress", "Your learning record", "📈", "Progress history is being connected")
)

@Composable
fun LearnerHomeScreen(
    learner: LearnerAccount,
    onSignOut: () -> Unit
) {
    var selected by rememberSaveable { mutableStateOf("Home") }
    Surface(modifier = Modifier.fillMaxSize(), color = Color(0xFFF5FAF6)) {
        if (selected == "Home") {
            Column(
                modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Kasukulu", color = Ink, fontSize = 29.sp, fontWeight = FontWeight.ExtraBold)
                        Text("Your learning space", color = Muted, fontSize = 14.sp)
                    }
                    Box(
                        modifier = Modifier.size(44.dp).background(Green.copy(alpha = 0.2f), CircleShape),
                        contentAlignment = Alignment.Center
                    ) { Text(initials(learner.name), color = Ink, fontWeight = FontWeight.Bold) }
                }
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color(0xFFE2F7EA)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(20.dp)) {
                        Text("Welcome back,", color = Muted, fontSize = 14.sp)
                        Text(learner.name, color = Ink, fontSize = 25.sp, fontWeight = FontWeight.Bold)
                        Spacer(Modifier.height(8.dp))
                        Text("${learner.wing} · ${learner.grade}", color = Ink, fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
                        Text(learner.school, color = Muted, fontSize = 14.sp)
                    }
                }
                Text("Your learning", color = Ink, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                    MetricCard("Sessions", learner.sessionsCompleted.toString(), Modifier.weight(1f))
                    MetricCard("Answered", learner.quizAnswered.toString(), Modifier.weight(1f))
                    MetricCard("Topics", learner.topicsStudied.toString(), Modifier.weight(1f))
                }
                Text("Continue learning", color = Ink, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                destinations.forEach { destination ->
                    Card(
                        modifier = Modifier.fillMaxWidth().clickable { selected = destination.title },
                        shape = RoundedCornerShape(18.dp),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth().padding(16.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(14.dp)
                        ) {
                            Box(
                                modifier = Modifier.size(48.dp).background(Color(0xFFEAF7EF), RoundedCornerShape(14.dp)),
                                contentAlignment = Alignment.Center
                            ) { Text(destination.symbol, fontSize = 24.sp) }
                            Column(modifier = Modifier.weight(1f)) {
                                Text(destination.title, color = Ink, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                                Text(destination.subtitle, color = Muted, fontSize = 13.sp)
                            }
                            Text("›", color = Green, fontSize = 28.sp, fontWeight = FontWeight.Bold)
                        }
                    }
                }
                Button(onClick = onSignOut, modifier = Modifier.fillMaxWidth(), contentPadding = PaddingValues(14.dp)) {
                    Text("Sign out")
                }
            }
        } else if (selected == "My Classroom") {
            NativeClassroomScreen(grade = learner.grade, onBack = { selected = "Home" })
        } else {
            val destination = destinations.firstOrNull { it.title == selected }
            Column(
                modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(24.dp),
                verticalArrangement = Arrangement.Center
            ) {
                Text("Kasukulu", color = Ink, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold)
                Spacer(Modifier.height(22.dp))
                Text(destination?.symbol ?: "📘", fontSize = 44.sp)
                Spacer(Modifier.height(12.dp))
                Text(destination?.title ?: selected, color = Ink, fontSize = 26.sp, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(8.dp))
                Text(destination?.subtitle.orEmpty(), color = Muted, fontSize = 16.sp)
                Spacer(Modifier.height(20.dp))
                Text(
                    destination?.status ?: "This learning area is being prepared.",
                    color = Ink,
                    fontSize = 15.sp,
                    lineHeight = 23.sp
                )
                Spacer(Modifier.height(28.dp))
                Button(onClick = { selected = "Home" }, modifier = Modifier.fillMaxWidth()) {
                    Text("Back to home")
                }
            }
        }
    }
}

@Composable
private fun MetricCard(label: String, value: String, modifier: Modifier = Modifier) {
    Card(
        modifier = modifier,
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White)
    ) {
        Column(modifier = Modifier.padding(12.dp)) {
            Text(value, color = Ink, fontSize = 21.sp, fontWeight = FontWeight.Bold)
            Text(label, color = Muted, fontSize = 11.sp)
        }
    }
}

private fun initials(name: String): String =
    name.trim().split(Regex("\\s+")).take(2).mapNotNull { it.firstOrNull()?.uppercase() }.joinToString("").ifBlank { "K" }
