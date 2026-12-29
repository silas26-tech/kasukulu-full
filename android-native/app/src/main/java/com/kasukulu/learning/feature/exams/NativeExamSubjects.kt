package com.kasukulu.learning.feature.exams

/**
 * Exact subject allowlists used by Kasukulu's existing /api/tutor/mock endpoint.
 * Primary CBC and the new A-Level subject catalogue are intentionally not mapped
 * to this legacy mock endpoint until their assessment contracts are aligned.
 */
object NativeExamSubjects {
    private val subjectsByGrade: Map<String, List<String>> = mapOf(
        "Grade 7" to listOf("Mathematics", "Integrated Science", "English Language", "Social Studies", "Zambian Languages (Bemba, Nyanja, Tonga, Lozi)", "Creative & Technology Studies", "Business Studies"),
        "Grade 8" to listOf("Mathematics", "Integrated Science", "English Language", "Social Studies", "Business Studies", "Computer Studies / ICT", "Civic Education", "Zambian Languages", "Creative & Technology Studies", "Agricultural Science", "Home Economics", "Design and Technology", "Physical Education", "Music"),
        "Grade 9" to listOf("Mathematics", "Integrated Science", "English Language", "Social Studies", "Business Studies", "Computer Studies / ICT", "Civic Education", "Zambian Languages", "Creative & Technology Studies", "Agricultural Science", "Home Economics", "Design and Technology", "Physical Education", "Music"),
        "Grade 10" to listOf("Mathematics", "Additional Mathematics", "Physics", "Chemistry", "Biology", "Combined Science", "English Language", "Literature in English", "Civic Education", "Geography", "History", "Principles of Accounts", "Commerce", "Computer Studies / ICT", "Agricultural Science", "Religious Education 2044", "Religious Education 2046", "Zambian Languages", "Geometrical and Mechanical Drawing", "Home Economics", "Fashion and Fabrics", "Design and Technology", "Physical Education", "Music", "Woodwork", "Metalwork", "French", "Chinese"),
        "Grade 11" to listOf("Mathematics", "Additional Mathematics", "Physics", "Chemistry", "Biology", "Combined Science", "English Language", "Literature in English", "Civic Education", "Geography", "History", "Principles of Accounts", "Commerce", "Computer Studies / ICT", "Agricultural Science", "Religious Education 2044", "Religious Education 2046", "Zambian Languages", "Geometrical and Mechanical Drawing", "Home Economics", "Fashion and Fabrics", "Design and Technology", "Physical Education", "Music", "Woodwork", "Metalwork", "French", "Chinese"),
        "Grade 12" to listOf("Mathematics", "Additional Mathematics", "Physics", "Chemistry", "Biology", "Combined Science", "English Language", "Literature in English", "Civic Education", "Geography", "History", "Principles of Accounts", "Commerce", "Computer Studies / ICT", "Agricultural Science", "Religious Education 2044", "Religious Education 2046", "Zambian Languages", "Art and Design", "Geometrical and Mechanical Drawing", "Home Economics", "Fashion and Fabrics", "Design and Technology", "Physical Education", "Music", "Woodwork", "Metalwork", "French", "Chinese")
    )

    fun subjectsFor(grade: String): List<String> = subjectsByGrade[grade].orEmpty()
    fun isSupported(grade: String): Boolean = subjectsByGrade[grade].orEmpty().isNotEmpty()
}
