package com.kasukulu.learning.feature.classroom

/** Initial native topic pack ported from the existing Kasukulu curriculum catalogue. */
data class NativeSyllabusTopic(
    val id: String,
    val grade: String,
    val subject: String,
    val title: String,
    val summary: String,
    val keyTerms: List<String>,
    val starterPrompt: String,
    val learningPoints: List<String> = emptyList(),
    val sourceStatus: String = "LEGACY_REVIEW",
    val tutorId: String = ""
)

object NativeCurriculum {
    val topics: List<NativeSyllabusTopic> = listOf(
        NativeSyllabusTopic("g7-math-ratios", "Grade 7", "Mathematics", "Ratio, Proportion & Percentages", "Sharing quantities in given ratios, calculating profit/loss percentages in Kwacha, and unitary method.", listOf("Ratio", "Proportion", "Percentage Profit", "Unitary Method"), "Can you explain how to share K240 between two friends in the ratio 3:5, step by step?"),
        NativeSyllabusTopic("g7-math-fractions", "Grade 7", "Mathematics", "Fractions, Decimals & Number Bases", "Converting between fractions, decimals, and percentages, and adding or subtracting numbers in base 2 and base 5.", listOf("LCM", "Decimal Place", "Base 2", "Base 5"), "Walk me through converting 3/8 to a decimal and percentage, and adding two base 5 numbers."),
        NativeSyllabusTopic("g7-sci-photosynthesis", "Grade 7", "Integrated Science", "Plant Growth & Photosynthesis", "How maize and green plants make food using sunlight, water, and carbon dioxide, and the role of chlorophyll.", listOf("Chlorophyll", "Stomata", "Carbon Dioxide", "Glucose"), "Explain photosynthesis to me like I am seeing a maize plant growing in our garden."),
        NativeSyllabusTopic("g7-eng-comprehension", "Grade 7", "English Language", "Active & Passive Voice + Summary", "Transforming active sentences into passive voice cleanly and picking main ideas in ECZ comprehension passages.", listOf("Subject", "Object", "Past Participle", "Topic Sentence"), "Help me practice changing active sentences into passive voice for Grade 7 English."),
        NativeSyllabusTopic("g7-sci-circuits", "Grade 7", "Integrated Science", "Simple Electric Circuits & Safety", "Conductors vs insulators, series bulbs, switches, and electrical safety at home.", listOf("Conductor", "Insulator", "Cell", "Closed Circuit"), "What happens when you add a second bulb in a simple circuit, and why do we use copper wires?"),
        NativeSyllabusTopic("g7-soc-map", "Grade 7", "Social Studies", "Provinces of Zambia, Rivers & Transport", "Locating Zambia's 10 provinces, major rivers and lakes (Zambezi, Kafue, Bangweulu), and road/rail transport routes.", listOf("Ten Provinces", "Zambezi Basin", "TAZARA", "Natural Resources"), "Help me revise Zambia's 10 provinces, provincial capitals, and major rivers."),
        NativeSyllabusTopic("g7-cts-design", "Grade 7", "Creative & Technology Studies", "Technical Drawing, Tools & Craft Safety", "Isometric and orthographic sketches, measuring instruments, woodwork/metalwork hand tools, and workshop safety.", listOf("Orthographic View", "Measuring Tape", "Workshop Safety", "Materials"), "Explain the basic drawing tools and workshop safety rules in Grade 7 Creative & Technology Studies."),
        NativeSyllabusTopic("g12-math-quadratics", "Grade 12", "Mathematics", "Quadratic Equations & Circle Theorems", "Completing the square, the quadratic formula, discriminant analysis, and ECZ Paper 2 circle angle properties.", listOf("Discriminant", "Cyclic Quadrilateral", "Tangent", "Subtended Angle"), "Coach me on solving 2x² - 5x - 3 = 0 and checking the roots."),
        NativeSyllabusTopic("g12-math-earth", "Grade 12", "Mathematics", "Earth Geometry (Latitude & Longitude)", "Calculating distances along meridians and parallels of latitude in nautical miles and kilometers, plus time differences.", listOf("Great Circle", "Parallel of Latitude", "Nautical Mile", "R = 6370 km"), "How do I calculate the distance between Lusaka (15°S, 28°E) and Cairo (30°N, 31°E) along a meridian?"),
        NativeSyllabusTopic("g12-math-matrices-vectors", "Grade 12", "Mathematics", "Matrices, Transformations & Linear Programming", "2×2 determinants and inverses, transformation matrices (reflection, rotation, enlargement, shear), and shading feasible regions.", listOf("Determinant", "Inverse Matrix", "Feasible Region", "Objective Function"), "Walk me through finding the inverse of a 2×2 matrix and solving a linear programming profit problem."),
        NativeSyllabusTopic("g12-addmath-integration", "Grade 12", "Additional Mathematics", "Integration, Area Under Curves & Kinematics", "Definite integrals for area and volumes of revolution, displacement-velocity-acceleration calculus, and permutations & combinations.", listOf("Definite Integral", "Area Under Curve", "Permutation", "Combination"), "Show me how to find the area enclosed between a curve and a straight line using integration."),
        NativeSyllabusTopic("g12-chem-moles", "Grade 12", "Chemistry", "Mole Concept & Stoichiometry", "Molar mass, Avogadro's constant, reacting masses, molar gas volume at r.t.p., and titration calculations.", listOf("Molar Mass", "24 dm³ at r.t.p.", "Limiting Reactant", "Concentration"), "Explain how to find the number of moles in 10g of Calcium Carbonate (CaCO₃)."),
        NativeSyllabusTopic("g12-chem-organic", "Grade 12", "Chemistry", "Organic Chemistry (Alkanes, Alkenes, Alcohols & Polymers)", "Homologous series, cracking, addition polymerisation, fermentation, esterification, and copper extraction on the Copperbelt.", listOf("Homologous Series", "Addition Polymer", "Esterification", "Electrolysis"), "Compare the reactions of alkanes and alkenes, including the bromine water test."),
        NativeSyllabusTopic("g12-bio-genetics", "Grade 12", "Biology", "Mendelian Genetics & Variation", "Dominant and recessive alleles, monohybrid Punnett squares, sex determination, and sickle-cell inheritance.", listOf("Allele", "Heterozygous", "Phenotype", "Punnett Square"), "Walk me through a monohybrid cross between two heterozygous parents (Tt × Tt)."),
        NativeSyllabusTopic("g12-bio-ecology", "Grade 12", "Biology", "Ecology, Carbon & Nitrogen Cycles & Conservation", "Food chains, pyramids of biomass, nitrogen-fixing bacteria, eutrophication, and wildlife conservation in Zambia.", listOf("Trophic Level", "Nitrogen Fixation", "Nitrification", "Biodiversity"), "Explain the roles of Rhizobium, nitrifying bacteria, and denitrifying bacteria in the nitrogen cycle."),
        NativeSyllabusTopic("g12-phys-electricity", "Grade 12", "Physics", "Current Electricity, Ohm's Law & Power", "Series and parallel resistor networks, V = IR, electrical energy in kWh, and Kariba hydroelectric generation.", listOf("Potential Difference", "Equivalent Resistance", "Kilowatt-hour", "Transformer"), "How do I find the total resistance of a 4 Ω and 6 Ω resistor connected in parallel?"),
        NativeSyllabusTopic("g12-phys-nuclear", "Grade 12", "Physics", "Electromagnetism, Transformers & Nuclear Radioactivity", "Electromagnetic induction, step-up/step-down transformers (Vp/Vs = Np/Ns), alpha/beta/gamma decay, and half-life.", listOf("Transformers", "Alpha/Beta/Gamma", "Half-Life", "Faraday's Law"), "Walk me through solving an ECZ half-life decay curve question and a transformer turns-ratio problem."),
        NativeSyllabusTopic("g12-combsci-energy", "Grade 12", "Science", "Energy, Chemical Reactions & Human Nutrition", "Integrated Science Paper 1 & 2 essentials: work & power, rates of reaction, metals & rusting, and balanced human diet.", listOf("Work = Fd", "Rate of Reaction", "Galvanising", "Balanced Diet"), "Help me review the key formulas and tests tested in ECZ Grade 12 Science."),
        NativeSyllabusTopic("g12-eng-summary", "Grade 12", "English Language", "ECZ Paper 1 & 2 Composition, Summary & Rewrites", "Mastering 140-word prose summaries, structure rewrites (Inversion, Participles, Concession), and discursive essays.", listOf("Summary Writing", "Structure Rewrites", "Argumentative Essay", "Cloze Passage"), "Coach me on ECZ Grade 12 Paper 2 sentence rewrites and how to hit every summary point."),
        NativeSyllabusTopic("g12-lit-prose", "Grade 12", "Literature in English", "Characterisation, Themes & Context Essays", "Writing textual-evidence essays on prescribed novels and plays, dramatic irony, conflict, and character development.", listOf("Dramatic Irony", "Protagonist", "Thematic Analysis", "Textual Evidence"), "How do I weave short quotations into an ECZ Literature in English essay effectively?"),
        NativeSyllabusTopic("g12-civic-rights", "Grade 12", "Civic Education", "Human Rights, Elections & Development", "Zambian Bill of Rights, Electoral Commission of Zambia processes, anti-corruption, and sustainable development.", listOf("Bill of Rights", "Universal Suffrage", "Accountability", "Rule of Law"), "Help me prepare a clear essay outline on why separation of powers protects human rights in Zambia."),
        NativeSyllabusTopic("g12-hist-independence", "Grade 12", "History", "Federation of Rhodesia & Nyasaland and Zambian Independence", "Rise of African nationalism (ANC, ZANC, UNIP), Cha-Cha-Cha campaign, 1964 Independence, and post-colonial Southern Africa.", listOf("UNIP", "Cha-Cha-Cha", "1964 Independence", "Pan-Africanism"), "Outline the key stages leading from the 1953 Federation to Zambia's independence in October 1964."),
        NativeSyllabusTopic("g12-geo-mining", "Grade 12", "Geography", "Copperbelt Mining, Hydropower & Population", "Open-pit vs shaft copper mining, environmental conservation, Kafue Gorge & Kariba HEP, and rural-urban migration.", listOf("Copper Smelting", "HEP Generation", "Urbanisation", "Sustainable Forestry"), "Discuss the economic benefits and environmental challenges of copper mining on the Copperbelt."),
        NativeSyllabusTopic("g12-accounts-partnerships", "Grade 12", "Principles of Accounts", "Partnership Accounts & Manufacturing Accounts", "Appropriation accounts, partners' capital and current accounts, and manufacturing cost statements.", listOf("Partnership Agreement", "Interest on Capital", "Prime Cost", "Factory Overhead"), "How do I calculate residual profit to be shared among partners in a partnership profit and loss appropriation account?"),
        NativeSyllabusTopic("g12-comm-banking", "Grade 12", "Commerce", "Banking, Insurance, Advertising & Warehousing", "Bank of Zambia functions, mobile money & cheques, principles of insurance (indemnity, utmost good faith), and bonded warehouses.", listOf("Central Bank", "Utmost Good Faith", "Indemnity", "Bonded Warehouse"), "Explain the five core principles of insurance with everyday Zambian business examples."),
        NativeSyllabusTopic("g12-ict-python", "Grade 12", "Computer Studies", "Python Programming & Algorithms", "Variables, conditional statements (if/elif/else), loops (for/while), functions, and arrays in Python.", listOf("Iteration", "Conditional", "Function", "Array/List"), "Dr. Chisanga, how do I write a Python function to check if an ECZ exam score is a distinction or pass?"),
        NativeSyllabusTopic("g12-agric-livestock", "Grade 12", "Agricultural Science", "Livestock Husbandry, Farm Economics & Irrigation", "Dairy and beef cattle management, poultry nutrition, farm budgeting (gross margin), and drip vs furrow irrigation.", listOf("Gross Margin", "Ruminant Digestion", "Drip Irrigation", "Dipping"), "Compare the digestive system of a cow (ruminant) with that of a pig or chicken (non-ruminant)."),
        NativeSyllabusTopic("g12-re-ethics", "Grade 12", "Religious Education 2044", "Moral Choices, Marriage, Work & Social Justice", "Christian, Islamic, and Zambian traditional perspectives on family life, honesty at work, HIV/AIDS care, and peace-building.", listOf("Social Justice", "Integrity", "Reconciliation", "Tradition"), "Compare Zambian traditional and Christian teachings on marriage, family responsibility, and community support."),
        NativeSyllabusTopic("g12-zambian-lang-grammar", "Grade 12", "Zambian Languages", "Noun Classes, Concordial Agreement & Proverbs", "Bantu noun class prefixes (mu-/ba-, ci-/fi-, etc.), verb extensions, formal translation, and interpreting Zambian proverbs.", listOf("Noun Classes", "Concordial Agreement", "Proverbs", "Translation"), "Help me practice Bantu noun classes and concordial agreement with examples from Bemba or Nyanja."),
        NativeSyllabusTopic("alevel-math-calculus", "A-Level", "Pure Mathematics", "Advanced Integration & Differential Equations", "Integration by parts (∫ u dv/dx dx), substitution, partial fractions, and first-order separable differential equations.", listOf("Integration by Parts", "Separable Variables", "Integrating Factor", "General Solution"), "Dr. Kaluba, please coach me through solving the differential equation dy/dx = (x² + 1)(y - 2) step-by-step."),
        NativeSyllabusTopic("alevel-math-vectors", "A-Level", "Pure Mathematics", "Vectors in 3D & Scalar Product", "Vector equations of lines r = a + λb, scalar product a·b = |a||b|cosθ, perpendicular lines, and finding intersection points.", listOf("Direction Vector", "Scalar Product", "Position Vector", "Skew Lines"), "How do I determine if two vector lines in 3-dimensional space intersect, are parallel, or are skew?"),
        NativeSyllabusTopic("alevel-math-mechanics", "A-Level", "Mathematics (Mechanics)", "Kinematics with Variable Acceleration & Connected Particles", "Using calculus (v = ds/dt, a = dv/dt), Newton's second law on rough inclined planes with friction F ≤ μR, and pulley systems.", listOf("Friction F = μR", "Variable Acceleration", "Connected Particles", "Tension"), "Coach me on calculating the acceleration and tension of two masses connected by a light inextensible string over a smooth pulley on an inclined plane."),
        NativeSyllabusTopic("alevel-furthermath-complex", "A-Level", "Further Mathematics", "Complex Numbers, De Moivre's Theorem & Proof by Induction", "Argand diagrams, modulus-argument form r(cosθ + i sinθ), roots of unity, and mathematical induction proofs for series and matrices.", listOf("Argand Diagram", "De Moivre's Theorem", "Induction", "Roots of Unity"), "Walk me through finding all fourth roots of -16 using De Moivre's theorem."),
        NativeSyllabusTopic("alevel-chem-mechanisms", "A-Level", "Chemistry", "Organic Reaction Mechanisms (SN1, SN2 & Carbonyls)", "Curved arrow notation, nucleophilic substitution kinetics (SN1 vs SN2 in halogenoalkanes), electrophilic addition in alkenes, and optical isomerism.", listOf("Carbocation Intermediate", "SN1 vs SN2", "Nucleophilic Addition", "Chiral Centre"), "Dr. Tembo, explain why tertiary halogenoalkanes undergo SN1 substitution while primary ones undergo SN2."),
        NativeSyllabusTopic("alevel-chem-energetics", "A-Level", "Chemistry", "Chemical Energetics, Born-Haber Cycles & Gibbs Free Energy", "Lattice energy, Born-Haber cycles, hydration enthalpy, entropy changes (ΔS), and Gibbs Free Energy (ΔG = ΔH - TΔS) predicting feasibility.", listOf("Lattice Energy", "Born-Haber Cycle", "Entropy ΔS", "Gibbs Free Energy ΔG"), "Walk me through constructing a Born-Haber cycle for Magnesium Chloride (MgCl₂) to calculate its lattice energy."),
        NativeSyllabusTopic("alevel-phys-fields", "A-Level", "Physics", "Gravitational & Electric Fields and Potential", "Newton's Law of Gravitation, Coulomb's Law, gravitational potential Vg = -GM/r, electric potential Ve = Q/(4πε₀r), and equipotential surfaces.", listOf("Gravitational Potential", "Coulomb's Law", "Permittivity ε₀", "Escape Velocity"), "Prof. Sibanda, why is gravitational potential defined as zero at infinity and always negative closer to a mass?"),
        NativeSyllabusTopic("alevel-phys-quantum", "A-Level", "Physics", "Quantum Physics, Photoelectric Effect & Wave-Particle Duality", "Photon energy E = hf, Einstein's photoelectric equation hf = Φ + ½mv_max², de Broglie wavelength λ = h/p, and atomic line emission spectra.", listOf("Work Function Φ", "Threshold Frequency", "de Broglie Wavelength", "Stopping Potential"), "Explain how the photoelectric effect proves that electromagnetic radiation behaves as discrete quanta (photons)."),
        NativeSyllabusTopic("alevel-bio-respiration", "A-Level", "Biology", "Cellular Respiration & Chemiosmotic ATP Synthesis", "Glycolysis in cytoplasm, link reaction & Krebs cycle in mitochondrial matrix, electron transport chain, and proton motive force driving ATP synthase.", listOf("Krebs Cycle", "Oxidative Phosphorylation", "ATP Synthase", "Proton Gradient"), "Madam Kangwa, explain how the proton gradient across the inner mitochondrial membrane drives ATP synthesis via chemiosmosis."),
        NativeSyllabusTopic("alevel-bio-genetech", "A-Level", "Biology", "Recombinant DNA, PCR & Gene Technology", "Restriction enzymes, DNA ligase, reverse transcriptase, Taq polymerase in PCR cycles, gel electrophoresis, and genetic engineering applications.", listOf("PCR Denaturation/Annealing/Extension", "Restriction Endonuclease", "Gel Electrophoresis", "Plasmid Vector"), "Walk me through the three temperature stages of the Polymerase Chain Reaction (PCR) and why Taq polymerase is required."),
        NativeSyllabusTopic("alevel-cs-algorithms", "A-Level", "Computer Science", "Data Structures, Queues, Stacks & Big-O Notation", "Linear and circular queues, stacks (LIFO), binary search trees, hash tables, Dijkstra's shortest path algorithm, and Big-O time complexity.", listOf("Stack LIFO", "Queue FIFO", "Binary Tree", "Big-O O(n log n)"), "Dr. Chisanga, explain how a Stack operates using push and pop operations with a programming example."),
        NativeSyllabusTopic("alevel-econ-macro", "A-Level", "Economics", "Elasticity, Market Failure & Monetary Policy", "Price & income elasticity of demand, externalities and merit/demerit goods, AD/AS analysis, inflation, and central bank interest rates.", listOf("PED & YED", "Externalities", "Aggregate Demand", "Monetary Policy"), "Explain how positive and negative externalities cause market failure with diagrams."),
        NativeSyllabusTopic("alevel-acc-ratios", "A-Level", "Accounting", "Limited Company Statements, Cash Flows & Investment Ratios", "IAS 7 cash flow statements, marginal vs absorption costing, break-even analysis, ROCE, gearing, and P/E investment ratios.", listOf("IAS 7 Cash Flow", "Absorption Costing", "ROCE", "Break-Even Point"), "Walk me through calculating ROCE, current ratio, and operating cash flow for a limited company.", emptyList(), "LEGACY_REVIEW", "mulenga")
    ) + NativePrimaryCurriculumTopics.topics + NativePrimaryExpressiveArtsTopics.topics + NativePrimaryEnglishTopics.topics + NativePrimaryUpperTopics.topics + NativePrimaryLowerTopics.topics + NativeFormCurriculum.topics + NativeALevelCurriculum.topics

