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

    /** CDC Digital Library A-Level syllabus catalogue (26 subjects, added 19 August 2026). */
    val officialSubjects: List<String> = listOf(
        "Textile Design and Technology",
        "Zambian Languages",
        "Religious Studies",
        "Physics",
        "Physical Education",
        "Literature in Zambian Languages",
        "Literature in English",
        "History",
        "Geography",
        "French Language and Literature",
        "Food and Nutrition",
        "English Language",
        "Design and Technology",
        "Civic Education",
        "Chemistry",
        "Biology",
        "Art and Design",
        "Computer Science",
        "Agricultural Science",
        "Musical Art",
        "Economics",
        "Business Studies",
        "Accounting",
        "Travel and Tourism",
        "Mathematics",
        "Hospitality Management"
    )

    fun subjectsFor(): List<String> = officialSubjects
}
