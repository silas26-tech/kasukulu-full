package com.kasukulu.learning.feature.home

import android.speech.tts.TextToSpeech
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import com.kasukulu.learning.R
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.util.Locale

private val KidsInk = Color(0xFF49351F)
private val KidsGreen = Color(0xFF286B42)
private val KidsGold = Color(0xFFFFCE59)
private val KidsWords = listOf(
    "Apple" to "🍎", "Ball" to "⚽", "Cat" to "🐱", "Drum" to "🥁",
    "Elephant" to "🐘", "Fish" to "🐟", "Goat" to "🐐", "House" to "🏠",
    "Ice" to "🧊", "Juice" to "🧃", "Kite" to "🪁", "Lion" to "🦁",
    "Mango" to "🥭", "Nest" to "🪺", "Orange" to "🍊", "Pencil" to "✏️",
    "Queen" to "👑", "Rabbit" to "🐇", "Sun" to "☀️", "Tree" to "🌳",
    "Umbrella" to "☂️", "Van" to "🚐", "Water" to "💧", "Xylophone" to "🎼",
    "Yo-yo" to "🪀", "Zebra" to "🦓"
)
private data class KidsFriend(val name: String, val role: String, val emoji: String, val greeting: String, val lesson: String)
private val kidsFriends = listOf(
    KidsFriend("Tandi", "The Curious One", "👧🏾", "Hello, friends! What new thing shall we discover today?", "Tandi leads discovery, everyday knowledge, kindness and asking good questions."),
    KidsFriend("Kunda", "The Explorer", "👦🏾", "Come on, friends! Let's explore and try something new!", "Kunda leads adventures, safe activities, helping others and learning by doing."),
    KidsFriend("Tembo", "The Gentle Teacher", "🐘", "Hello, little learners! Let's count and think together.", "Tembo helps with numbers, shapes, patterns and simple problem-solving."),
    KidsFriend("Piko", "The Little Singer", "🐦", "Tweet-tweet! Are you ready to sing and tell a story?", "Piko leads alphabet sounds, words, songs, rhymes and storytelling.")
)
private data class KidsSong(val title: String, val emoji: String, val lines: List<String>)
private val kidsSongs = listOf(
    KidsSong("Let's Count Together", "🔢", listOf("One, two, three, clap with me!", "Four, five, six, happy as can be!", "Seven, eight, nine, now shout TEN!", "Big smiles! Let's count again!")),
    KidsSong("Wash, Wash, Wash Your Hands", "🫧", listOf("Wash, wash, wash your hands,", "Make them nice and clean.", "Front and back and in between,", "Sparkly hands for everyone!")),
    KidsSong("Colours All Around", "🌈", listOf("Red like a flower, yellow like the sun,", "Blue like the sky, learning is fun!", "Green like the grass where butterflies play,", "Colours are all around us every day!")),
    KidsSong("Seven Days of the Week", "📅", listOf("Monday, Tuesday, Wednesday too,", "Thursday, Friday, we sing with you!", "Saturday, Sunday, time to play,", "Seven happy days make a week!")),
    KidsSong("Stop, Look and Listen", "🚦", listOf("Stop at the roadside, hold a grown-up's hand,", "Look both ways carefully, just as we planned.", "Listen for the traffic, wait until it's clear,", "Cross with care together, grown-up always near!")),
    KidsSong("Brush, Brush, Bright Smile", "🪥", listOf("Brush in the morning, brush at night,", "Keep every little tooth so bright.", "Top and bottom, front and back,", "Show your happy, healthy smile!")),
    KidsSong("Kind Words, Kind Hearts", "💛", listOf("Please and thank you, words we say,", "Kindness makes a brighter day.", "Share a smile and help a friend,", "Kindness is a gift we send!")),
    KidsSong("Beautiful Zambia", "🇿🇲", listOf("Zambia, our home, so lovely and bright,", "Rivers and forests, sunshine and light.", "We learn and help, together we grow,", "One Zambia, one nation, wherever we go!"))
)
private data class KidsStory(val title: String, val emoji: String, val pages: List<String>, val question: String, val answer: String)
private val kidsStories = listOf(
    KidsStory("Chipo Shares Her Mango", "🥭", listOf(
        "Chipo had one ripe mango in her school bag. At break time, her friend Bwalya looked hungry.",
        "Chipo washed the mango, cut it into two pieces with help from her teacher, and shared one piece with Bwalya.",
        "Bwalya smiled and said thank you. They enjoyed their snack and played together. Chipo learnt that sharing is kind."
    ), "What did Chipo do when her friend was hungry?", "She shared her mango."),
    KidsStory("The Little Water Saver", "💧", listOf(
        "Kunda was brushing his teeth. He left the tap running while he brushed.",
        "His sister reminded him to close the tap while brushing. Water is precious!",
        "Kunda closed the tap. He learnt that small actions can save clean water."
    ), "What should Kunda do while brushing?", "Close the tap.")
)

