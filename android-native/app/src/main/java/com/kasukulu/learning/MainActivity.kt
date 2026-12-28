package com.kasukulu.learning

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val KasukuluGreen = Color(0xFF45C98F)
private val KasukuluInk = Color(0xFF173A2D)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme(
                colorScheme = lightColorScheme(
                    primary = KasukuluGreen,
                    onPrimary = Color(0xFF09291B),
                    background = Color(0xFFF5FAF6),
                    surface = Color.White,
                    onSurface = KasukuluInk
                )
            ) {
                NativeWelcomeScreen(firebaseConfigured = FirebaseReady())
            }
        }
    }
}

private fun FirebaseReady(): Boolean =
    BuildConfig.FIREBASE_API_KEY.isNotBlank() &&
        BuildConfig.FIREBASE_APP_ID.isNotBlank() &&
        BuildConfig.FIREBASE_PROJECT_ID.isNotBlank()

@Composable
private fun NativeWelcomeScreen(firebaseConfigured: Boolean) {
    Surface(
        modifier = Modifier.fillMaxSize(),
        color = MaterialTheme.colorScheme.background
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 24.dp, vertical = 32.dp),
            horizontalAlignment = Alignment.Start,
            verticalArrangement = Arrangement.Center
        ) {
            Text(
                text = "Kasukulu",
                fontSize = 36.sp,
                fontWeight = FontWeight.Bold,
                color = KasukuluInk
            )
            Spacer(Modifier.height(8.dp))
            Text(
                text = "Learn it. Practise it. Own it.",
                fontSize = 17.sp,
                color = KasukuluInk
            )
            Spacer(Modifier.height(28.dp))
            Surface(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(24.dp),
                color = Color.White,
                tonalElevation = 2.dp
            ) {
                Column(Modifier.padding(22.dp)) {
                    Text(
                        text = "Your learning journey is getting a native home.",
                        fontSize = 20.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = KasukuluInk
                    )
                    Spacer(Modifier.height(10.dp))
                    Text(
                        text = "We are preparing the Android experience while keeping the existing Kasukulu service and learner records safe.",
                        color = KasukuluInk,
                        lineHeight = 23.sp
                    )
                    Spacer(Modifier.height(18.dp))
                    Text(
                        text = if (firebaseConfigured) {
                            "Firebase configuration detected. Account and data integration is the next milestone."
                        } else {
                            "Android Firebase registration is still required before sign-in can be enabled."
                        },
                        color = if (firebaseConfigured) KasukuluInk else Color(0xFF76551A),
                        fontWeight = FontWeight.Medium
                    )
                }
            }
        }
    }
}
