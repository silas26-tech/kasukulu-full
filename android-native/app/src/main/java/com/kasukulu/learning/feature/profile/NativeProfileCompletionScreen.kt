package com.kasukulu.learning.feature.profile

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
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.kasukulu.learning.data.learner.LearnerAccount
import com.kasukulu.learning.data.learner.NativeLearnerProfileDraft
import com.kasukulu.learning.data.learner.ZambianProfileOptions

private val ProfileInk = Color(0xFF173A2D)
private val ProfileGreen = Color(0xFF45C98F)

@Composable
fun NativeProfileCompletionScreen(
    account: LearnerAccount?,
    isSaving: Boolean,
    errorMessage: String?,
    onSave: (NativeLearnerProfileDraft) -> Unit,
    onSignOut: () -> Unit
) {
    var name by rememberSaveable(account?.uid) { mutableStateOf(account?.name.orEmpty()) }
    var school by rememberSaveable(account?.uid) { mutableStateOf(account?.school.orEmpty()) }
    var district by rememberSaveable(account?.uid) { mutableStateOf(account?.district.orEmpty()) }
    var grade by rememberSaveable(account?.uid) { mutableStateOf(account?.grade.orEmpty()) }
    var province by rememberSaveable(account?.uid) { mutableStateOf(account?.province.orEmpty()) }
    var language by rememberSaveable(account?.uid) { mutableStateOf(account?.languageAid ?: "English Only") }
    var pace by rememberSaveable(account?.uid) { mutableStateOf(account?.pace ?: "Step-by-step") }
    var validation by remember { mutableStateOf<String?>(null) }

    Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState())
                .imePadding().padding(horizontal = 22.dp, vertical = 28.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text("Kasukulu", color = ProfileInk, fontSize = 32.sp, fontWeight = FontWeight.ExtraBold)
            Text("Complete your learner profile", color = ProfileInk, fontSize = 24.sp, fontWeight = FontWeight.Bold)
            Text(
                "These details connect your account to the correct school, grade and curriculum. Complete every required field before entering your classroom.",
                color = Color(0xFF52665B), fontSize = 14.sp, lineHeight = 21.sp
            )
            OutlinedTextField(
                value = name, onValueChange = { if (it.length <= 60) name = it; validation = null },
                modifier = Modifier.fillMaxWidth(), label = { Text("Full name") },
                placeholder = { Text("First name and surname") }, singleLine = true,
                enabled = !isSaving, keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Words)
            )
            OutlinedTextField(
                value = school, onValueChange = { if (it.length <= 100) school = it; validation = null },
                modifier = Modifier.fillMaxWidth(), label = { Text("Full school name") },
                placeholder = { Text("e.g. Garneton Combined School") }, singleLine = true,
                enabled = !isSaving, keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Words)
            )
            ProfileDropdown("Province", province, ZambianProfileOptions.provinces, !isSaving) { province = it; validation = null }
            OutlinedTextField(
                value = district, onValueChange = { if (it.length <= 60) district = it; validation = null },
                modifier = Modifier.fillMaxWidth(), label = { Text("District") },
                placeholder = { Text("Enter your district") }, singleLine = true,
                enabled = !isSaving, keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Words)
            )
            ProfileDropdown("Learning level", grade, ZambianProfileOptions.grades, !isSaving) { grade = it; validation = null }
            ProfileDropdown("Language support", language, ZambianProfileOptions.languages, !isSaving) { language = it }
            ProfileDropdown("Preferred learning pace", pace, ZambianProfileOptions.paces, !isSaving) { pace = it }

            if (validation != null || errorMessage != null) {
                Text(validation ?: errorMessage.orEmpty(), color = Color(0xFFB3261E), fontSize = 13.sp)
            }
            Spacer(Modifier.height(4.dp))
            Button(
                onClick = {
                    val issue = when {
                        name.trim().split(Regex("\\s+")).size < 2 -> "Enter your first name and surname."
                        school.trim().length < 2 -> "Enter your full school name."
                        province !in ZambianProfileOptions.provinces -> "Choose your province."
                        district.trim().length < 2 -> "Enter your district."
                        grade !in ZambianProfileOptions.grades -> "Choose your learning level."
                        else -> null
                    }
                    if (issue != null) validation = issue
                    else onSave(NativeLearnerProfileDraft(name, school, grade, province, district, language, pace))
                },
                modifier = Modifier.fillMaxWidth().height(54.dp),
                enabled = !isSaving,
                shape = RoundedCornerShape(15.dp),
                colors = ButtonDefaults.buttonColors(containerColor = ProfileGreen, contentColor = Color(0xFF09291B))
            ) { Text(if (isSaving) "Saving profile…" else "Save and enter Kasukulu", fontWeight = FontWeight.Bold) }
            Text(
                "Your existing learner account is kept. This only adds the missing profile details; it does not create another account or erase saved progress.",
                color = Color(0xFF52665B), fontSize = 12.sp, lineHeight = 18.sp
            )
            androidx.compose.material3.TextButton(onClick = onSignOut, modifier = Modifier.fillMaxWidth(), enabled = !isSaving) {
                Text("Sign out")
            }
        }
    }
}

@Composable
private fun ProfileDropdown(
    label: String,
    value: String,
    options: List<String>,
    enabled: Boolean,
    onSelected: (String) -> Unit
) {
    var expanded by remember { mutableStateOf(false) }
    Column(modifier = Modifier.fillMaxWidth()) {
        androidx.compose.material3.OutlinedButton(
            onClick = { expanded = true },
            modifier = Modifier.fillMaxWidth(),
            enabled = enabled,
            shape = RoundedCornerShape(12.dp)
        ) {
            Column(modifier = Modifier.fillMaxWidth()) {
                Text(label, color = Color(0xFF52665B), fontSize = 11.sp)
                Text(value.ifBlank { "Select $label" }, color = ProfileInk, fontSize = 15.sp)
            }
        }
        DropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
            options.forEach { option ->
                DropdownMenuItem(
                    text = { Text(option) },
                    onClick = { onSelected(option); expanded = false }
                )
            }
        }
    }
}
