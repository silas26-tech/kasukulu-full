/**
 * Grade 12 ECZ School Certificate subject extensions.
 *
 * Subject coverage and examination focus are aligned to the ECZ 2025 School Certificate
 * Performance Analysis Report and the official School Certificate subject list.
 * These are structured teaching/revision topic entries, NOT a replacement for the complete
 * CDC Grade 10-12 subject syllabuses. Full topic-by-topic CDC cross-check remains necessary.
 */
import type { SyllabusTopic } from "./curriculum.ts";

type Row = {
  id: string;
  subject: string;
  title: string;
  summary: string;
  tutor: string;
  terms: string[];
};

const ROWS: Row[] = [
  {
    "id": "g12-art-history",
    "subject": "Art and Design",
    "title": "History of Art",
    "summary": "Study of major world art movements and the historical, cultural and social contexts that shaped visual art.",
    "tutor": "njovu",
    "terms": [
      "6010",
      "art movements",
      "visual culture"
    ]
  },
  {
    "id": "g12-art-zambian-history",
    "subject": "Art and Design",
    "title": "History of Zambian Art",
    "summary": "Explore Zambian art traditions and explain the materials, forms and cultural purposes of selected works.",
    "tutor": "njovu",
    "terms": [
      "6010",
      "Zambian art",
      "heritage"
    ]
  },
  {
    "id": "g12-art-paper-design",
    "subject": "Art and Design",
    "title": "Design on Paper",
    "summary": "Develop visual ideas using drawing, lettering, layout, composition, perspective and colour on paper.",
    "tutor": "njovu",
    "terms": [
      "6010",
      "composition",
      "perspective"
    ]
  },
  {
    "id": "g12-art-crafts",
    "subject": "Art and Design",
    "title": "Crafts and Craft Techniques",
    "summary": "Identify craft materials and processes, including basketry and sculpture, and explain their functions and safe production.",
    "tutor": "njovu",
    "terms": [
      "6010",
      "basketry",
      "sculpture"
    ]
  },
  {
    "id": "g12-art-observation",
    "subject": "Art and Design",
    "title": "Drawing and Painting from Observation",
    "summary": "Observe and record form, proportion, tone, texture, space and perspective in natural and man-made subjects.",
    "tutor": "njovu",
    "terms": [
      "6010",
      "observation",
      "proportion"
    ]
  },
  {
    "id": "g12-art-still-life",
    "subject": "Art and Design",
    "title": "Still Life Drawing",
    "summary": "Arrange and draw objects using proportion, composition, light, shade, tone and perspective.",
    "tutor": "njovu",
    "terms": [
      "6010",
      "still life",
      "tone"
    ]
  },
  {
    "id": "g12-art-figure",
    "subject": "Art and Design",
    "title": "Drawing or Painting from a Living Person",
    "summary": "Represent the human figure through observation of proportion, gesture, structure, posture and tonal values.",
    "tutor": "njovu",
    "terms": [
      "6010",
      "figure drawing",
      "gesture"
    ]
  },
  {
    "id": "g12-art-colour-enterprise",
    "subject": "Art and Design",
    "title": "Composition in Colour and Entrepreneurship",
    "summary": "Plan a themed colour composition and explain how art products can be developed, priced and marketed.",
    "tutor": "njovu",
    "terms": [
      "6010",
      "colour composition",
      "entrepreneurship"
    ]
  },
  {
    "id": "g12-music-listening",
    "subject": "Musical Arts Education",
    "title": "Critical Listening and Musical Analysis",
    "summary": "Listen to and analyse musical elements, styles, structures and performance choices using appropriate musical vocabulary.",
    "tutor": "njovu",
    "terms": [
      "6020",
      "critical listening",
      "musical elements"
    ]
  },
  {
    "id": "g12-music-composition",
    "subject": "Musical Arts Education",
    "title": "Generating and Developing Musical Ideas",
    "summary": "Create, develop and notate musical ideas using rhythm, melody, texture and form.",
    "tutor": "njovu",
    "terms": [
      "6020",
      "composition",
      "melody"
    ]
  },
  {
    "id": "g12-music-arranging",
    "subject": "Musical Arts Education",
    "title": "Arranging and Harmonising Music",
    "summary": "Arrange musical material for voices or instruments and apply suitable harmonic relationships.",
    "tutor": "njovu",
    "terms": [
      "6020",
      "arrangement",
      "harmony"
    ]
  },
  {
    "id": "g12-music-performance",
    "subject": "Musical Arts Education",
    "title": "Performance and Interpretation",
    "summary": "Prepare and present a musical performance with attention to technique, expression, ensemble skills and evaluation.",
    "tutor": "njovu",
    "terms": [
      "6020",
      "performance",
      "interpretation"
    ]
  },
  {
    "id": "g12-dt-design-process",
    "subject": "Design and Technology",
    "title": "Design Briefs and the Design Process",
    "summary": "Analyse a need, write a design brief, research alternatives, develop ideas and evaluate a proposed solution.",
    "tutor": "njovu",
    "terms": [
      "6045",
      "design brief",
      "evaluation"
    ]
  },
  {
    "id": "g12-dt-graphics",
    "subject": "Design and Technology",
    "title": "Technical Drawing and Communication",
    "summary": "Communicate design ideas using appropriate sketches, working drawings, dimensions and graphical conventions.",
    "tutor": "njovu",
    "terms": [
      "6045",
      "technical drawing",
      "dimensions"
    ]
  },
  {
    "id": "g12-dt-materials",
    "subject": "Design and Technology",
    "title": "Materials, Components and Processes",
    "summary": "Select and justify materials, components, tools and manufacturing processes for a designed product.",
    "tutor": "njovu",
    "terms": [
      "6045",
      "materials",
      "manufacturing"
    ]
  },
  {
    "id": "g12-dt-workshop",
    "subject": "Design and Technology",
    "title": "Workshop Practice, Safety and Product Evaluation",
    "summary": "Apply safe workshop practice, use tools appropriately and test a finished product against design criteria.",
    "tutor": "njovu",
    "terms": [
      "6045",
      "workshop safety",
      "product testing"
    ]
  },
  {
    "id": "g12-fashion-fibres",
    "subject": "Fashion and Fabrics",
    "title": "Textile Fibres and Fabric Properties",
    "summary": "Identify natural and manufactured fibres and relate fabric properties to clothing and household uses.",
    "tutor": "njovu",
    "terms": [
      "6050",
      "fibres",
      "fabric properties"
    ]
  },
  {
    "id": "g12-fashion-pattern",
    "subject": "Fashion and Fabrics",
    "title": "Pattern Drafting and Garment Construction",
    "summary": "Take body measurements, interpret patterns and apply accurate cutting and garment construction methods.",
    "tutor": "njovu",
    "terms": [
      "6050",
      "pattern drafting",
      "measurements"
    ]
  },
  {
    "id": "g12-fashion-stitches",
    "subject": "Fashion and Fabrics",
    "title": "Stitches, Seams and Finishing Techniques",
    "summary": "Select and apply hand and machine stitches, seams, fastenings and suitable garment finishes.",
    "tutor": "njovu",
    "terms": [
      "6050",
      "stitches",
      "seams"
    ]
  },
  {
    "id": "g12-fashion-design",
    "subject": "Fashion and Fabrics",
    "title": "Fashion Design, Textiles and Product Evaluation",
    "summary": "Develop a clothing design, choose suitable fabrics and evaluate fit, quality, cost and finish.",
    "tutor": "njovu",
    "terms": [
      "6050",
      "fashion design",
      "quality control"
    ]
  },
  {
    "id": "g12-food-nutrients",
    "subject": "Food and Nutrition",
    "title": "Nutrients, Digestion and Balanced Diets",
    "summary": "Explain the functions and sources of nutrients, dietary needs and the effects of nutritional deficiencies.",
    "tutor": "njovu",
    "terms": [
      "6065",
      "nutrients",
      "balanced diet"
    ]
  },
  {
    "id": "g12-food-meal",
    "subject": "Food and Nutrition",
    "title": "Meal Planning and Special Dietary Needs",
    "summary": "Plan balanced meals for people at different stages of life and for specific dietary requirements.",
    "tutor": "njovu",
    "terms": [
      "6065",
      "meal planning",
      "dietary needs"
    ]
  },
  {
    "id": "g12-food-preparation",
    "subject": "Food and Nutrition",
    "title": "Food Preparation and Cooking Methods",
    "summary": "Apply suitable food preparation and cooking methods while considering hygiene, texture, flavour and nutrient retention.",
    "tutor": "njovu",
    "terms": [
      "6065",
      "cooking methods",
      "food hygiene"
    ]
  },
  {
    "id": "g12-food-preservation",
    "subject": "Food and Nutrition",
    "title": "Food Storage, Preservation and Safety",
    "summary": "Explain food spoilage, safe storage, preservation methods and prevention of food-borne illness.",
    "tutor": "njovu",
    "terms": [
      "6065",
      "preservation",
      "food safety"
    ]
  },
  {
    "id": "g12-home-resources",
    "subject": "Home Management",
    "title": "Management of Household Resources",
    "summary": "Plan and manage household time, money, energy and other resources to meet family needs.",
    "tutor": "njovu",
    "terms": [
      "6075",
      "household resources",
      "budgeting"
    ]
  },
  {
    "id": "g12-home-hygiene",
    "subject": "Home Management",
    "title": "Home Hygiene, Sanitation and Safety",
    "summary": "Apply principles of cleanliness, sanitation, accident prevention and safe household practices.",
    "tutor": "njovu",
    "terms": [
      "6075",
      "sanitation",
      "home safety"
    ]
  },
  {
    "id": "g12-home-family",
    "subject": "Home Management",
    "title": "Family Relationships and Family Well-being",
    "summary": "Examine family roles, communication, care responsibilities and factors that support family well-being.",
    "tutor": "njovu",
    "terms": [
      "6075",
      "family",
      "well-being"
    ]
  },
  {
    "id": "g12-home-consumer",
    "subject": "Home Management",
    "title": "Consumer Education and Household Budgeting",
    "summary": "Compare goods and services, interpret consumer information and prepare a realistic household budget.",
    "tutor": "njovu",
    "terms": [
      "6075",
      "consumer education",
      "budget"
    ]
  },
  {
    "id": "g12-pe-fitness",
    "subject": "Physical Education",
    "title": "Physical Fitness and Health-Related Exercise",
    "summary": "Explain components of fitness and plan safe activities to develop strength, endurance, flexibility and coordination.",
    "tutor": "janety",
    "terms": [
      "6080",
      "physical fitness",
      "exercise"
    ]
  },
  {
    "id": "g12-pe-skills",
    "subject": "Physical Education",
    "title": "Sports Skills, Tactics and Performance",
    "summary": "Apply fundamental and advanced skills, tactics and decision-making in selected sports activities.",
    "tutor": "janety",
    "terms": [
      "6080",
      "sports skills",
      "tactics"
    ]
  },
  {
    "id": "g12-pe-rules",
    "subject": "Physical Education",
    "title": "Rules, Officiating and Organisation of Sport",
    "summary": "Interpret rules, apply officiating signals and explain the organisation of sporting events and competitions.",
    "tutor": "janety",
    "terms": [
      "6080",
      "rules",
      "officiating"
    ]
  },
  {
    "id": "g12-pe-training",
    "subject": "Physical Education",
    "title": "Training Principles, Safety and Evaluation",
    "summary": "Use training principles, warm-up, cool-down and performance evaluation to support safe participation.",
    "tutor": "janety",
    "terms": [
      "6080",
      "training principles",
      "injury prevention"
    ]
  },
  {
    "id": "g12-french-comprehension",
    "subject": "French",
    "title": "Reading and Listening Comprehension",
    "summary": "Understand written and spoken French in everyday and school contexts and identify main ideas and details.",
    "tutor": "banda",
    "terms": [
      "3016",
      "compréhension",
      "vocabulary"
    ]
  },
  {
    "id": "g12-french-grammar",
    "subject": "French",
    "title": "French Grammar and Language Use",
    "summary": "Apply grammatical structures, verb forms, pronouns, articles, agreement and sentence patterns accurately.",
    "tutor": "banda",
    "terms": [
      "3016",
      "grammar",
      "verb forms"
    ]
  },
  {
    "id": "g12-french-writing",
    "subject": "French",
    "title": "Functional and Continuous Writing",
    "summary": "Write appropriate letters, narratives, descriptions and other texts for a stated audience and purpose.",
    "tutor": "banda",
    "terms": [
      "3016",
      "composition",
      "functional writing"
    ]
  },
  {
    "id": "g12-french-translation",
    "subject": "French",
    "title": "Translation and Communication",
    "summary": "Translate short passages between French and English and communicate meaning accurately in context.",
    "tutor": "banda",
    "terms": [
      "3016",
      "translation",
      "communication"
    ]
  },
  {
    "id": "g12-chinese-comprehension",
    "subject": "Chinese",
    "title": "Chinese Reading and Listening Comprehension",
    "summary": "Understand familiar written and spoken Chinese and identify key information, meaning and context.",
    "tutor": "banda",
    "terms": [
      "Chinese",
      "comprehension",
      "vocabulary"
    ]
  },
  {
    "id": "g12-chinese-language-use",
    "subject": "Chinese",
    "title": "Chinese Vocabulary and Language Structures",
    "summary": "Use taught vocabulary, sentence patterns and grammatical structures accurately in context.",
    "tutor": "banda",
    "terms": [
      "Chinese",
      "vocabulary",
      "sentence patterns"
    ]
  },
  {
    "id": "g12-chinese-writing",
    "subject": "Chinese",
    "title": "Chinese Writing and Composition",
    "summary": "Produce short written texts for familiar purposes using appropriate characters, word order and punctuation.",
    "tutor": "banda",
    "terms": [
      "Chinese",
      "characters",
      "composition"
    ]
  },
  {
    "id": "g12-chinese-communication",
    "subject": "Chinese",
    "title": "Practical Chinese Communication",
    "summary": "Use appropriate expressions in everyday exchanges and interpret information in familiar situations.",
    "tutor": "banda",
    "terms": [
      "Chinese",
      "dialogue",
      "communication"
    ]
  },
  {
    "id": "g12-icibemba-language",
    "subject": "Icibemba",
    "title": "Icibemba Language Skills",
    "summary": "Develop comprehension, vocabulary, grammar and accurate expression in Icibemba for School Certificate tasks.",
    "tutor": "bwalya",
    "terms": [
      "Icibemba",
      "comprehension",
      "grammar"
    ]
  },
  {
    "id": "g12-icibemba-literature",
    "subject": "Icibemba",
    "title": "Icibemba Composition and Language Analysis",
    "summary": "Interpret texts and produce structured written responses using appropriate Icibemba language conventions.",
    "tutor": "bwalya",
    "terms": [
      "Icibemba",
      "composition",
      "text analysis"
    ]
  },
  {
    "id": "g12-cinyanja-language",
    "subject": "Cinyanja",
    "title": "Cinyanja Language Skills",
    "summary": "Develop comprehension, vocabulary, grammar and accurate expression in Cinyanja for School Certificate tasks.",
    "tutor": "bwalya",
    "terms": [
      "Cinyanja",
      "comprehension",
      "grammar"
    ]
  },
  {
    "id": "g12-cinyanja-literature",
    "subject": "Cinyanja",
    "title": "Cinyanja Composition and Language Analysis",
    "summary": "Interpret texts and produce structured written responses using appropriate Cinyanja language conventions.",
    "tutor": "bwalya",
    "terms": [
      "Cinyanja",
      "composition",
      "text analysis"
    ]
  },
  {
    "id": "g12-chitonga-language",
    "subject": "Chitonga",
    "title": "Chitonga Language Skills",
    "summary": "Develop comprehension, vocabulary, grammar and accurate expression in Chitonga for School Certificate tasks.",
    "tutor": "bwalya",
    "terms": [
      "Chitonga",
      "comprehension",
      "grammar"
    ]
  },
  {
    "id": "g12-chitonga-literature",
    "subject": "Chitonga",
    "title": "Chitonga Composition and Language Analysis",
    "summary": "Interpret texts and produce structured written responses using appropriate Chitonga language conventions.",
    "tutor": "bwalya",
    "terms": [
      "Chitonga",
      "composition",
      "text analysis"
    ]
  },
  {
    "id": "g12-silozi-language",
    "subject": "Silozi",
    "title": "Silozi Language Skills",
    "summary": "Develop comprehension, vocabulary, grammar and accurate expression in Silozi for School Certificate tasks.",
    "tutor": "bwalya",
    "terms": [
      "Silozi",
      "comprehension",
      "grammar"
    ]
  },
  {
    "id": "g12-silozi-literature",
    "subject": "Silozi",
    "title": "Silozi Composition and Language Analysis",
    "summary": "Interpret texts and produce structured written responses using appropriate Silozi language conventions.",
    "tutor": "bwalya",
    "terms": [
      "Silozi",
      "composition",
      "text analysis"
    ]
  },
  {
    "id": "g12-lunda-language",
    "subject": "Lunda",
    "title": "Lunda Language Skills",
    "summary": "Develop comprehension, vocabulary, grammar and accurate expression in Lunda for School Certificate tasks.",
    "tutor": "bwalya",
    "terms": [
      "Lunda",
      "comprehension",
      "grammar"
    ]
  },
  {
    "id": "g12-lunda-literature",
    "subject": "Lunda",
    "title": "Lunda Composition and Language Analysis",
    "summary": "Interpret texts and produce structured written responses using appropriate Lunda language conventions.",
    "tutor": "bwalya",
    "terms": [
      "Lunda",
      "composition",
      "text analysis"
    ]
  },
  {
    "id": "g12-luvale-language",
    "subject": "Luvale",
    "title": "Luvale Language Skills",
    "summary": "Develop comprehension, vocabulary, grammar and accurate expression in Luvale for School Certificate tasks.",
    "tutor": "bwalya",
    "terms": [
      "Luvale",
      "comprehension",
      "grammar"
    ]
  },
  {
    "id": "g12-luvale-literature",
    "subject": "Luvale",
    "title": "Luvale Composition and Language Analysis",
    "summary": "Interpret texts and produce structured written responses using appropriate Luvale language conventions.",
    "tutor": "bwalya",
    "terms": [
      "Luvale",
      "composition",
      "text analysis"
    ]
  },
  {
    "id": "g12-kiikaonde-language",
    "subject": "Kiikaonde",
    "title": "Kiikaonde Language Skills",
    "summary": "Develop comprehension, vocabulary, grammar and accurate expression in Kiikaonde for School Certificate tasks.",
    "tutor": "bwalya",
    "terms": [
      "Kiikaonde",
      "comprehension",
      "grammar"
    ]
  },
  {
    "id": "g12-kiikaonde-literature",
    "subject": "Kiikaonde",
    "title": "Kiikaonde Composition and Language Analysis",
    "summary": "Interpret texts and produce structured written responses using appropriate Kiikaonde language conventions.",
    "tutor": "bwalya",
    "terms": [
      "Kiikaonde",
      "composition",
      "text analysis"
    ]
  },
  {
    "id": "g12-re2046-biblical",
    "subject": "Religious Education 2046",
    "title": "Biblical Knowledge and Interpretation",
    "summary": "Interpret selected biblical passages, narrate relevant events and explain religious and moral teachings.",
    "tutor": "mwila",
    "terms": [
      "2046",
      "Bible",
      "interpretation"
    ]
  },
  {
    "id": "g12-re2046-application",
    "subject": "Religious Education 2046",
    "title": "Christian Ethics and Application to Life",
    "summary": "Apply Christian teachings to moral choices, family life, work, justice and contemporary social issues.",
    "tutor": "mwila",
    "terms": [
      "2046",
      "Christian ethics",
      "application"
    ]
  },
  {
    "id": "g12-re2044-religions",
    "subject": "Religious Education 2044",
    "title": "Religious Beliefs, Practices and Values",
    "summary": "Describe and compare religious beliefs, practices and values, using accurate examples and respectful analysis.",
    "tutor": "mwila",
    "terms": [
      "2044",
      "religious traditions",
      "beliefs"
    ]
  },
  {
    "id": "g12-re2044-society",
    "subject": "Religious Education 2044",
    "title": "Religion, Community and Social Responsibility",
    "summary": "Explain how religious values relate to family, community responsibilities, peace and social well-being.",
    "tutor": "mwila",
    "terms": [
      "2044",
      "community",
      "social responsibility"
    ]
  },
  {
    id: "g12-math-trigonometry",
    subject: "Mathematics",
    title: "Trigonometry, Bearings and Three-Dimensional Problems",
    summary: "Apply trigonometric ratios, sine and cosine rules, area of triangles, bearings and angles of elevation or depression to multi-step problems. Draw and label diagrams before selecting a method.",
    tutor: "chanda",
    terms: ["sine rule","cosine rule","bearing","elevation","depression"],
  },
  {
    id: "g12-math-transformations",
    subject: "Mathematics",
    title: "Geometrical Transformations and Invariant Properties",
    summary: "Describe and perform reflections, rotations, translations and enlargements on coordinate grids. Use transformation matrices where appropriate and identify centres, axes, scale factors and invariant properties.",
    tutor: "chanda",
    terms: ["reflection","rotation","translation","enlargement","invariant"],
  },
  {
    id: "g12-math-calculus",
    subject: "Mathematics",
    title: "Differentiation, Gradients and Equations of Tangents and Normals",
    summary: "Differentiate polynomial functions, interpret derivatives as gradients, and determine equations of tangents and normals at specified points. Connect algebraic working to curve sketches.",
    tutor: "chanda",
    terms: ["derivative","gradient","tangent","normal","stationary point"],
  },
  {
    id: "g12-math-statistics",
    subject: "Mathematics",
    title: "Statistics, Cumulative Frequency and Data Interpretation",
    summary: "Organise and represent grouped data, calculate and interpret measures of central tendency and spread, and read cumulative-frequency graphs to estimate medians, quartiles and interquartile range.",
    tutor: "chanda",
    terms: ["mean","median","quartile","cumulative frequency","interquartile range"],
  },
  {
    id: "g12-math-mensuration",
    subject: "Mathematics",
    title: "Mensuration, Surface Area and Volume",
    summary: "Select and apply formulae for perimeter, area, surface area and volume of plane and solid shapes. Convert units carefully and solve compound-shape and practical measurement problems.",
    tutor: "chanda",
    terms: ["mensuration","surface area","volume","compound shape","unit conversion"],
  },
  {
    id: "g12-math-progression",
    subject: "Mathematics",
    title: "Geometric Progressions and Sum to Infinity",
    summary: "Identify a geometric sequence, determine its common ratio, find the nth term and finite sums, and apply the condition for a convergent series before calculating a sum to infinity.",
    tutor: "chanda",
    terms: ["geometric progression","common ratio","nth term","convergence","sum to infinity"],
  },
  {
    id: "g12-eng-functional-writing",
    subject: "English Language",
    title: "Functional Writing: Reports, Letters, Notices and Speeches",
    summary: "Choose the correct format, register and structure for a given audience and purpose. Practise report headings and subheadings, third-person narration, formal tone, logical paragraphs and practical recommendations.",
    tutor: "banda",
    terms: ["audience","purpose","register","report format","formal tone"],
  },
  {
    id: "g12-eng-comprehension",
    subject: "English Language",
    title: "Reading Comprehension, Inference and Vocabulary in Context",
    summary: "Read passages closely, identify explicit information, infer meaning, interpret figurative language and explain vocabulary from context. Support each answer with the relevant detail rather than copying unrelated sentences.",
    tutor: "banda",
    terms: ["comprehension","inference","figurative language","context clues","evidence"],
  },
  {
    id: "g12-eng-summary-writing",
    subject: "English Language",
    title: "Summary Writing: Selecting, Combining and Condensing Points",
    summary: "Identify relevant points from a passage, avoid repetition, combine related ideas and express them concisely in original wording. Follow the question's focus and stated word limit, then check grammar and accuracy.",
    tutor: "banda",
    terms: ["summary points","paraphrase","conciseness","word limit","relevance"],
  },
  {
    id: "g12-eng-grammar",
    subject: "English Language",
    title: "Grammar, Sentence Structure and Language Accuracy",
    summary: "Apply parts of speech, agreement, tense consistency, punctuation, clauses and sentence patterns. Edit common errors and construct clear, varied sentences suited to formal and informal contexts.",
    tutor: "banda",
    terms: ["subject-verb agreement","tense","clause","punctuation","syntax"],
  },
  {
    id: "g12-eng-transformations",
    subject: "English Language",
    title: "Sentence Transformation and Structural Rewrites",
    summary: "Rewrite sentences while preserving meaning, using active and passive voice, direct and reported speech, conditionals, conjunctions, inversion and other taught structures. Check that the rewritten sentence remains grammatical.",
    tutor: "banda",
    terms: ["active voice","passive voice","reported speech","inversion","transformation"],
  },
  {
    id: "g12-chem-electrochemical-cells",
    subject: "Chemistry",
    title: "Electrochemical Cells: Cell Reactions and Electron Flow",
    summary: "Compare simple electrochemical cells with electrolytic cells, identify the anode and cathode in each, trace electron flow through the external circuit and ion movement in the electrolyte, and explain oxidation and reduction at the electrodes.",
    tutor: "lungu",
    terms: ["electrochemical cell","electrolytic cell","anode","cathode","electron flow","oxidation","reduction","electrolyte"],
  },
  {
    id: "g12-chem-reactions",
    subject: "Chemistry",
    title: "Chemical Reactions, Equations and Reaction Rates",
    summary: "Classify precipitation, neutralisation, redox and decomposition reactions; write balanced equations; identify reaction conditions; and explain how temperature, concentration, surface area and catalysts affect reaction rate.",
    tutor: "lungu",
    terms: ["precipitation","neutralisation","redox","catalyst","rate of reaction"],
  },
  {
    id: "g12-chem-acids",
    subject: "Chemistry",
    title: "Acids, Bases, Salts and Salt Preparation",
    summary: "Describe acid and base properties, use indicators and the pH scale, explain neutralisation, and select suitable methods for preparing soluble and insoluble salts. Write word, symbol and ionic equations.",
    tutor: "lungu",
    terms: ["acid","alkali","pH","neutralisation","salt preparation"],
  },
  {
    id: "g12-chem-chromatography",
    subject: "Chemistry",
    title: "Separation Techniques and Chromatography",
    summary: "Choose suitable physical separation methods and explain paper chromatography using solvent, stationary phase, solvent front and Rf value. Interpret chromatograms and understand why locating agents may be needed for colourless substances.",
    tutor: "lungu",
    terms: ["chromatography","solvent front","stationary phase","Rf value","locating agent"],
  },
  {
    id: "g12-chem-diffusion",
    subject: "Chemistry",
    title: "Particle Theory, Diffusion and Brownian Motion",
    summary: "Use the particle model to explain states of matter, diffusion and Brownian motion. Relate particle movement to temperature and concentration differences and interpret simple observations or diagrams.",
    tutor: "lungu",
    terms: ["particle theory","diffusion","Brownian motion","kinetic energy","concentration gradient"],
  },
  {
    id: "g12-chem-atomic-bonding",
    subject: "Chemistry",
    title: "Atomic Structure, Periodicity and Chemical Bonding",
    summary: "Describe atomic structure using protons, neutrons and electrons, interpret electronic arrangements, relate periodic-table position to properties, and compare ionic, covalent and metallic bonding with appropriate diagrams.",
    tutor: "lungu",
    terms: ["proton","neutron","electron arrangement","ionic bonding","covalent bonding"],
  },
  {
    id: "g12-phys-measurement",
    subject: "Physics",
    title: "Physical Quantities, Measurement and Experimental Uncertainty",
    summary: "Use SI units and appropriate measuring instruments, including metre rules, vernier callipers and micrometer screw gauges. Record readings with suitable precision, estimate uncertainty and distinguish accuracy from precision.",
    tutor: "phiri",
    terms: ["SI units","micrometer screw gauge","vernier callipers","precision","uncertainty"],
  },
  {
    id: "g12-phys-motion",
    subject: "Physics",
    title: "Motion, Forces, Momentum and Newton's Laws",
    summary: "Interpret distance-time and velocity-time graphs, calculate speed and acceleration, apply Newton's laws and relate force to momentum changes. Show substitutions, units and direction clearly in calculations.",
    tutor: "phiri",
    terms: ["velocity","acceleration","Newton's laws","momentum","resultant force"],
  },
  {
    id: "g12-phys-machines",
    subject: "Physics",
    title: "Simple Machines, Work, Energy and Power",
    summary: "Explain levers, pulleys and other simple machines; calculate mechanical advantage, velocity ratio and efficiency; and apply work, energy and power relationships to practical systems.",
    tutor: "phiri",
    terms: ["mechanical advantage","velocity ratio","efficiency","work","power"],
  },
  {
    id: "g12-phys-waves",
    subject: "Physics",
    title: "Wave Motion, Sound and Ultrasonic Applications",
    summary: "Describe transverse and longitudinal waves, use the wave equation, and explain reflection, refraction and sound propagation. Apply echo and ultrasonic principles to distance measurement and practical uses.",
    tutor: "phiri",
    terms: ["wavelength","frequency","amplitude","ultrasound","echo"],
  },
  {
    id: "g12-phys-heat",
    subject: "Physics",
    title: "Heat Transfer, Thermal Expansion and Experimental Analysis",
    summary: "Explain conduction, convection and radiation, distinguish heat from temperature, and solve basic thermal calculations. Interpret heating and cooling observations and evaluate simple heat experiments.",
    tutor: "phiri",
    terms: ["conduction","convection","radiation","thermal expansion","specific heat capacity"],
  },
];

