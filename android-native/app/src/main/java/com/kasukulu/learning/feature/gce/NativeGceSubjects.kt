package com.kasukulu.learning.feature.gce

data class NativeGceSubject(
    val id: String,
    val name: String,
    val topicSubject: String,
    val examSubject: String?
)

/** GCE candidate subject IDs and labels ported from Kasukulu's existing ECZ catalogue. */
object NativeGceSubjects {
    val subjects: List<NativeGceSubject> = listOf(
        NativeGceSubject("english-language", "English Language", "English Language", "English Language"),
        NativeGceSubject("literature-english", "Literature in English", "Literature in English", "Literature in English"),
        NativeGceSubject("french", "French", "French", "French"),
        NativeGceSubject("chinese", "Chinese", "Chinese", "Chinese"),
        NativeGceSubject("lunda", "Lunda", "Zambian Languages", null),
        NativeGceSubject("luvale", "Luvale", "Zambian Languages", null),
        NativeGceSubject("kiikaonde", "Kiikaonde", "Zambian Languages", null),
        NativeGceSubject("icibemba", "Icibemba", "Zambian Languages", null),
        NativeGceSubject("chitonga", "Chitonga", "Zambian Languages", null),
        NativeGceSubject("cinyanja", "Cinyanja", "Zambian Languages", null),
        NativeGceSubject("silozi", "Silozi", "Zambian Languages", null),
        NativeGceSubject("mathematics", "Mathematics", "Mathematics", "Mathematics"),
        NativeGceSubject("additional-mathematics", "Additional Mathematics", "Additional Mathematics", "Additional Mathematics"),
        NativeGceSubject("biology", "Biology", "Biology", "Biology"),
        NativeGceSubject("chemistry", "Chemistry", "Chemistry", "Chemistry"),
        NativeGceSubject("physics", "Physics", "Physics", "Physics"),
        NativeGceSubject("science", "Science", "Combined Science", "Combined Science"),
        NativeGceSubject("agricultural-science", "Agricultural Science", "Agricultural Science", "Agricultural Science"),
        NativeGceSubject("civic-education", "Civic Education", "Civic Education", "Civic Education"),
        NativeGceSubject("history", "History", "History", "History"),
        NativeGceSubject("geography", "Geography", "Geography", "Geography"),
        NativeGceSubject("religious-education-2044", "Religious Education (2044)", "Religious Education 2044", "Religious Education 2044"),
        NativeGceSubject("religious-education-2046", "Religious Education (2046)", "Religious Education 2046", "Religious Education 2046"),
        NativeGceSubject("commerce", "Commerce", "Commerce", "Commerce"),
        NativeGceSubject("principles-of-accounts", "Principles of Accounts", "Principles of Accounts", "Principles of Accounts"),
        NativeGceSubject("computer-studies", "Computer Studies", "Computer Studies / ICT", "Computer Studies / ICT"),
        NativeGceSubject("art-and-design", "Art and Design", "Art and Design", "Art and Design"),
        NativeGceSubject("musical-arts-education", "Musical Arts Education", "Music", "Music"),
        NativeGceSubject("design-and-technology", "Design and Technology", "Design and Technology", "Design and Technology"),
        NativeGceSubject("fashion-and-fabrics", "Fashion and Fabrics", "Fashion and Fabrics", "Fashion and Fabrics"),
        NativeGceSubject("food-and-nutrition", "Food and Nutrition", "Food and Nutrition", "Food and Nutrition"),
        NativeGceSubject("home-management", "Home Management", "Home Economics", "Home Economics"),
        NativeGceSubject("physical-education", "Physical Education", "Physical Education", "Physical Education")
    )

    fun find(id: String): NativeGceSubject? = subjects.firstOrNull { it.id == id }
    fun findByName(name: String): NativeGceSubject? = subjects.firstOrNull { it.name == name }
    fun selected(ids: List<String>): List<NativeGceSubject> = ids.mapNotNull(::find)
}
