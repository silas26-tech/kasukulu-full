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
  }
];

export const GRADE12_ECZ_EXTENSION_TOPICS: SyllabusTopic[] = ROWS.map((row) => ({
  id: row.id,
  tutorId: row.tutor,
  grade: "Grade 12",
  subject: row.subject,
  title: row.title,
  summary: row.summary,
  keyTerms: row.terms,
  starterPrompt: `Teach me "${row.title}" for the ECZ Grade 12 School Certificate. Explain the key ideas, give a Zambian example and set an exam-style practice question.`,
}));