@Composable
fun NativeKidsWorldScreen(
    learnerName: String,
    grade: String,
    onBack: () -> Unit,
    onOpenClassroom: () -> Unit
) {
    val context = LocalContext.current
    var ttsReady by remember { mutableStateOf(false) }
    val tts = remember {
        TextToSpeech(context) { status ->
            ttsReady = status == TextToSpeech.SUCCESS
        }.apply {
            language = Locale.UK
            setSpeechRate(0.88f)
            setPitch(1.20f)
        }
    }
    DisposableEffect(tts) {
        onDispose { tts.stop(); tts.shutdown() }
    }
    var tab by remember { mutableStateOf("Play") }
    var storyIndex by remember { mutableStateOf(0) }
    var storyPage by remember { mutableStateOf(0) }
    var selectedSong by remember { mutableStateOf(0) }
    var answerShown by remember { mutableStateOf(false) }
    fun speak(value: String) {
        if (ttsReady) tts.speak(value, TextToSpeech.QUEUE_FLUSH, null, "kasukulu-kids")
    }

    Surface(modifier = Modifier.fillMaxSize(), color = Color(0xFFFFF9EC)) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(13.dp)
        ) {
            OutlinedButton(onClick = onBack) { Text("← Home") }
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(26.dp),
                colors = CardDefaults.cardColors(containerColor = KidsGold)
            ) {
                Column(Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Image(
                        painter = painterResource(id = R.drawable.kunda_and_friends),
                        contentDescription = "Kunda and Friends: two children, a lion and an elephant",
                        modifier = Modifier.fillMaxWidth().height(190.dp),
                        contentScale = ContentScale.Fit
                    )
                    Text("KASUKULU KIDS WORLD ⭐", color = KidsGreen, fontSize = 12.sp, fontWeight = FontWeight.ExtraBold)
                    Text("Hello, ${learnerName.substringBefore(" ").ifBlank { "little star" }}!", color = KidsInk, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold)
                    Text("Let's sing, play, discover and learn together!", color = KidsInk, fontSize = 15.sp)
                    Text(grade, color = KidsGreen, fontWeight = FontWeight.Bold)
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.fillMaxWidth()) {
                listOf("Play", "Friends", "ABC", "Music", "Stories", "Zambia", "Discover").forEach { item ->
                    val short = if (item == "Stories") "Story" else item
                    OutlinedButton(
                        onClick = { tab = item },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(12.dp)
                    ) { Text(short, fontSize = 10.sp, fontWeight = if (tab == item) FontWeight.ExtraBold else FontWeight.Normal) }
                }
            }

            when (tab) {
                "Friends" -> {
                    Text("Meet your learning friends! 🌟", color = KidsInk, fontSize = 23.sp, fontWeight = FontWeight.ExtraBold)
                    Text("Four friendly companions will learn, sing and explore with you throughout Kids World.", color = KidsInk, fontSize = 14.sp)
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        shape = RoundedCornerShape(20.dp)
                    ) {
                        Column(Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                            Image(
                                painter = painterResource(id = R.drawable.kunda_and_friends),
                                contentDescription = "Kunda and Friends character group artwork",
                                modifier = Modifier.fillMaxWidth().height(220.dp),
                                contentScale = ContentScale.Fit
                            )
                            Text("Kunda and Friends", color = KidsGreen, fontSize = 21.sp, fontWeight = FontWeight.ExtraBold)
                            Text(
                                "Meet the friendly characters who make learning joyful. They will join you for stories, songs, discovery and school-readiness activities.",
                                color = KidsInk, fontSize = 14.sp, lineHeight = 20.sp
                            )
                        }
                    }
                    listOf(
                        "Curious learning" to "Ask questions, discover everyday things and practise kindness.",
                        "Exploring together" to "Try safe activities, help others and learn by doing.",
                        "Numbers and thinking" to "Explore counting, shapes, patterns and simple problems.",
                        "Words, music and stories" to "Enjoy alphabet sounds, songs, rhymes and storytelling."
                    ).forEach { (heading, detail) ->
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(16.dp)
                        ) {
                            Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                                Text(heading, color = KidsGreen, fontWeight = FontWeight.ExtraBold, fontSize = 16.sp)
                                Text(detail, color = KidsInk, fontSize = 13.sp, lineHeight = 19.sp)
                            }
                        }
                    }
                    Card(colors = CardDefaults.cardColors(containerColor = Color(0xFFE7F8F0)), shape = RoundedCornerShape(18.dp)) {
                        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Text("Our Kids World promise 💚", color = KidsInk, fontWeight = FontWeight.Bold)
                            Text("We learn kindly, keep trying, stay safe and help one another.", color = KidsInk, fontSize = 14.sp)
                            Button(onClick = { speak("We learn kindly, keep trying, stay safe and help one another. Welcome to Kasukulu Kids World!") }, modifier = Modifier.fillMaxWidth()) {
                                Text("🔊 Hear our promise")
                            }
                        }
                    }
                }
                "ABC" -> {
                    Text("The Alphabet A to Z 🔤", color = KidsInk, fontSize = 23.sp, fontWeight = FontWeight.ExtraBold)
                    Text("Tap a letter to hear its sound and a word.", color = KidsInk, fontSize = 13.sp)
                    LazyVerticalGrid(
                        columns = GridCells.Fixed(4),
                        modifier = Modifier.fillMaxWidth().height(430.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        items(('A'..'Z').toList()) { letter ->
                            val index = letter - 'A'
                            Card(
                                modifier = Modifier.fillMaxWidth().clickable { speak("$letter. ${KidsWords[index].first}") },
                                colors = CardDefaults.cardColors(containerColor = Color.White),
                                shape = RoundedCornerShape(16.dp)
                            ) {
                                Column(Modifier.fillMaxWidth().padding(vertical = 10.dp), horizontalAlignment = androidx.compose.ui.Alignment.CenterHorizontally) {
                                    Text(letter.toString(), color = KidsGreen, fontSize = 27.sp, fontWeight = FontWeight.ExtraBold)
                                    Text(KidsWords[index].second, fontSize = 23.sp)
                                    Text(KidsWords[index].first, color = KidsInk, fontSize = 10.sp, fontWeight = FontWeight.Bold)
                                }
                            }
                        }
                    }
                    Button(onClick = { speak("A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z. Now I know my ABCs!") }, modifier = Modifier.fillMaxWidth()) {
                        Text("🔊 Sing ABC to Z")
                    }
                }
                "Music" -> {
                    Text("Little Learners Music 🎵", color = KidsInk, fontSize = 23.sp, fontWeight = FontWeight.ExtraBold)
                    kidsSongs.forEachIndexed { index, song ->
                        Card(
                            modifier = Modifier.fillMaxWidth().clickable { selectedSong = index },
                            colors = CardDefaults.cardColors(containerColor = if (selectedSong == index) Color(0xFFFFE8B0) else Color.White),
                            shape = RoundedCornerShape(16.dp)
                        ) {
                            Row(Modifier.padding(14.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                                Text(song.emoji, fontSize = 28.sp)
                                Column(Modifier.weight(1f)) {
                                    Text(song.title, color = KidsInk, fontWeight = FontWeight.Bold)
                                    Text("Original Kasukulu children's song", color = KidsGreen, fontSize = 11.sp)
                                }
                            }
                        }
                    }
                    val song = kidsSongs[selectedSong]
                    Card(colors = CardDefaults.cardColors(containerColor = Color(0xFFE7F8F0)), shape = RoundedCornerShape(18.dp)) {
                        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Text(song.title, color = KidsInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                            song.lines.forEach { Text(it, color = KidsInk, fontSize = 15.sp, fontWeight = FontWeight.SemiBold) }
                            Button(onClick = { speak(song.lines.joinToString(" ")) }, modifier = Modifier.fillMaxWidth()) { Text("🔊 Listen and sing along") }
                        }
                    }
                }
                "Story" , "Stories" -> {
                    val story = kidsStories[storyIndex]
                    Text("Little Story Corner 📖", color = KidsInk, fontSize = 23.sp, fontWeight = FontWeight.ExtraBold)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        kidsStories.forEachIndexed { index, item ->
                            OutlinedButton(onClick = { storyIndex = index; storyPage = 0; answerShown = false }) { Text(item.emoji + " Story ${index + 1}", fontSize = 11.sp) }
                        }
                    }
                    Card(colors = CardDefaults.cardColors(containerColor = Color.White), shape = RoundedCornerShape(20.dp)) {
                        Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                            Text(story.emoji, fontSize = 38.sp)
                            Text(story.title, color = KidsInk, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                            Text(story.pages[storyPage], color = KidsInk, fontSize = 16.sp, lineHeight = 24.sp)
                            Button(onClick = { speak(story.pages[storyPage]) }, modifier = Modifier.fillMaxWidth()) { Text("🔊 Read this part aloud") }
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                OutlinedButton(onClick = { storyPage = (storyPage - 1).coerceAtLeast(0); answerShown = false }, enabled = storyPage > 0) { Text("Previous") }
                                Button(onClick = { if (storyPage < story.pages.lastIndex) storyPage++ else answerShown = true }) {
                                    Text(if (storyPage < story.pages.lastIndex) "Next part" else "My question")
                                }
                            }
                            if (answerShown) {
                                Text(story.question, color = KidsInk, fontWeight = FontWeight.Bold)
                                Button(onClick = { speak(story.answer) }, modifier = Modifier.fillMaxWidth()) { Text("🔊 Hear the answer") }
                                Text("Answer: ${story.answer}", color = KidsGreen, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
                "Zambia" -> {
                    Text("Our Zambia 🇿🇲", color = KidsInk, fontSize = 23.sp, fontWeight = FontWeight.ExtraBold)
                    KidsInfoCard("🦅", "National bird", "African fish eagle")
                    KidsInfoCard("🌳", "National tree", "Zambezi teak")
                    KidsInfoCard("💧", "Famous waterfall", "Victoria Falls")
                    KidsInfoCard("🤝", "National motto", "One Zambia, One Nation")
                    KidsInfoCard("🎶", "Our national anthem", "Learn to stand respectfully and sing with pride. Ask your teacher or grown-up to play the official anthem.")
                }
                "Discover" -> {
                    Text("Little things that help us grow 🌱", color = KidsInk, fontSize = 23.sp, fontWeight = FontWeight.ExtraBold)
                    listOf(
                        "🚦 Road safety" to "Stop at the roadside. Hold a trusted grown-up's hand. Look both ways and listen before crossing.",
                        "🫧 Keeping clean" to "Wash your hands with soap before eating and after using the toilet. Brush your teeth morning and night.",
                        "💛 Good manners" to "Say please and thank you. Listen, share, take turns and ask a trusted adult for help.",
                        "🌳 Care for nature" to "Save water, care for plants and put rubbish in a bin.",
                        "🧍 My body and safety" to "Your body belongs to you. No one should ask you to keep unsafe touching a secret. Tell a trusted grown-up if something makes you uncomfortable.",
                        "🔢 Numbers and shapes" to "Count toys, fruits and steps. Look for circles, squares, triangles and rectangles around your home and school.",
                        "🤝 Helping at home" to "Put away your toys, greet people politely and help with safe little jobs. Ask a grown-up before touching hot or sharp things."
                    ).forEach { (title, body) -> KidsInfoCard(title.substringBefore(" "), title.substringAfter(" "), body) }
                }
                else -> {
                    Text("What would you like to do today?", color = KidsInk, fontSize = 22.sp, fontWeight = FontWeight.ExtraBold)
                    listOf("👧🏾" to "Friends", "🔤" to "ABC", "🎵" to "Music", "📖" to "Stories", "🇿🇲" to "Zambia", "🌟" to "Discover").forEach { (emoji, name) ->
                        Card(
                            modifier = Modifier.fillMaxWidth().clickable { tab = name },
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            shape = RoundedCornerShape(18.dp)
                        ) {
                            Row(Modifier.padding(17.dp), horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                                Text(emoji, fontSize = 28.sp)
                                Text(name, color = KidsInk, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                            }
                        }
                    }
                    Card(colors = CardDefaults.cardColors(containerColor = Color(0xFFE7F8F0)), shape = RoundedCornerShape(18.dp)) {
                        Column(Modifier.padding(16.dp)) {
                            Text("Ready for school learning?", color = KidsInk, fontWeight = FontWeight.Bold)
                            Button(onClick = onOpenClassroom, modifier = Modifier.fillMaxWidth()) { Text("📚 My Classroom") }
                        }
                    }
                }
            }
            Spacer(Modifier.height(8.dp))
            Button(onClick = onOpenClassroom, modifier = Modifier.fillMaxWidth()) { Text("📚 Open My Classroom") }
        }
    }
}

@Composable
private fun KidsInfoCard(emoji: String, title: String, body: String) {
    Card(modifier = Modifier.fillMaxWidth(), colors = CardDefaults.cardColors(containerColor = Color.White), shape = RoundedCornerShape(16.dp)) {
        Column(Modifier.padding(15.dp), verticalArrangement = Arrangement.spacedBy(5.dp)) {
            Text("$emoji $title", color = KidsGreen, fontWeight = FontWeight.Bold)
            Text(body, color = KidsInk, fontSize = 14.sp, lineHeight = 20.sp)
        }
    }
}
