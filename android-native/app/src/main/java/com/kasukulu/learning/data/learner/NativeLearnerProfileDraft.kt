package com.kasukulu.learning.data.learner

data class NativeLearnerProfileDraft(
    val name: String,
    val school: String,
    val grade: String,
    val province: String,
    val district: String,
    val languageAid: String,
    val pace: String
)

object ZambianProfileOptions {
    val provinces = listOf(
        "Central", "Copperbelt", "Eastern", "Luapula", "Lusaka",
        "Muchinga", "Northern", "North-Western", "Southern", "Western"
    )
    val grades = (1..12).map { "Grade $it" } + "A-Level"
    val languages = listOf(
        "English Only", "English + Bemba", "English + Nyanja", "English + Tonga",
        "English + Lozi", "English + Kaonde", "English + Luvale", "English + Lunda",
        "English + French", "English + Swahili"
    )
    val paces = listOf("Step-by-step", "Exam Revision", "Challenge Me")
}
