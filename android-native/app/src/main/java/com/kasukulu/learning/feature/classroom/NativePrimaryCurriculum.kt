package com.kasukulu.learning.feature.classroom

/**
 * Official learning-area structure for the 2023 Zambia CBC primary level.
 * Grade-labelled topic catalogues are connected separately from the 2024 CDC
 * syllabi in NativePrimaryLowerTopics and NativePrimaryUpperTopics.
 */
object NativePrimaryCurriculum {
    private val lowerPrimary = listOf(
        "English Language",
        "Zambian Languages",
        "Mathematics and Science",
        "Creative and Technology Studies"
    )

    private val upperPrimary = listOf(
        "English Language",
        "Zambian Languages",
        "Mathematics",
        "Science",
        "Social Studies",
        "Technology Studies",
        "Home Economics",
        "Expressive Arts"
    )

    fun subjectsFor(grade: String): List<String> = when (grade) {
        "Grade 1", "Grade 2", "Grade 3" -> lowerPrimary
        "Grade 4", "Grade 5", "Grade 6" -> upperPrimary
        else -> emptyList()
    }

    fun statusFor(grade: String, subject: String): String = when {
        subject !in subjectsFor(grade) -> "NOT_APPLICABLE"
        grade in setOf("Grade 1", "Grade 2", "Grade 3") -> "OFFICIAL_SOURCE_FOUND"
        grade in setOf("Grade 4", "Grade 5", "Grade 6") -> "OFFICIAL_SOURCE_FOUND"
        else -> "SOURCE_PENDING"
    }
}
