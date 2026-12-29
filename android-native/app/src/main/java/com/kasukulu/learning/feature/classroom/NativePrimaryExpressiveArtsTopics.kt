package com.kasukulu.learning.feature.classroom

/**
 * Grade 4–6 Expressive Arts topic catalogue paraphrased from the CDC 2024
 * Expressive Arts Syllabus, Grades 4–6 (Ministry of Education, Zambia).
 * The source integrates visual arts, music and physical education.
 */
object NativePrimaryExpressiveArtsTopics {
    private fun topic(
        id: String, grade: String, title: String, summary: String,
        terms: List<String>, prompt: String, strand: String
    ) = NativeSyllabusTopic(
        id = id,
        grade = grade,
        subject = "Expressive Arts",
        title = title,
        summary = summary,
        keyTerms = terms,
        starterPrompt = prompt,
        learningPoints = listOf(strand, "Use safe, age-appropriate practical activities and locally available materials."),
        sourceStatus = "CDC_2024_TOPIC_IMPORTED",
        tutorId = "njovu"
    )

    val topics: List<NativeSyllabusTopic> = listOf(
        // Grade 4: topics 4.1–4.11
        topic("ea-g4-01", "Grade 4", "Safety and Health", "Use suitable clothing and tools in specialised learning spaces, and explore health messages through song.", listOf("Protective attire", "Safe tool use", "Health messages"), "What should you wear and check before using art or sports equipment?", "Safety and health"),
        topic("ea-g4-02", "Grade 4", "Movement", "Perform structured movements and practise balance with simple equipment and movement games.", listOf("Structured movement", "Balance", "Coordination"), "Show two safe ways to practise balancing during a movement activity.", "Movement"),
        topic("ea-g4-03", "Grade 4", "Drawing and Painting", "Explore lines and objects, mix primary colours, identify secondary colours, paint from observation and create imaginative compositions.", listOf("Line", "Primary colours", "Secondary colours", "Observation", "Composition"), "Draw a fruit or flower, then name the colours you used.", "Visual art"),
        topic("ea-g4-04", "Grade 4", "Notation", "Recognise and perform basic musical note values, create short rhythmic patterns and sing tonic solfa.", listOf("Minim", "Crotchet", "Quaver", "Rhythm", "Tonic solfa"), "Clap a short rhythm and explain how you can repeat it accurately.", "Music"),
        topic("ea-g4-05", "Grade 4", "Zambian Music", "Experience authentic traditional Zambian music through singing and dancing.", listOf("Traditional music", "Singing", "Dance", "Cultural heritage"), "Name a traditional song or dance from a Zambian community and describe when it is performed.", "Music and culture"),
        topic("ea-g4-06", "Grade 4", "Health and Fitness Management", "Develop physical fitness through age-appropriate activities and practise basic tumbling and supported group stunts safely.", listOf("Fitness", "Gymnastics", "Tumbling", "Balance"), "Why is warming up important before gymnastics or fitness activities?", "Physical education"),
        topic("ea-g4-07", "Grade 4", "Sports Skills Development", "Practise foundational skills used in ball games such as football, netball, volleyball and basketball.", listOf("Ball control", "Passing", "Teamwork", "Sports skills"), "Describe one skill that helps a team play a ball game successfully.", "Sports"),
        topic("ea-g4-08", "Grade 4", "Swimming", "Build water awareness, practise simple swimming movements and take part in supervised water games.", listOf("Water orientation", "Swimming strokes", "Water safety"), "State two safety rules that must be followed near a swimming pool.", "Swimming and water safety"),
        topic("ea-g4-09", "Grade 4", "Patterns", "Design motifs and repeat patterns, including patterns inspired by forms found in nature.", listOf("Motif", "Repetition", "Natural forms", "Pattern"), "Create a repeating pattern inspired by a leaf or another natural shape.", "Visual design"),
        topic("ea-g4-10", "Grade 4", "Crafts", "Make useful and decorative objects through paper work, weaving, plaiting, knotting, modelling, construction and picture-making techniques.", listOf("Paper craft", "Weaving", "Plaiting", "Knotting", "Modelling", "Mosaic"), "Which locally available materials could you use to weave a small mat?", "Practical crafts"),
        topic("ea-g4-11", "Grade 4", "Lettering and Poster Work", "Design readable letterforms and create posters that communicate a message about a chosen theme.", listOf("Lettering", "Typefaces", "Poster", "Visual message"), "What makes a school-safety poster easy to read from a distance?", "Graphic communication"),

        // Grade 5: topics 5.1–5.13
        topic("ea-g5-01", "Grade 5", "Safety and Health", "Care for and store tools, equipment and artefacts, maintain learning spaces, and communicate safety messages through songs and drawings.", listOf("Tool care", "Storage", "Clean workspace", "Safety messages"), "Explain how you would organise and store shared art or sports equipment after a lesson.", "Safety and health"),
        topic("ea-g5-02", "Grade 5", "Movement", "Apply movement patterns and sport-specific movements when practising conventional ball games.", listOf("Movement patterns", "Agility", "Coordination", "Sports movement"), "Describe a movement pattern that helps a player receive and pass a ball.", "Movement"),
        topic("ea-g5-03", "Grade 5", "Drawing and Painting", "Use tonal gradation and shading, compose pictures showing light and shade, explore colour tints and shades, and draw people in action.", listOf("Tone", "Light and shade", "Hatching", "Tertiary colour", "Figure drawing"), "How can shading make a drawing of a person or object look three-dimensional?", "Visual art"),
        topic("ea-g5-04", "Grade 5", "Notation", "Use rhythm and tonic solfa, perform patterns with learned note values and practise simple triple and quadruple time signatures.", listOf("Rhythm", "Tonic solfa", "Dotted notes", "Triple time", "Quadruple time"), "Clap a repeated rhythm and count it in groups of three.", "Music"),
        topic("ea-g5-05", "Grade 5", "Zambian Music", "Identify and perform contemporary and traditional Zambian music, exploring call-and-response and repetition.", listOf("Contemporary music", "Traditional music", "Call and response", "Repetition"), "Give an example of call-and-response in a song you know.", "Music and culture"),
        topic("ea-g5-06", "Grade 5", "African Music", "Make and play simple African traditional instruments, learning how instruments produce sound.", listOf("Traditional instruments", "Drum", "Silimba", "Kalumbu", "Sound"), "Suggest safe materials that could be used to make a simple rhythm instrument.", "Music and instrument making"),
        topic("ea-g5-07", "Grade 5", "Health and Fitness Management", "Develop fitness through structured activities, practise tumbling and demonstrate supported stunts with appropriate supervision.", listOf("Fitness activities", "Tumbling", "Gymnastics", "Safe landing"), "Why should a learner practise gymnastics under a teacher's supervision?", "Physical education"),
        topic("ea-g5-08", "Grade 5", "Sports Skills Development", "Practise modified conventional games and apply basic skills and teamwork in small-sided play.", listOf("Modified games", "Mini football", "Mini netball", "Teamwork"), "How can changing the size of a playing area make a game suitable for practice?", "Sports"),
        topic("ea-g5-09", "Grade 5", "Recreation", "Perform Zambian dances and demonstrate playing a range of musical instruments for recreation and cultural expression.", listOf("Zambian dances", "Dance sequence", "Instrument playing"), "Describe how rhythm and movement work together in a traditional dance.", "Recreation and performance"),
        topic("ea-g5-10", "Grade 5", "Swimming", "Understand pool hygiene and practise supervised swimming activities and water games.", listOf("Pool hygiene", "Water treatment", "Floating", "Swimming games"), "Why must swimming pools be kept clean and properly maintained?", "Swimming and water safety"),
        topic("ea-g5-11", "Grade 5", "Patterns", "Design a range of decorative patterns using repeat, border, alternating, brush and geometric arrangements.", listOf("Repeat pattern", "Border pattern", "Alternation", "Geometric pattern"), "Design a border pattern using two alternating shapes.", "Visual design"),
        topic("ea-g5-12", "Grade 5", "Crafts", "Create practical and decorative items through weaving, knotting, modelling, paper pulp, construction, picture-making, carving and general craft methods.", listOf("Weaving", "Paper pulp", "Collage", "Carving", "Construction"), "Plan a simple craft item and list the materials and tools you would need.", "Practical crafts"),
        topic("ea-g5-13", "Grade 5", "Lettering and Poster Work", "Design posters for social themes and practise calligraphy to improve letter form and presentation.", listOf("Poster design", "Calligraphy", "Letter forms", "Audience"), "Choose a community theme and explain what message your poster should communicate.", "Graphic communication"),

        // Grade 6: topics 6.1–6.13 as presented in the detailed syllabus tables
        topic("ea-g6-01", "Grade 6", "Safety and Health", "Select appropriate attire and tools and apply safety rules during different expressive arts activities.", listOf("Protective attire", "Equipment", "Safety rules"), "Identify three safety checks to make before beginning a practical activity.", "Safety and health"),
        topic("ea-g6-02", "Grade 6", "Movement", "Demonstrate perceptual motor skills through activities involving response, following movement, dribbling and feinting.", listOf("Perceptual motor skills", "Reaction", "Dribbling", "Feint"), "Explain how a player uses a feint to move past an opponent.", "Movement"),
        topic("ea-g6-03", "Grade 6", "Drawing and Painting", "Create imaginative pictures on different themes and design a colour wheel to organise colour relationships.", listOf("Imaginative composition", "Colour wheel", "Colour relationships"), "How would you arrange primary and secondary colours on a colour wheel?", "Visual art"),
        topic("ea-g6-04", "Grade 6", "Notation", "Practise rhythmic patterns, apply time signatures and construct a treble staff using the C major context.", listOf("Rhythm", "Time signature", "Pitch", "Treble staff", "C major"), "Draw a five-line treble staff and explain what the lines are used for.", "Music"),
        topic("ea-g6-05", "Grade 6", "African Music", "Perform African musical styles and forms, dances and instrument parts, and compose songs on relevant themes.", listOf("Call and response", "Repetition", "Harmony", "African dance", "Composition"), "Describe one way repetition or call-and-response can organise an African song.", "Music and culture"),
        topic("ea-g6-06", "Grade 6", "Health and Fitness Management", "Perform developmental and fitness activities and demonstrate gymnastics skills with attention to technique and safe landings.", listOf("Circuit training", "Fitness", "Gymnastics", "Safe landing"), "Plan a short warm-up that prepares the body for a fitness lesson.", "Physical education"),
        topic("ea-g6-07", "Grade 6", "Sports Skills Development", "Practise track and field events, including running, relays, throwing and jumping disciplines.", listOf("Sprint", "Relay", "Discus", "Shot put", "Javelin", "Long jump"), "What is the purpose of passing a baton correctly in a relay race?", "Sports"),
        topic("ea-g6-08", "Grade 6", "Recreation", "Perform dances and sing regulated songs on different themes, using suitable movement and performance skills.", listOf("Dance sequence", "Songs", "Performance", "Expression"), "How can performers use space and sequence to make a dance clear to an audience?", "Recreation and performance"),
        topic("ea-g6-09", "Grade 6", "Swimming", "Practise recognised swimming strokes and learn supervised survival skills and the use of appropriate swimming aids.", listOf("Backstroke", "Breaststroke", "Butterfly", "Freestyle", "Buoyancy", "Life jacket"), "Why is a properly fitted life jacket important during water activities?", "Swimming and water safety"),
        topic("ea-g6-10", "Grade 6", "Patterns", "Design patterns using monochrome, directional, rhythmic and traditional symbol arrangements.", listOf("Monochrome", "Horizontal", "Vertical", "Rhythmic pattern", "Traditional symbols"), "Create a monochrome pattern and explain how repetition gives it unity.", "Visual design"),
        topic("ea-g6-11", "Grade 6", "Crafts", "Practise plaiting, knotting, modelling, toy and puppet making, book crafts, picture-making and general crafts using different materials.", listOf("Plaiting", "Knotting", "Clay modelling", "Puppets", "Book craft", "Picture making"), "Design a simple puppet and identify the materials needed to make it.", "Practical crafts"),
        topic("ea-g6-12", "Grade 6", "Lettering and Poster Work", "Design different letter styles and create posters that communicate themes such as safety, sport and environmental care.", listOf("Block lettering", "Letter cutting", "Poster design", "Theme"), "What design choices help a poster communicate a message clearly?", "Graphic communication"),
        topic("ea-g6-13", "Grade 6", "Entrepreneurship in Expressive Arts", "Develop a simple business plan for an expressive arts product or service, including location, start-up capital, marketing and expected profit.", listOf("Business description", "Start-up capital", "Marketing", "Pricing", "Profit"), "Suggest a craft product you could sell and list the costs you would need to consider.", "Creative enterprise")
    )
}