    fun subjectsFor(grade: String): List<String> {
        val topicSubjects = topics.filter { it.grade == grade }.map { it.subject }.filterNot { subject ->
            grade == "A-Level" && subject in setOf(
                "Pure Mathematics",
                "Mathematics (Mechanics)",
                "Mathematics (Statistics)",
                "Further Mathematics"
            )
        }
        val primarySubjects = NativePrimaryCurriculum.subjectsFor(grade)
        val aLevelSubjects = if (grade == "A-Level") NativeALevelPathways.subjectsFor() else emptyList()
        return (topicSubjects + primarySubjects + aLevelSubjects).distinct().sorted()
    }

    fun topicsFor(grade: String, subject: String): List<NativeSyllabusTopic> {
        if (grade == "A-Level" && subject == "Mathematics") {
            val mathematicsSubjects = setOf(
                "Pure Mathematics",
                "Mathematics (Mechanics)",
                "Mathematics (Statistics)",
                "Further Mathematics"
            )
            return topics.filter { it.grade == grade && it.subject in mathematicsSubjects }
        }
        return topics.filter { it.grade == grade && it.subject == subject }
    }

    fun tutorFor(subject: String, grade: String, explicitTutorId: String = ""): String = explicitTutorId.ifBlank { when {
        grade == "A-Level" && subject in setOf("Pure Mathematics", "Mathematics (Mechanics)", "Mathematics (Statistics)", "Further Mathematics") -> "kaluba"
        grade == "A-Level" && subject == "Physics" -> "sibanda"
        grade == "A-Level" && subject == "Chemistry" -> "tembo"
        grade == "A-Level" && subject == "Biology" -> "kangwa"
        grade == "A-Level" && subject == "Economics" -> "mulenga"
        grade == "A-Level" && subject == "Mathematics" -> "kaluba"
        grade == "A-Level" && subject in setOf("Textile Design and Technology", "Art and Design", "Design and Technology", "Food and Nutrition", "Hospitality Management") -> "njovu"
        grade == "A-Level" && subject == "Zambian Languages" -> "bwalya"
        grade == "A-Level" && subject == "Religious Studies" -> "mwila"
        grade == "A-Level" && subject in setOf("Physical Education", "Musical Art", "Civic Education") -> "janety"
        grade == "A-Level" && subject in setOf("Literature in Zambian Languages", "Literature in English") -> "mumba"
        grade == "A-Level" && subject in setOf("French Language and Literature", "English Language") -> "banda"
        grade == "A-Level" && subject == "History" -> "zulu"
        grade == "A-Level" && subject == "Geography" -> "ngandu"
        grade == "A-Level" && subject == "Computer Science" -> "chisanga"
        grade == "A-Level" && subject == "Agricultural Science" -> "sakala"
        grade == "A-Level" && subject == "Accounting" -> "mulenga"
        grade == "A-Level" && subject in setOf("Business Studies", "Travel and Tourism") -> "zimba"
        subject in setOf("Mathematics", "Mathematics I", "Mathematics II") -> "chanda"
        subject == "Additional Mathematics" -> "daka"
        subject == "Physics" -> "phiri"
        subject == "Biology" -> "mwansa"
        subject == "Chemistry" -> "lungu"
        subject == "Agricultural Science" -> "sakala"
        subject == "English Language" -> "banda"
        subject == "Mathematics and Science" -> "chanda"
        subject == "Zambian Languages" || subject == "Zambian Language" -> "bwalya"
        subject == "History" -> "zulu"
        subject == "Geography" -> "ngandu"
        subject == "Civic Education" || subject == "Physical Education" || subject == "Music" || subject == "Music Arts" -> "janety"
        subject == "Religious Education" || subject == "Religious Studies" -> "mwila"
        subject == "Literature in English" -> "mumba"
        subject in setOf("ICT", "Computer Science", "Computer Studies", "Computer Studies / ICT") -> "chisanga"
        subject in setOf("French", "French Language", "French Language and Literature", "Chinese") -> "banda"
        subject == "Literature in Zambian Languages" -> "mumba"
        subject in setOf("Textile Design and Technology", "Home Economics", "Home Economics and Hospitality") -> "njovu"
        subject == "Musical Art" -> "janety"
        subject in setOf("Religious Education 2044", "Religious Education 2046") -> "mwila"
        subject in setOf("Science", "Combined Science") -> "mwansa"
        subject == "Social Studies" -> "makungu"
        subject == "Commerce" || subject == "Economics" || subject == "Business Studies" || subject == "Travel and Tourism" -> "zimba"
        subject == "Principles of Accounts" || subject == "Accounting" -> "mulenga"
        subject == "Integrated Science" || subject == "Mathematics and Science" -> "mwansa"
        subject == "Creative and Technology Studies" -> "njovu"
        subject in setOf("Art and Design", "Design and Technology", "Design and Technology Studies", "Fashion and Fabrics", "Food and Nutrition", "Hospitality Management", "Expressive Arts", "Creative & Technology Studies", "Technology Studies") -> "njovu"
        else -> ""
    } }