const COMPLETION_ROWS: Row[] = [
  { id: "g12-addmath-1", subject: "Additional Mathematics", title: "Functions and Composite Functions", summary: "Work with domains, ranges, composite and inverse functions, using correct notation and checking restrictions.", tutor: "chanda", terms: ["4030","domain","range","composite function","inverse"] },
  { id: "g12-addmath-2", subject: "Additional Mathematics", title: "Exponential and Logarithmic Functions", summary: "Apply index and logarithm laws to solve equations and interpret exponential and logarithmic graphs.", tutor: "chanda", terms: ["4030","indices","logarithm","exponential"] },
  { id: "g12-addmath-3", subject: "Additional Mathematics", title: "Differentiation and Applications", summary: "Differentiate standard functions and apply derivatives to gradients, stationary points, rates of change and optimisation.", tutor: "chanda", terms: ["4030","derivative","gradient","stationary point"] },
  { id: "g12-addmath-4", subject: "Additional Mathematics", title: "Vectors and Geometrical Applications", summary: "Use vector operations and position vectors to solve geometrical problems involving magnitude, direction and collinearity.", tutor: "chanda", terms: ["4030","vector","magnitude","position vector"] },
  { id: "g12-addmath-5", subject: "Additional Mathematics", title: "Radians and Trigonometric Equations", summary: "Apply radian measure, identities, graphs and trigonometric equations, giving exact values where appropriate.", tutor: "chanda", terms: ["4030","radian","identity","trigonometric equation"] },
  { id: "g12-addmath-6", subject: "Additional Mathematics", title: "Probability and Statistical Reasoning", summary: "Apply probability rules and prescribed distributions, interpret results and justify conclusions from data.", tutor: "chanda", terms: ["4030","probability","distribution","variance"] },
  { id: "g12-agri-1", subject: "Agricultural Science", title: "Soil Formation, Properties and Fertility", summary: "Explain soil profiles, texture, structure, pH and drainage; relate soil properties to crop growth and soil conservation.", tutor: "ngandu", terms: ["5037","soil profile","soil texture","soil pH","fertility"] },
  { id: "g12-agri-2", subject: "Agricultural Science", title: "Crop Production and Protection", summary: "Plan crop production from seed selection and land preparation to planting, weed control, pest management, harvesting and storage.", tutor: "ngandu", terms: ["5037","germination","spacing","pest control","harvesting"] },
  { id: "g12-agri-3", subject: "Agricultural Science", title: "Livestock Nutrition, Breeding and Health", summary: "Explain feeding, breeding, housing, disease prevention and welfare in common livestock production systems.", tutor: "ngandu", terms: ["5037","ration","breeding","vaccination","biosecurity"] },
  { id: "g12-agri-4", subject: "Agricultural Science", title: "Farm Records and Agricultural Economics", summary: "Prepare farm records and budgets, calculate costs and returns, and compare farm enterprise and marketing choices.", tutor: "ngandu", terms: ["5037","gross margin","farm budget","records","marketing"] },
  { id: "g12-agri-5", subject: "Agricultural Science", title: "Irrigation and Sustainable Agriculture", summary: "Explain irrigation, water management, farm mechanisation and conservation practices for sustainable production.", tutor: "ngandu", terms: ["5037","irrigation","mechanisation","water management","conservation agriculture"] },
  { id: "g12-geo-1", subject: "Geography", title: "Mapwork, Scale and Relief Interpretation", summary: "Use scale, grid references, bearings and contours to interpret topographical maps and support answers with map evidence.", tutor: "ngandu", terms: ["2218","scale","bearing","grid reference","contour"] },
  { id: "g12-geo-2", subject: "Geography", title: "Weather and Climate", summary: "Interpret weather instruments and climate graphs; explain temperature, rainfall, pressure and factors influencing Zambia's climate.", tutor: "ngandu", terms: ["2218","climate graph","rainfall","pressure","wind"] },
  { id: "g12-geo-3", subject: "Geography", title: "Geomorphological Processes and Landforms", summary: "Explain weathering, mass movement, erosion, transportation and deposition, linking processes to landforms with labelled diagrams.", tutor: "ngandu", terms: ["2218","weathering","erosion","deposition","mass movement"] },
  { id: "g12-geo-4", subject: "Geography", title: "Population, Settlement and Urbanisation", summary: "Interpret population data and explain migration, urban growth, settlement challenges and planning responses in Zambia.", tutor: "ngandu", terms: ["2218","population density","migration","urbanisation","settlement"] },
  { id: "g12-geo-5", subject: "Geography", title: "Economic Activities and Environmental Management", summary: "Assess agriculture, mining, energy, transport and tourism, including their environmental impacts and sustainable management.", tutor: "ngandu", terms: ["2218","mining","hydropower","land use","sustainability"] },
  { id: "g12-history-1", subject: "History", title: "Historical Sources, Evidence and Chronology", summary: "Assess primary and secondary sources for reliability and bias, construct timelines and support conclusions with evidence.", tutor: "banda", terms: ["2167","primary source","secondary source","chronology","bias"] },
  { id: "g12-history-2", subject: "History", title: "Colonial Rule, Resistance and Nationalism", summary: "Explain colonial expansion, African resistance and the growth of nationalist movements using accurate examples and chronology.", tutor: "banda", terms: ["2167","colonialism","resistance","nationalism","indirect rule"] },
  { id: "g12-history-3", subject: "History", title: "Central African Federation and Independence", summary: "Examine the Federation, opposition to it and political developments leading to Zambia's independence in 1964.", tutor: "banda", terms: ["2167","Federation","Northern Rhodesia","UNIP","independence"] },
  { id: "g12-history-4", subject: "History", title: "Zambia after Independence", summary: "Trace major political and constitutional developments after independence and assess social and economic policies.", tutor: "banda", terms: ["2167","constitution","one-party state","multiparty politics","development"] },
  { id: "g12-history-5", subject: "History", title: "World Conflicts and Decolonisation", summary: "Explain causes and consequences of selected twentieth-century conflicts and the impact of international relations on Africa.", tutor: "banda", terms: ["2167","World War","Cold War","United Nations","decolonisation"] },
  { id: "g12-poa-1", subject: "Principles of Accounts", title: "Books of Original Entry and Ledger Accounts", summary: "Record transactions in subsidiary books, post to ledger accounts and balance accounts using double entry.", tutor: "mulenga", terms: ["7110","source document","journal","ledger","double entry"] },
  { id: "g12-poa-2", subject: "Principles of Accounts", title: "Trial Balance and Correction of Errors", summary: "Prepare trial balances, identify errors that affect or do not affect agreement and correct them through journal entries.", tutor: "mulenga", terms: ["7110","trial balance","error of omission","error of principle","suspense account"] },
  { id: "g12-poa-3", subject: "Principles of Accounts", title: "Financial Statements for Sole Traders", summary: "Prepare income statements and statements of financial position from trial balances and adjustments, showing clear workings.", tutor: "mulenga", terms: ["7110","income statement","financial position","depreciation","accrual"] },
  { id: "g12-poa-4", subject: "Principles of Accounts", title: "Control Accounts and Bank Reconciliation", summary: "Prepare control accounts and bank reconciliation statements, investigate differences and handle incomplete records.", tutor: "mulenga", terms: ["7110","control account","bank reconciliation","cash book","incomplete records"] },
  { id: "g12-poa-5", subject: "Principles of Accounts", title: "Partnership and Company Accounts", summary: "Account for profit appropriation, partners' capital and current accounts, and basic company financial information.", tutor: "mulenga", terms: ["7110","appropriation account","capital account","current account","dividend"] },
  { id: "g12-poa-6", subject: "Principles of Accounts", title: "Costing, Budgets and Ratios", summary: "Classify costs, prepare simple cost statements and budgets, and calculate and interpret key accounting ratios.", tutor: "mulenga", terms: ["7110","fixed cost","variable cost","budget","current ratio"] },
  { id: "g12-commerce-1", subject: "Commerce", title: "Home Trade and Distribution", summary: "Explain channels of distribution and the functions of wholesalers and retailers in local markets.", tutor: "mulenga", terms: ["7100","home trade","wholesaler","retailer","distribution"] },
  { id: "g12-commerce-2", subject: "Commerce", title: "Business Documents and Trade Procedures", summary: "Identify commercial documents and explain enquiries, quotations, orders, invoices, delivery notes and receipts.", tutor: "mulenga", terms: ["7100","quotation","invoice","delivery note","receipt"] },
  { id: "g12-commerce-3", subject: "Commerce", title: "Banking, Insurance and Financial Services", summary: "Compare banking services and payment systems, explain insurance principles and common forms of cover.", tutor: "mulenga", terms: ["7100","commercial bank","premium","indemnity","insurance"] },
  { id: "g12-commerce-4", subject: "Commerce", title: "Marketing and International Trade", summary: "Explain market research and the marketing mix, and outline transport, customs and trade documents in international trade.", tutor: "mulenga", terms: ["7100","marketing mix","advertising","imports","exports"] },
  { id: "g12-computer-1", subject: "Computer Studies", title: "Computer Systems: Hardware and Software", summary: "Explain computer components, input and output devices, storage, system software and application software.", tutor: "banda", terms: ["7010","CPU","memory","storage","operating system"] },
  { id: "g12-computer-2", subject: "Computer Studies", title: "Data Representation, Networks and Security", summary: "Use basic data representation concepts, explain network types and devices, and describe safe data-protection practices.", tutor: "banda", terms: ["7010","binary","ASCII","LAN","malware"] },
  { id: "g12-computer-3", subject: "Computer Studies", title: "Algorithms, Flowcharts and Programming Logic", summary: "Design and trace algorithms using pseudocode and flowcharts, apply selection and iteration, and debug logical errors.", tutor: "banda", terms: ["7010","algorithm","pseudocode","flowchart","iteration"] },
  { id: "g12-computer-4", subject: "Computer Studies", title: "Databases and Spreadsheets", summary: "Organise data using tables, fields, records and keys; apply spreadsheet formulas and explain validation and verification.", tutor: "banda", terms: ["7010","database","primary key","validation","spreadsheet"] },
  { id: "g12-civic-1", subject: "Civic Education", title: "Constitution, Governance and Rule of Law", summary: "Explain constitutional principles, separation of powers and the roles of government institutions in Zambia.", tutor: "banda", terms: ["2030","constitution","rule of law","legislature","judiciary"] },
  { id: "g12-civic-2", subject: "Civic Education", title: "Human Rights and Citizenship", summary: "Distinguish categories of human rights and explain citizens' responsibilities and ways rights can be protected.", tutor: "banda", terms: ["2030","human rights","citizenship","responsibility","equality"] },
  { id: "g12-civic-3", subject: "Civic Education", title: "Elections and Democratic Participation", summary: "Explain electoral processes and evaluate ways citizens can participate peacefully in democratic governance.", tutor: "banda", terms: ["2030","democracy","election","voter","participation"] },
  { id: "g12-civic-4", subject: "Civic Education", title: "Social Issues, Corruption and Development", summary: "Analyse corruption, social challenges and conflict resolution, proposing practical civic responses.", tutor: "banda", terms: ["2030","corruption","accountability","conflict resolution","development"] },
  { id: "g12-lit-1", subject: "Literature in English", title: "Poetry: Form, Voice, Imagery and Theme", summary: "Analyse speaker, structure, sound, imagery, tone and theme in prescribed poems, supporting interpretations with textual evidence.", tutor: "mumba", terms: ["2011","speaker","imagery","tone","theme"] },
  { id: "g12-lit-2", subject: "Literature in English", title: "Prose: Plot, Characterisation and Narrative", summary: "Analyse plot, setting, character development and narrative methods in prescribed prose texts.", tutor: "mumba", terms: ["2011","plot","characterisation","setting","narrative perspective"] },
  { id: "g12-lit-3", subject: "Literature in English", title: "Drama: Conflict, Dialogue and Stagecraft", summary: "Explain dramatic structure, conflict, dialogue, stage directions and dramatic irony in prescribed plays.", tutor: "mumba", terms: ["2011","conflict","dialogue","stage direction","dramatic irony"] },
  { id: "g12-lit-4", subject: "Literature in English", title: "Literary Essay Writing", summary: "Build coherent literary essays with a clear argument, relevant textual references and analysis of language and technique.", tutor: "mumba", terms: ["2011","thesis","quotation","analysis","essay structure"] },
  { id: "g12-science-1", subject: "Science", title: "Forces, Energy and Electricity", summary: "Apply core ideas about forces, energy transfer and electrical circuits to familiar situations and interpret diagrams and data.", tutor: "banda", terms: ["5124","force","energy transfer","current","voltage"] },
  { id: "g12-science-2", subject: "Science", title: "Matter, Reactions and Chemical Change", summary: "Describe particle behaviour, classify chemical changes, balance simple equations and relate reactions to everyday applications.", tutor: "banda", terms: ["5124","particle model","chemical reaction","equation","acid"] },
  { id: "g12-science-3", subject: "Science", title: "Cells, Nutrition, Health and Environment", summary: "Explain basic cell functions, nutrition, body systems, disease prevention and ecological relationships.", tutor: "banda", terms: ["5124","cell","nutrition","health","ecosystem"] },
  { id: "g12-zambian-lang-1", subject: "Icibemba", title: "Grammar, Sentence Construction and Concord", summary: "Apply language-specific grammar, noun classes and concordial agreement in accurate sentence construction.", tutor: "banda", terms: ["3153","grammar","noun class","concord"] },
  { id: "g12-zambian-lang-2", subject: "Icibemba", title: "Oral Communication, Proverbs and Cultural Expression", summary: "Interpret proverbs, idioms and oral forms in context and use appropriate language for dialogue and speeches.", tutor: "banda", terms: ["3153","proverbs","idioms","oral literature"] },
  { id: "g12-zambian-lang-ny-1", subject: "Cinyanja", title: "Grammar, Sentence Construction and Concord", summary: "Apply language-specific grammar, noun classes and concordial agreement in accurate sentence construction.", tutor: "banda", terms: ["3156","grammar","noun class","concord"] },
  { id: "g12-zambian-lang-ny-2", subject: "Cinyanja", title: "Oral Communication, Proverbs and Cultural Expression", summary: "Interpret proverbs, idioms and oral forms in context and use appropriate language for dialogue and speeches.", tutor: "banda", terms: ["3156","proverbs","idioms","oral literature"] },
  { id: "g12-zambian-lang-to-1", subject: "Chitonga", title: "Grammar, Sentence Construction and Concord", summary: "Apply language-specific grammar, noun classes and concordial agreement in accurate sentence construction.", tutor: "banda", terms: ["3154","grammar","noun class","concord"] },
  { id: "g12-zambian-lang-to-2", subject: "Chitonga", title: "Oral Communication, Proverbs and Cultural Expression", summary: "Interpret proverbs, idioms and oral forms in context and use appropriate language for dialogue and speeches.", tutor: "banda", terms: ["3154","proverbs","idioms","oral literature"] },
  { id: "g12-zambian-lang-lo-1", subject: "Silozi", title: "Grammar, Sentence Construction and Concord", summary: "Apply language-specific grammar, noun classes and concordial agreement in accurate sentence construction.", tutor: "banda", terms: ["3160","grammar","noun class","concord"] },
  { id: "g12-zambian-lang-lo-2", subject: "Silozi", title: "Oral Communication, Proverbs and Cultural Expression", summary: "Interpret proverbs, idioms and oral forms in context and use appropriate language for dialogue and speeches.", tutor: "banda", terms: ["3160","proverbs","idioms","oral literature"] },
  { id: "g12-zambian-lang-lu-1", subject: "Lunda", title: "Grammar, Sentence Construction and Concord", summary: "Apply language-specific grammar, noun classes and concordial agreement in accurate sentence construction.", tutor: "banda", terms: ["3147","grammar","noun class","concord"] },
  { id: "g12-zambian-lang-lu-2", subject: "Lunda", title: "Oral Communication, Proverbs and Cultural Expression", summary: "Interpret proverbs, idioms and oral forms in context and use appropriate language for dialogue and speeches.", tutor: "banda", terms: ["3147","proverbs","idioms","oral literature"] },
  { id: "g12-zambian-lang-lv-1", subject: "Luvale", title: "Grammar, Sentence Construction and Concord", summary: "Apply language-specific grammar, noun classes and concordial agreement in accurate sentence construction.", tutor: "banda", terms: ["3148","grammar","noun class","concord"] },
  { id: "g12-zambian-lang-lv-2", subject: "Luvale", title: "Oral Communication, Proverbs and Cultural Expression", summary: "Interpret proverbs, idioms and oral forms in context and use appropriate language for dialogue and speeches.", tutor: "banda", terms: ["3148","proverbs","idioms","oral literature"] },
  { id: "g12-zambian-lang-ka-1", subject: "Kiikaonde", title: "Grammar, Sentence Construction and Concord", summary: "Apply language-specific grammar, noun classes and concordial agreement in accurate sentence construction.", tutor: "banda", terms: ["3149","grammar","noun class","concord"] },
  { id: "g12-zambian-lang-ka-2", subject: "Kiikaonde", title: "Oral Communication, Proverbs and Cultural Expression", summary: "Interpret proverbs, idioms and oral forms in context and use appropriate language for dialogue and speeches.", tutor: "banda", terms: ["3149","proverbs","idioms","oral literature"] },
  { id: "g12-maths-transformations", subject: "Mathematics", title: "Geometrical Transformations and Invariant Properties", summary: "Perform and describe reflections, rotations, translations and enlargements on a coordinate plane. Identify centres, axes, scale factors and invariant lengths or angles, and justify each image using coordinates.", tutor: "chanda", terms: ["4024","reflection","rotation","translation","enlargement","invariant","scale factor"] },
  { id: "g12-maths-calculus-graphs", subject: "Mathematics", title: "Introduction to Calculus: Gradients, Differentiation and Graphs", summary: "Interpret gradient as a rate of change, differentiate simple polynomial functions, find gradients at given points and use stationary points to solve practical maximum and minimum problems. Connect algebraic working to the shape of a graph.", tutor: "chanda", terms: ["4024","gradient","derivative","differentiation","stationary point","maximum","minimum"] },
  { id: "g12-maths-normal-line", subject: "Mathematics", title: "Equations of Tangents and Normals to Curves", summary: "Find the gradient of a tangent from differentiation, obtain the normal gradient using the negative reciprocal, and form equations of tangents and normals at specified points. Show substitutions and verify that the point lies on the curve.", tutor: "chanda", terms: ["4024","tangent","normal","gradient","negative reciprocal","curve"] },
  { id: "g12-maths-mensuration-earth", subject: "Mathematics", title: "Advanced Mensuration and Earth Geometry", summary: "Solve multi-step problems involving surface area and volume of combined solids, arcs and sectors, bearings, latitude, longitude and great-circle distances where prescribed. Convert units carefully and state answers to suitable accuracy.", tutor: "chanda", terms: ["4024","mensuration","sector","arc length","latitude","longitude","bearing","unit conversion"] },
  { id: "g12-maths-statistics-reasoning", subject: "Mathematics", title: "Statistical Data, Cumulative Frequency and Interpretation", summary: "Organise grouped data, calculate and interpret averages and measures of spread, use cumulative-frequency information and compare distributions. Explain what a result means in the context instead of giving an unexplained number.", tutor: "chanda", terms: ["4024","mean","median","mode","quartile","cumulative frequency","range","interquartile range"] },
  { id: "g12-biology-diagrams-graphs-keys", subject: "Biology", title: "Interpreting Biological Diagrams, Graphs and Identification Keys", summary: "Read biological drawings and unfamiliar diagrams, use a dichotomous key step by step, extract values from tables and graphs, describe trends with data and make evidence-based inferences. Practise accurate labels and biological drawing conventions.", tutor: "ngandu", terms: ["5090","biological drawing","label","dichotomous key","trend","inference","axis","scale"] },
  { id: "g12-biology-homeostasis", subject: "Biology", title: "Homeostasis, Osmoregulation and Temperature Control", summary: "Explain how the body maintains a stable internal environment. Describe the roles of the kidneys, skin, liver and hormones where relevant, and trace negative-feedback responses to changes in water level and body temperature.", tutor: "ngandu", terms: ["5090","homeostasis","negative feedback","osmoregulation","kidney","ADH","thermoregulation"] },
  { id: "g12-biology-reproduction-cycle", subject: "Biology", title: "Human Reproduction, Menstrual Cycle and Hormonal Control", summary: "Describe the menstrual cycle in sequence, relate changes in the ovary and uterus to FSH, LH, oestrogen and progesterone, explain fertilisation and implantation, and compare natural and artificial methods of contraception.", tutor: "ngandu", terms: ["5090","ovulation","menstruation","FSH","LH","oestrogen","progesterone","fertilisation","implantation"] },
  { id: "g12-biology-genetics-crosses", subject: "Biology", title: "Genetics: Inheritance, Genetic Diagrams and Probability", summary: "Use symbols consistently to represent alleles, distinguish genotype from phenotype, construct and interpret genetic crosses, calculate expected ratios and explain inherited characteristics using correct genetic terms.", tutor: "ngandu", terms: ["5090","gene","allele","genotype","phenotype","dominant","recessive","Punnett square","ratio"] },
  { id: "g12-biology-tropisms-germination", subject: "Biology", title: "Plant Responses, Tropisms and Seed Germination", summary: "Explain phototropism and geotropism, describe the role of auxins in directional growth, compare epigeal and hypogeal germination and interpret investigations into the conditions needed for germination.", tutor: "ngandu", terms: ["5090","phototropism","geotropism","auxin","epigeal","hypogeal","germination"] },
  { id: "g12-chem-electrochemistry", subject: "Chemistry", title: "Electrochemistry: Electrolysis, Half-Equations and Faraday Calculations", summary: "Identify anode and cathode, predict products using ion discharge rules, write balanced ionic half-equations, explain electron transfer and calculate quantities produced during electrolysis using charge and Faraday relationships when required.", tutor: "chanda", terms: ["5070","electrolysis","electrolyte","anode","cathode","oxidation","reduction","half-equation","Faraday constant"] },
  { id: "g12-chem-redox-ionic", subject: "Chemistry", title: "Redox Reactions and Balancing Ionic Equations", summary: "Recognise oxidation and reduction by oxygen transfer and electron transfer, assign oxidation states, identify oxidising and reducing agents, and balance ionic and half-equations while conserving atoms and charge.", tutor: "chanda", terms: ["5070","redox","oxidation state","oxidising agent","reducing agent","ionic equation","electron transfer"] },
  { id: "g12-chem-reaction-energy", subject: "Chemistry", title: "Chemical Reactions, Energy Changes and Reaction Equations", summary: "Classify common reaction types, write correct formulae and balanced symbol equations, use state symbols where appropriate and explain exothermic and endothermic changes using energy profiles.", tutor: "chanda", terms: ["5070","balanced equation","state symbol","exothermic","endothermic","activation energy","energy profile"] },
  { id: "g12-physics-graphs-half-life", subject: "Physics", title: "Interpreting Physics Graphs and Half-Life Curves", summary: "Read scales accurately, extract coordinates, calculate gradients and areas where appropriate, describe relationships using data and interpret decay or half-life curves. Include units and distinguish a description from an explanation.", tutor: "chanda", terms: ["5054","gradient","area under graph","half-life","decay curve","independent variable","dependent variable","unit"] },
  { id: "g12-physics-refraction", subject: "Physics", title: "Refraction, Refractive Index and Ray Diagrams", summary: "Describe refraction at a boundary, draw accurate normal lines and ray diagrams, apply the relationship between angle of incidence and refraction, define refractive index and explain total internal reflection where prescribed.", tutor: "chanda", terms: ["5054","refraction","normal","angle of incidence","angle of refraction","refractive index","critical angle","total internal reflection"] },
  { id: "g12-physics-static-electricity", subject: "Physics", title: "Static Electricity, Charging and Practical Applications", summary: "Explain charging by friction and induction, describe attraction and repulsion of charges, interpret electric-field diagrams and relate static electricity to safe, practical applications and hazards.", tutor: "chanda", terms: ["5054","static electricity","positive charge","negative charge","induction","electric field","earthing"] },
  { id: "g12-english-report-writing", subject: "English Language", title: "Formal Report Writing and Purposeful Communication", summary: "Plan and write a formal report with an appropriate title, clear introduction, logically ordered findings, evidence-based discussion and recommendations or conclusion. Use the correct report format rather than presenting it as a formal letter.", tutor: "banda", terms: ["1121","report","purpose","findings","recommendation","formal register","paragraph cohesion"] },
  { id: "g12-english-relative-pronouns", subject: "English Language", title: "Relative Pronouns, Clauses and Sentence Accuracy", summary: "Use who, whom, whose, which and that accurately to join ideas, identify defining and non-defining relative clauses and avoid unclear pronoun references in examination writing.", tutor: "banda", terms: ["1121","relative pronoun","relative clause","antecedent","defining clause","non-defining clause"] },
  { id: "g12-computer-flowcharts-logic", subject: "Computer Studies", title: "Algorithms, Flowcharts and Logic Circuits", summary: "Translate a problem into a clear algorithm, use correct flowchart symbols and trace a solution with test data. Construct truth tables and logic-gate diagrams, then check that the output matches the stated conditions.", tutor: "chanda", terms: ["7010","algorithm","flowchart","sequence","selection","iteration","truth table","logic gate"] },
  { id: "g12-computer-sql-databases", subject: "Computer Studies", title: "Database Design and SQL Query Construction", summary: "Identify tables, fields, records, primary keys and relationships. Write and interpret simple SQL queries to select, filter, sort and combine relevant records, checking that each query answers the stated information need.", tutor: "chanda", terms: ["7010","database","table","field","record","primary key","SQL","SELECT","WHERE","ORDER BY"] },
  { id: "g12-poa-partnership-accounts", subject: "Principles of Accounts", title: "Partnership Final Accounts and Appropriation", summary: "Prepare partnership income statements and statements of financial position, calculate partners’ salaries, interest and profit shares, and prepare appropriation accounts using the agreement provided. Show workings and keep capital and current accounts distinct.", tutor: "mulenga", terms: ["7110","partnership","appropriation account","profit sharing ratio","interest on capital","partner salary","current account"] },
  { id: "g12-poa-nonprofit-accounts", subject: "Principles of Accounts", title: "Accounts for Clubs and Non-Profit Organisations", summary: "Distinguish receipts and payments from income and expenditure accounts. Calculate subscriptions, accumulated funds and surplus or deficit, and prepare the required statements using adjustments and clear workings.", tutor: "mulenga", terms: ["7110","receipts and payments","income and expenditure","subscriptions","accumulated fund","surplus","deficit"] },
  { id: "g12-poa-trial-balance-limitations", subject: "Principles of Accounts", title: "Limitations of the Trial Balance and Suspense Accounts", summary: "Explain why a trial balance may still agree when errors exist. Identify errors of omission, commission, principle, original entry, reversal and compensating errors, then correct them using journal entries and suspense accounts where necessary.", tutor: "mulenga", terms: ["7110","trial balance","error of omission","error of commission","error of principle","reversal","compensating error","suspense account"] },
  { id: "g12-civic-constitution", subject: "Civic Education", title: "The Zambian Constitution, Citizenship and Governance", summary: "Locate and explain relevant constitutional provisions on citizenship, rights, duties and governance. Apply the provisions to short Zambian case studies and support each response with accurate constitutional language rather than general statements.", tutor: "banda", terms: ["2030","constitution","citizenship","fundamental rights","duties","governance","case study"] },
  { id: "g12-civic-peace-conflict", subject: "Civic Education", title: "Culture of Peace, Mediation and Conflict Resolution", summary: "Distinguish positive peace from the absence of conflict. Explain negotiation, mediation and problem-solving, then apply suitable approaches to scenarios involving inequality, disagreement and community conflict.", tutor: "banda", terms: ["2030","positive peace","mediation","negotiation","conflict resolution","inequality","problem-solving"] },
  { id: "g12-history-evidence-essay", subject: "History", title: "Using Historical Evidence in Structured Essays", summary: "Select relevant evidence from sources, assess reliability and bias, organise events in chronological order and build a balanced argument. Support each paragraph with accurate facts and explain how the evidence answers the question.", tutor: "banda", terms: ["2167","historical evidence","reliability","bias","chronology","cause","consequence","argument"] },

  { id: "g12-commerce-stock-exchange-business-units", subject: "Commerce", title: "Business Units, Stock Exchange and Production", summary: "Distinguish sole traders, partnerships, private and public limited companies and cooperatives. Explain the functions and operations of the stock exchange, identify its participants and securities, and compare direct and indirect production. Assess how production activities can affect the environment and how businesses can reduce harmful effects.", tutor: "mulenga", terms: ["7100","business units","sole trader","partnership","limited company","cooperative","stock exchange","shares","securities","direct production","indirect production","environment"] },
  { id: "g12-civic-culture-values-institutions", subject: "Civic Education", title: "Culture, Values, Norms and Social Institutions", summary: "Explain culture and distinguish values, norms, beliefs, symbols, traditions and social institutions. Analyse how cultural practices shape identity and community life, and use relevant Zambian examples to discuss cultural diversity, continuity and change.", tutor: "banda", terms: ["2030","culture","values","norms","beliefs","symbols","traditions","social institutions","cultural diversity"] },
  { id: "g12-agri-nitrogen-cycle-soil-fertility", subject: "Agricultural Science", title: "Nitrogen Cycle, Soil Fertility and Nutrient Management", summary: "Explain nitrogen fixation, ammonification, nitrification, plant uptake and denitrification. Relate the nitrogen cycle to soil fertility and crop growth, and evaluate ways farmers can maintain nutrients while reducing losses through leaching, erosion and poor land management.", tutor: "ngandu", terms: ["5037","nitrogen cycle","nitrogen fixation","Rhizobium","ammonification","nitrification","denitrification","soil fertility","leaching","soil conservation"] },
  { id: "g12-art-perspective-basketry-techniques", subject: "Art and Design", title: "Perspective, Zambian Crafts and Basketry Techniques", summary: "Apply perspective vocabulary and principles when representing objects and spaces. Identify and compare basketry techniques, materials, patterns and functions in Zambian crafts. Interpret craft images carefully and explain how technique, form and function relate to the finished work.", tutor: "njovu", terms: ["6010","perspective","vanishing point","horizon line","foreground","basketry","weaving","coiling","plaiting","craft function","Zambian art"] },
  { id: "g12-physics-optics-resistance-circuits", subject: "Physics", title: "Optics, Electrical Wiring and Parallel Resistance", summary: "Use ray diagrams to explain image formation by mirrors and lenses, apply the relevant optical relationships, and describe common optical applications. Draw and interpret simple electrical wiring diagrams, distinguish series and parallel connections, calculate equivalent resistance in parallel circuits and explain safe circuit arrangements.", tutor: "phiri", terms: ["5054","optics","reflection","refraction","lens","mirror","ray diagram","electrical wiring","series circuit","parallel circuit","equivalent resistance","current","potential difference","fuse"] },
];

export const GRADE12_ECZ_EXTENSION_TOPICS: SyllabusTopic[] = [...ROWS, ...COMPLETION_ROWS].map((row) => ({
  id: row.id,
  tutorId: row.tutor,
  grade: "Grade 12",
  subject: row.subject,
  title: row.title,
  summary: row.summary,
  keyTerms: row.terms,
  starterPrompt: `Teach me "${row.title}" for the ECZ Grade 12 School Certificate. Explain the key ideas, give a Zambian example and set an exam-style practice question.`,
}));
