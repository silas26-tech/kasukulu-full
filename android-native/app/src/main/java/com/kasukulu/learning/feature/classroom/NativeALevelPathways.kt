package com.kasukulu.learning.feature.classroom

/**
 * A-Level pathways announced by the Ministry of Education in December 2026.
 * Subject-to-pathway combinations are not inferred here; use the approved Ministry
 * combinations circular when it is published/available.
 */
object NativeALevelPathways {
    val pathways: List<String> = listOf(
        "Natural Sciences",
        "Agricultural Science",
        "Computer Science",
        "Design and Technology",
        "Business Studies",
        "Social Sciences and Languages",
        "Performing and Creative Arts",
        "Physical Education and Sports",
        "Hospitality Management",
        "Travel and Tourism",
        "Textile Design and Technology",
        "Nutrition and Food Technology"
    )

    /** Subjects listed for A-Level in the 2023 Zambia Education Curriculum Framework. */
    val officialSubjects: List<String> = listOf(
        "Biology",
        "Physics",
        "Chemistry",
        "Agricultural Science",
        "Computer Science",
        "Mathematics",
        "Geography",
        "Design and Technology",
        "Fashion and Fabrics",
        "Food and Nutrition",
        "Hospitality Management",
        "Travel and Tourism",
        "Civic Education",
        "English Language",
        "History",
        "Religious Studies",
        "Literature in English",
        "Zambian Language",
        "Foreign Language",
        "Economics",
        "Commerce",
        "Accounting",
        "Business Studies",
        "Physical Education",
        "Art and Design",
        "Music"
    )

    fun subjectsFor(): List<String> = officialSubjects
}
