package com.kasukulu.learning.feature.classroom

/**
 * Paraphrased grade-specific English Language topic catalogue from the CDC
 * 2024 English Language Primary School Syllabus, Grades 4–6 (resource 251).
 * Entries group related syllabus subtopics for navigation; they are not copied
 * textbook lessons or verbatim syllabus passages.
 */
object NativePrimaryEnglishTopics {
    private fun topic(
        id: String, grade: String, title: String, summary: String,
        terms: List<String>, prompt: String, component: String
    ) = NativeSyllabusTopic(
        id = id,
        grade = grade,
        subject = "English Language",
        title = title,
        summary = summary,
        keyTerms = terms,
        starterPrompt = prompt,
        learningPoints = listOf(component, "Practise the skill using familiar Zambian home, school and community contexts."),
        sourceStatus = "CDC_2024_TOPIC_IMPORTED",
        tutorId = "banda"
    )

    val topics: List<NativeSyllabusTopic> = listOf(
        // Grade 4 — listening/speaking, reading, writing and language structure.
        topic("eng-g4-01", "Grade 4", "Personal Information", "Share basic personal information in conversations and simple dialogues, listening and responding appropriately.", listOf("Personal details", "Dialogue", "Turn-taking"), "Introduce yourself to a new classmate using complete, polite sentences.", "Listening and speaking"),
        topic("eng-g4-02", "Grade 4", "Simple Arguments", "Use suitable language to express a position for or against a familiar topic and give simple supporting points.", listOf("Opinion", "Supporting points", "Agree", "Disagree"), "Should learners help keep the school grounds clean? Give two reasons for your view.", "Listening and speaking"),
        topic("eng-g4-03", "Grade 4", "Polite Expressions and Proverbs", "Use polite expressions in social situations and understand and apply familiar proverbs in context.", listOf("Apology", "Request", "Offer", "Proverb", "Meaning"), "Give a polite way to ask for help and explain a proverb you know.", "Listening and speaking"),
        topic("eng-g4-04", "Grade 4", "Describing Simple Processes", "Explain familiar processes in a clear sequence using action verbs and sequence words.", listOf("Process", "Action verbs", "First", "Next", "Finally"), "Explain how to prepare a garden bed using clear steps.", "Listening and speaking"),
        topic("eng-g4-05", "Grade 4", "Calendar Vocabulary", "Use words for days, weeks, weekends, months, dates, years and holidays when discussing routines and events.", listOf("Days", "Months", "Dates", "Calendar", "Leap year"), "Describe your weekly school routine and name the months of the year.", "Listening and speaking"),
        topic("eng-g4-06", "Grade 4", "Story Analysis and Storytelling", "Identify plot, sequence, themes, title and characters, then retell stories in a logical order.", listOf("Plot", "Sequence", "Theme", "Characters", "Moral"), "Retell a familiar story and identify its beginning, middle and ending.", "Reading"),
        topic("eng-g4-07", "Grade 4", "Role Play and Simple Plays", "Use appropriate spoken language, voice and expression in role play and discuss the plot, theme and characters of simple plays.", listOf("Role play", "Script", "Character", "Dialogue", "Theme"), "Act out a short scene in which one learner helps a friend.", "Listening, speaking and reading"),
        topic("eng-g4-08", "Grade 4", "Reading Comprehension and Fluency", "Read a range of texts, answer questions, retrieve information and develop accurate, expressive oral reading.", listOf("Comprehension", "Skimming", "Scanning", "Fluency", "Pronunciation"), "Read a short passage and identify its main idea and two supporting details.", "Reading"),
        topic("eng-g4-09", "Grade 4", "Writing Stories and Descriptions", "Write short narratives and descriptions using a clear beginning, middle and ending and relevant descriptive words.", listOf("Narrative", "Description", "Paragraph", "Adjectives"), "Write a short story about your first day at school.", "Writing"),
        topic("eng-g4-10", "Grade 4", "Language Structure and Reference Skills", "Apply basic sentence and punctuation conventions and use dictionaries, glossaries, indexes and tables of contents to find information.", listOf("Sentence", "Punctuation", "Dictionary", "Glossary", "Index"), "Use a dictionary to find the meaning of an unfamiliar word and write a sentence with it.", "Language structure and reading"),

        // Grade 5 — progression into more developed compositions and independent language use.
        topic("eng-g5-01", "Grade 5", "Story Writing", "Plan and write stories with a title, introduction, body and conclusion, sequencing events and developing characters.", listOf("Narrative structure", "Sequence indicators", "Direct speech", "Characterisation"), "Write a story about a memorable day, keeping events in the order they happened.", "Writing"),
        topic("eng-g5-02", "Grade 5", "Descriptive Composition", "Describe people and places using physical features, personality traits and appropriate descriptive language.", listOf("Physical features", "Personality", "Adjectives", "Adverbs"), "Describe a person who has helped you and explain what makes them special.", "Writing"),
        topic("eng-g5-03", "Grade 5", "Expository Composition", "Present factual information on a given theme in a clear, organised composition.", listOf("Facts", "Topic sentence", "Paragraph", "Conclusion"), "Write an informative paragraph about keeping the community environment clean.", "Writing"),
        topic("eng-g5-04", "Grade 5", "Semi-formal Letter Writing", "Identify the purpose, layout, vocabulary and tone of a semi-formal letter and write one for an appropriate audience.", listOf("Address", "Salutation", "Body", "Closing", "Tone"), "Write a letter to a respected adult asking for advice or assistance.", "Writing"),
        topic("eng-g5-05", "Grade 5", "Note Taking and Note Making", "Record key information from spoken and written sources using concise words, abbreviations and organised points.", listOf("Key points", "Abbreviation", "Notes", "Main idea"), "Listen to a short explanation and write down its five most important points.", "Writing and study skills"),
        topic("eng-g5-06", "Grade 5", "Punctuation Marks", "Recognise and use punctuation marks to make written meaning clear, including question marks, speech marks, exclamation marks, commas and full stops.", listOf("Question mark", "Speech marks", "Exclamation mark", "Comma", "Full stop"), "Rewrite a short paragraph and add the punctuation it needs.", "Language structure"),
        topic("eng-g5-07", "Grade 5", "Guided Composition and Summarising", "Use given notes to organise sentences and paragraphs logically and produce a short, coherent passage.", listOf("Guided composition", "Main points", "Paragraph order", "Summary"), "Turn five notes about a school event into one well-organised paragraph.", "Writing"),
        topic("eng-g5-08", "Grade 5", "Word Spelling and Dictation", "Spell words accurately, recognise spelling patterns and write dictated phrases and sentences.", listOf("Spelling patterns", "Syllables", "Dictation", "Proofreading"), "Identify the difficult spelling in five words and practise each in a sentence.", "Language structure"),
        topic("eng-g5-09", "Grade 5", "Reading Comprehension and Reference Skills", "Read fiction and non-fiction texts, answer text-based questions, retrieve information and use reference materials effectively.", listOf("Fiction", "Non-fiction", "Inference", "Index", "Glossary"), "Read a short informational text and distinguish facts from opinions.", "Reading"),
        topic("eng-g5-10", "Grade 5", "Reading Fluency and Shared Reading", "Read different texts aloud with suitable pace, expression, pronunciation and accuracy, and discuss texts with others.", listOf("Fluency", "Intonation", "Pronunciation", "Shared reading"), "Read a short poem aloud and explain how your voice should change at punctuation marks.", "Reading"),
        topic("eng-g5-11", "Grade 5", "Vocabulary and Language Use", "Develop vocabulary from different learning areas and select words and expressions that suit the audience and situation.", listOf("Context clues", "Synonyms", "Antonyms", "Word choice"), "Find three unfamiliar words in a science text and explain them using context.", "Language structure"),

        // Grade 6 — more independent interpretation, formal argument and extended writing.
        topic("eng-g6-01", "Grade 6", "Story Writing", "Plan and write coherent fictional stories with a clear structure, logical sequence, direct speech and developed characters.", listOf("Narrative", "Plot", "Sequence", "Direct speech", "Characterisation"), "Write a story about overcoming a challenge, with a clear beginning, middle and ending.", "Writing"),
        topic("eng-g6-02", "Grade 6", "Argumentative Composition", "Analyse a topic, take a position and support it with ordered reasons and relevant examples.", listOf("Argument", "Position", "Evidence", "Supporting reasons", "Conclusion"), "Should every learner take part in a school club? State your position and support it with reasons.", "Writing"),
        topic("eng-g6-03", "Grade 6", "Expository Composition", "Present factual information on a topic in a structured composition using relevant details and clear paragraphs.", listOf("Exposition", "Facts", "Organisation", "Paragraphing"), "Explain causes and effects of malaria in a factual, well-organised passage.", "Writing"),
        topic("eng-g6-04", "Grade 6", "Debate and Public Speaking", "Use formal and persuasive language, understand debate protocol and present arguments on issues of national or community importance.", listOf("Motion", "Proposition", "Opposition", "Rebuttal", "Protocol"), "Prepare two arguments for or against a familiar school rule.", "Listening and speaking"),
        topic("eng-g6-05", "Grade 6", "Polite and Diplomatic Expressions", "Make polite requests, express preferences and communicate opinions diplomatically in different social situations.", listOf("Polite request", "Preference", "Diplomacy", "Formal register"), "How can you disagree respectfully with someone's opinion?", "Listening and speaking"),
        topic("eng-g6-06", "Grade 6", "Short Plays and Drama", "Read and perform short scripts using appropriate language, figurative expressions and interpretation of characters and themes.", listOf("Script", "Dialogue", "Figurative language", "Metaphor", "Simile"), "Perform a short scene and explain how the characters' words reveal their feelings.", "Listening, speaking and reading"),
        topic("eng-g6-07", "Grade 6", "Poetry Recitation and Composition", "Recite and compose poems on social, environmental, health and cultural themes using suitable poetic devices.", listOf("Poem", "Alliteration", "Onomatopoeia", "Imagery", "Theme"), "Compose a short poem encouraging learners to care for the environment.", "Reading and writing"),
        topic("eng-g6-08", "Grade 6", "Reading Comprehension and Critical Reading", "Interpret a variety of texts, infer meaning, distinguish information and evaluate ideas using evidence from the text.", listOf("Inference", "Main idea", "Evidence", "Critical reading"), "Read an article and explain which details support its main message.", "Reading"),
        topic("eng-g6-09", "Grade 6", "Reading Fluency and Reference Skills", "Read aloud with expression and use indexes, glossaries, dictionaries, tables of contents and digital sources to locate information.", listOf("Fluency", "Index", "Glossary", "Dictionary", "Digital source"), "Find a fact in a reference source and explain how you located it.", "Reading"),
        topic("eng-g6-10", "Grade 6", "Writing Reports and Functional Texts", "Organise factual information into clear reports and other purposeful written texts for a defined audience.", listOf("Report", "Heading", "Factual detail", "Audience"), "Write a brief report about a school activity, including what happened and its outcome.", "Writing"),
        topic("eng-g6-11", "Grade 6", "Language Structure and Editing", "Apply grammar, spelling, punctuation and sentence conventions when drafting, editing and presenting extended writing.", listOf("Grammar", "Sentence structure", "Punctuation", "Spelling", "Editing"), "Edit a paragraph by correcting sentence, spelling and punctuation errors.", "Language structure")
    )
}
