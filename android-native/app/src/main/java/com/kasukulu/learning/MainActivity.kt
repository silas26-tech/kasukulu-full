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
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.google.firebase.auth.FirebaseUser
import com.kasukulu.learning.data.auth.PhonePinAuthError
import com.kasukulu.learning.data.auth.PhonePinAuthRepository
import kotlinx.coroutines.launch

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
                KasukuluNativeApp(firebaseConfigured = FirebaseReady())
            }
        }
    }
}

private fun FirebaseReady(): Boolean =
    BuildConfig.FIREBASE_API_KEY.isNotBlank() &&
        BuildConfig.FIREBASE_APP_ID.isNotBlank() &&
        BuildConfig.FIREBASE_PROJECT_ID.isNotBlank()

@Composable
private fun KasukuluNativeApp(firebaseConfigured: Boolean) {
    val repository = remember { if (firebaseConfigured) PhonePinAuthRepository() else null }
    var signedInUser by remember { mutableStateOf<FirebaseUser?>(repository?.currentUser) }

    if (!firebaseConfigured || repository == null) {
        FirebaseSetupScreen()
    } else if (signedInUser != null) {
        SignedInScreen(
            user = signedInUser!!,
            onSignOut = {
                repository.signOut()
                signedInUser = null
            }
        )
    } else {
        PhonePinSignInScreen(repository = repository, onSignedIn = { signedInUser = it })
    }
}

@Composable
private fun PhonePinSignInScreen(
    repository: PhonePinAuthRepository,
    onSignedIn: (FirebaseUser) -> Unit
) {
    var phone by rememberSaveable { mutableStateOf("") }
    var pin by rememberSaveable { mutableStateOf("") }
    var errorMessage by rememberSaveable { mutableStateOf<String?>(null) }
    var isLoading by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()

    Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .imePadding()
                .padding(horizontal = 24.dp, vertical = 32.dp),
            horizontalAlignment = Alignment.Start,
            verticalArrangement = Arrangement.Center
        ) {
            Text("Kasukulu", fontSize = 36.sp, fontWeight = FontWeight.Bold, color = KasukuluInk)
            Spacer(Modifier.height(8.dp))
            Text("Learn it. Practise it. Own it.", fontSize = 17.sp, color = KasukuluInk)
            Spacer(Modifier.height(32.dp))
            Text("Welcome back", fontSize = 27.sp, fontWeight = FontWeight.Bold, color = KasukuluInk)
            Spacer(Modifier.height(8.dp))
            Text(
                "Sign in with the same Zambian phone number and PIN you already use on Kasukulu.",
                color = KasukuluInk,
                lineHeight = 23.sp
            )
            Spacer(Modifier.height(24.dp))
            OutlinedTextField(
                value = phone,
                onValueChange = { phone = it; errorMessage = null },
                modifier = Modifier.fillMaxWidth(),
                label = { Text("Phone number") },
                placeholder = { Text("0977 123 456") },
                singleLine = true,
                enabled = !isLoading,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone)
            )
            Spacer(Modifier.height(12.dp))
            OutlinedTextField(
                value = pin,
                onValueChange = {
                    if (it.length <= 8 && it.all(Char::isDigit)) pin = it
                    errorMessage = null
                },
                modifier = Modifier.fillMaxWidth(),
                label = { Text("Your 6–8 digit PIN") },
                singleLine = true,
                enabled = !isLoading,
                visualTransformation = PasswordVisualTransformation(),
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword)
            )
            if (errorMessage != null) {
                Spacer(Modifier.height(12.dp))
                Text(errorMessage!!, color = Color(0xFFB3261E), lineHeight = 21.sp)
            }
            Spacer(Modifier.height(22.dp))
            Button(
                onClick = {
                    if (isLoading) return@Button
                    isLoading = true
                    errorMessage = null
                    scope.launch {
                        try {
                            onSignedIn(repository.signIn(phone, pin))
                        } catch (error: PhonePinAuthError) {
                            errorMessage = error.message
                        } finally {
                            isLoading = false
                        }
                    }
                },
                modifier = Modifier.fillMaxWidth().height(54.dp),
                enabled = !isLoading,
                shape = RoundedCornerShape(16.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = KasukuluGreen,
                    contentColor = Color(0xFF09291B)
                )
            ) {
                if (isLoading) {
                    CircularProgressIndicator(color = Color(0xFF09291B), strokeWidth = 2.dp)
                } else {
                    Text("Sign in", fontWeight = FontWeight.Bold, fontSize = 16.sp)
                }
            }
            Spacer(Modifier.height(16.dp))
            Text(
                "This signs in to your existing account. It does not create a new account or send an SMS.",
                color = Color(0xFF52665B),
                fontSize = 13.sp,
                lineHeight = 19.sp
            )
        }
    }
}

@Composable
private fun SignedInScreen(user: FirebaseUser, onSignOut: () -> Unit) {
    Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
        Column(
            modifier = Modifier.fillMaxSize().padding(24.dp),
            verticalArrangement = Arrangement.Center
        ) {
            Text("Kasukulu", fontSize = 36.sp, fontWeight = FontWeight.Bold, color = KasukuluInk)
            Spacer(Modifier.height(20.dp))
            Text("You are signed in.", fontSize = 25.sp, fontWeight = FontWeight.Bold, color = KasukuluInk)
            Spacer(Modifier.height(8.dp))
            Text("Your existing Firebase learner identity is active on this device.", color = KasukuluInk)
            Spacer(Modifier.height(18.dp))
            Text("Account ID", fontWeight = FontWeight.SemiBold, color = KasukuluInk)
            Text(user.uid, color = KasukuluInk)
            Spacer(Modifier.height(28.dp))
            Text(
                "Next: connect your existing learner profile and progress, then open the correct learning wing.",
                color = KasukuluInk,
                lineHeight = 22.sp
            )
            Spacer(Modifier.height(24.dp))
            Button(onClick = onSignOut, modifier = Modifier.fillMaxWidth(), shape = RoundedCornerShape(14.dp)) {
                Text("Sign out")
            }
        }
    }
}

@Composable
private fun FirebaseSetupScreen() {
    Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
        Column(
            modifier = Modifier.fillMaxSize().padding(24.dp),
            verticalArrangement = Arrangement.Center
        ) {
            Text("Kasukulu", fontSize = 36.sp, fontWeight = FontWeight.Bold, color = KasukuluInk)
            Spacer(Modifier.height(16.dp))
            Text(
                "Android Firebase setup is still required.",
                fontSize = 22.sp,
                fontWeight = FontWeight.Bold,
                color = KasukuluInk
            )
            Spacer(Modifier.height(10.dp))
            Text(
                "Register the Android app in the existing Kasukulu Firebase project and add its app ID to the local Android configuration. Your existing accounts and Firestore data will remain unchanged.",
                color = KasukuluInk,
                lineHeight = 23.sp
            )
        }
    }
}