    fun subjectStatus(grade: String, subject: String): String = when {
        subject == "Zambian Languages" && grade == "Grade 4" ->
            "CDC 2024 topic catalogue connected · 47 Grade 4 topics"
        subject == "Zambian Languages" && grade == "Grade 5" ->
            "CDC 2024 topic catalogue connected · 48 Grade 5 topics"
        subject == "Zambian Languages" && grade == "Grade 6" ->
            "CDC 2024 topic catalogue connected · 48 Grade 6 topics"
        subject == "English Language" && grade == "Grade 4" ->
            "CDC 2024 topic catalogue connected · 10 Grade 4 topics"
        subject == "English Language" && grade == "Grade 5" ->
            "CDC 2024 topic catalogue connected · 11 Grade 5 topics"
        subject == "English Language" && grade == "Grade 6" ->
            "CDC 2024 topic catalogue connected · 11 Grade 6 topics"
        subject == "Expressive Arts" && grade == "Grade 4" ->
            "CDC 2024 topic catalogue connected · 11 Grade 4 topics"
        subject == "Expressive Arts" && grade == "Grade 5" ->
            "CDC 2024 topic catalogue connected · 13 Grade 5 topics"
        subject == "Expressive Arts" && grade == "Grade 6" ->
            "CDC 2024 topic catalogue connected · 13 Grade 6 topics"
        subject == "Mathematics" && grade == "Grade 4" ->
            "CDC 2024 topic catalogue connected · 9 Grade 4 topics"
        subject == "Mathematics" && grade == "Grade 5" ->
            "CDC 2024 topic catalogue connected · 9 Grade 5 topics"
        subject == "Mathematics" && grade == "Grade 6" ->
            "CDC 2024 topic catalogue connected · 9 Grade 6 topics"
        subject == "Science" && grade == "Grade 4" ->
            "CDC 2024 topic catalogue connected · 3 Grade 4 topics"
        subject == "Science" && grade == "Grade 5" ->
            "CDC 2024 topic catalogue connected · 3 Grade 5 topics"
        subject == "Science" && grade == "Grade 6" ->
            "CDC 2024 topic catalogue connected · 3 Grade 6 topics"
        subject == "Social Studies" && grade == "Grade 4" ->
            "CDC 2024 topic catalogue connected · 3 Grade 4 topics"
        subject == "Social Studies" && grade == "Grade 5" ->
            "CDC 2024 topic catalogue connected · 3 Grade 5 topics"
        subject == "Social Studies" && grade == "Grade 6" ->
            "CDC 2024 topic catalogue connected · 3 Grade 6 topics"
        subject == "Technology Studies" && grade == "Grade 4" ->
            "CDC 2024 topic catalogue connected · 3 Grade 4 topics"
        subject == "Technology Studies" && grade == "Grade 5" ->
            "CDC 2024 topic catalogue connected · 3 Grade 5 topics"
        subject == "Technology Studies" && grade == "Grade 6" ->
            "CDC 2024 topic catalogue connected · 3 Grade 6 topics"
        subject == "Home Economics" && grade == "Grade 4" ->
            "CDC 2024 topic catalogue connected · 3 Grade 4 topics"
        subject == "Home Economics" && grade == "Grade 5" ->
            "CDC 2024 topic catalogue connected · 3 Grade 5 topics"
        subject == "Home Economics" && grade == "Grade 6" ->
            "CDC 2024 topic catalogue connected · 3 Grade 6 topics"
        subject == "English Language" && grade == "Grade 1" ->
            "CDC 2024 topic catalogue connected · 3 Grade 1 topics"
        subject == "English Language" && grade == "Grade 2" ->
            "CDC 2024 topic catalogue connected · 3 Grade 2 topics"
        subject == "English Language" && grade == "Grade 3" ->
            "CDC 2024 topic catalogue connected · 3 Grade 3 topics"
        subject == "Zambian Languages" && grade == "Grade 1" ->
            "CDC 2024 topic catalogue connected · 3 Grade 1 topics"
        subject == "Zambian Languages" && grade == "Grade 2" ->
            "CDC 2024 topic catalogue connected · 3 Grade 2 topics"
        subject == "Zambian Languages" && grade == "Grade 3" ->
            "CDC 2024 topic catalogue connected · 3 Grade 3 topics"
        subject == "Mathematics and Science" && grade == "Grade 1" ->
            "CDC 2024 topic catalogue connected · 3 Grade 1 topics"
        subject == "Mathematics and Science" && grade == "Grade 2" ->
            "CDC 2024 topic catalogue connected · 3 Grade 2 topics"
        subject == "Mathematics and Science" && grade == "Grade 3" ->
            "CDC 2024 topic catalogue connected · 3 Grade 3 topics"
        subject == "Creative and Technology Studies" && grade == "Grade 1" ->
            "CDC 2024 topic catalogue connected · 3 Grade 1 topics"
        subject == "Creative and Technology Studies" && grade == "Grade 2" ->
            "CDC 2024 topic catalogue connected · 3 Grade 2 topics"
        subject == "Creative and Technology Studies" && grade == "Grade 3" ->
            "CDC 2024 topic catalogue connected · 3 Grade 3 topics"
        NativePrimaryCurriculum.statusFor(grade, subject) == "OFFICIAL_SOURCE_FOUND" ->
            "Official CDC syllabus source located · grade-specific topic import pending"
        NativePrimaryCurriculum.statusFor(grade, subject) == "SOURCE_PENDING" ->
            "Official learning area · detailed topic pack awaiting verification"
        grade in setOf("Grade 8", "Grade 9", "Grade 10", "Grade 11") ->
            "CBC topic catalogue · scope checked against CDC syllabus"
        grade == "A-Level" && topicsFor(grade, subject).isNotEmpty() ->
            "A-Level topic pack · detailed Ministry syllabus review pending"
        grade == "A-Level" ->
            "Official A-Level subject · topic pack not yet connected"
        grade == "Grade 7" || grade == "Grade 12" ->
            "Legacy syllabus catalogue · transition review required"
        else -> "Syllabus content being prepared"
    }
}
