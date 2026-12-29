package com.kasukulu.learning.feature.classroom

/**
 * Specialist pathway areas named in the Ministry of Education's December 2026 announcement.
 * The 2023 framework separately groups A-Level under five broad clusters. These 12
 * specialist areas are not assigned to clusters here because final approved combinations
 * and school-specific offerings must come from Ministry guidance.
 */
object NativeALevelPathways {
    val broadClusters: List<String> = listOf(
        "STEM",
        "Social Sciences and Languages",
        "Business Studies",
        "Physical Education and Sports",
        "Performing and Creative Arts"
    )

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
