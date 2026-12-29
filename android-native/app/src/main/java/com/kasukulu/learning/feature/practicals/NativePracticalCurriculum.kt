package com.kasukulu.learning.feature.practicals

data class NativePracticalGradeInfo(
    val stage: String,
    val title: String,
    val message: String,
    val sbaLabel: String,
    val subjects: List<String>
)

/**
 * Grade mapping follows Kasukulu's practical curriculum map and ECZ 2026 SBA guidance.
 * The activities are supplementary practice, never official SBA tasks.
 */
object NativePracticalCurriculum {
    private val ordinaryLevelSubjects = listOf(
        "Biology", "Chemistry", "Physics", "Agricultural Science",
        "Art and Design", "Musical Arts Education", "Design and Technology",
        "Fashion and Fabrics", "Food and Nutrition", "Hospitality Management",
        "Travel and Tourism", "Physical Education"
    )

    fun infoFor(grade: String): NativePracticalGradeInfo = when (grade) {
        "Grade 1", "Grade 2", "Grade 3" -> NativePracticalGradeInfo(
            stage = "Lower Primary CBC",
            title = "$grade · learn by doing",
            message = "Short, safe and supervised activities help young learners explore language, number, nature, creativity and everyday life. Activities are supplementary learning, not formal assessment.",
            sbaLabel = "Play-based practice · adult supervision",
            subjects = listOf("English Language", "Zambian Languages", "Mathematics and Science", "Creative and Technology Studies")
        )
        "Grade 4", "Grade 5", "Grade 6" -> NativePracticalGradeInfo(
            stage = "Upper Primary CBC",
            title = "$grade · practical learning",
            message = "Use these age-appropriate activities to observe, measure, design, communicate and record results. Follow your teacher's safety instructions; these activities are supplementary practice, not official ECZ assessment tasks.",
            sbaLabel = "CBC practical practice · teacher supervised",
            subjects = listOf("Mathematics", "Science", "Social Studies", "Technology Studies", "Home Economics", "Expressive Arts", "English Language", "Zambian Languages")
        )

        "Grade 8", "Grade 9", "Grade 10" -> {
            val form = when (grade) {
                "Grade 8" -> "Form 1"
                "Grade 9" -> "Form 2"
                else -> "Form 3"
            }
            NativePracticalGradeInfo(
                stage = form,
                title = "$grade · $form practical learning",
                message = "These guides support practical skills at this stage. ECZ's 2026 SBA guidelines place school-based assessment in Forms 1, 2 and 3. Your teacher and school must set, supervise, assess and record the official SBA tasks.",
                sbaLabel = "SBA stage · teacher assessed",
                subjects = ordinaryLevelSubjects
            )
        }
        "Grade 11" -> NativePracticalGradeInfo(
            stage = "Form 4",
            title = "Grade 11 · Form 4 examination preparation",
            message = "Use these guides to revise practical methods and examination skills. ECZ's 2026 CBC SBA guidelines state that Form 4 is the examination year and has no SBA tasks. Do not treat a Kasukulu activity as an SBA submission.",
            sbaLabel = "Revision only · no Form 4 SBA",
            subjects = ordinaryLevelSubjects
        )
        "Grade 12" -> NativePracticalGradeInfo(
            stage = "Grade 12 / GCE",
            title = "Grade 12 · ECZ practical revision",
            message = "These are supplementary practice guides. Grade 12 School Certificate and GCE subjects follow their applicable ECZ examination syllabuses and paper instructions. Candidates taking a subject with a practical component must confirm an appropriately equipped, approved centre.",
            sbaLabel = "ECZ examination revision",
            subjects = listOf(
                "Biology", "Chemistry", "Physics", "Agricultural Science", "Geography",
                "Computer Studies", "Art and Design", "Musical Arts Education",
                "Design and Technology", "Fashion and Fabrics", "Food and Nutrition",
                "Home Management", "Physical Education"
            )
        )
        else -> NativePracticalGradeInfo(
            stage = grade,
            title = "$grade · practical guide alignment",
            message = "Subject-specific practical activities for this grade have not yet been checked against the applicable Zambian syllabus. To avoid showing the wrong work for this grade, the practical guide library is not displayed here yet.",
            sbaLabel = "Grade mapping pending",
            subjects = emptyList()
        )
    }

    fun subjectId(subject: String): String =
        subject.lowercase().replace(Regex("[^a-z0-9]+"), "_").trim('_')
}
