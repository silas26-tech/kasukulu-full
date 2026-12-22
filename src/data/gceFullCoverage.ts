/**
 * Expanded GCE learning pathways for subjects whose Grade 12 topic coverage
 * was thin in the existing catalogue.
 *
 * These are original Kasukulu lesson outlines for teaching and revision.
 * They are not copied ECZ syllabus text, official examination questions, or
 * a claim that every detailed CDC objective has been independently checked.
 * GCE stays on the 2013 CDC curriculum through the 2028 examination cycle.
 */
import type { SyllabusTopic } from "./curriculum.ts";

type Row = [id: string, subject: string, title: string, summary: string, tutor: string, terms: string[]];

const ROWS: Row[] = [
  // Chinese (3017)
  ["gce-cn-01","Chinese","Pinyin, pronunciation and tones","Use Pinyin to pronounce initials, finals and tones accurately, and distinguish words whose meaning changes with tone.","banda",["3017","Pinyin","tones"]],
  ["gce-cn-02","Chinese","Chinese characters and stroke order","Recognise common characters, radicals and stroke patterns, and write characters legibly in the correct sequence.","banda",["3017","characters","radicals"]],
  ["gce-cn-03","Chinese","Everyday vocabulary and sentence patterns","Build vocabulary for personal information, family, school, time, shopping, food, travel and daily routines.","banda",["3017","vocabulary","sentence patterns"]],
  ["gce-cn-04","Chinese","Grammar and word order","Use basic word order, measure words, particles, pronouns, question forms and time expressions in meaningful sentences.","banda",["3017","grammar","word order"]],
  ["gce-cn-05","Chinese","Listening for key information","Identify topic, people, places, times, quantities, opinions and instructions in short spoken exchanges.","banda",["3017","listening","comprehension"]],
  ["gce-cn-06","Chinese","Reading comprehension","Read short notices, messages, dialogues and passages, using context and character recognition to identify meaning.","banda",["3017","reading","inference"]],
  ["gce-cn-07","Chinese","Guided writing and personal communication","Write short descriptions, messages and responses with accurate vocabulary, character forms and sentence order.","banda",["3017","writing","communication"]],
  ["gce-cn-08","Chinese","Chinese-speaking cultures and communication","Recognise appropriate forms of greeting, address, politeness and cultural context in everyday communication.","banda",["3017","culture","register"]],

  // French (3016): complements the existing language foundations.
  ["gce-fr-05","French","Everyday communication and role-play","Use suitable expressions to ask for and give information, make requests, describe experiences and respond in familiar situations.","banda",["3016","dialogue","role-play"]],
  ["gce-fr-06","French","Tenses and time references","Choose and form appropriate present, past and future constructions to communicate when events happen.","banda",["3016","tenses","conjugation"]],
  ["gce-fr-07","French","Agreement, pronouns and sentence accuracy","Apply gender and number agreement, adjective placement, object pronouns and accurate sentence structure.","banda",["3016","agreement","pronouns"]],
  ["gce-fr-08","French","Descriptive and narrative composition","Organise a connected composition with a clear opening, logical sequence, appropriate vocabulary and accurate grammar.","banda",["3016","composition","cohesion"]],

  // Zambian languages: shared skills, taught through the individual language.
  ...([
    ["Icibemba","3153","banda","ci"],
    ["Cinyanja","3156","banda","ny"],
    ["Chitonga","3154","banda","to"],
    ["Silozi","3160","banda","lo"],
    ["Lunda","3147","banda","lu"],
    ["Luvale","3148","banda","lv"],
    ["Kiikaonde","3149","banda","ka"],
  ] as const).flatMap(([subject, code, tutor, short]) => [
    [`gce-zl-${short}-03`,subject,"Listening comprehension and oral response",`Develop understanding of spoken ${subject}, identify main ideas and details, and respond appropriately to questions and instructions.`,tutor,[code,"listening","oral response"]],
    [`gce-zl-${short}-04`,subject,"Reading comprehension and interpretation",`Read passages in ${subject}, identify explicit information, infer meaning from context and explain the writer's message.`,tutor,[code,"reading","inference"]],
    [`gce-zl-${short}-05`,subject,"Functional writing for real situations",`Write appropriate letters, notices, messages and other practical texts in ${subject}, observing purpose, audience and format.`,tutor,[code,"functional writing","audience"]],
    [`gce-zl-${short}-06`,subject,"Narrative, descriptive and argumentative writing",`Plan and develop connected writing in ${subject}, using relevant detail, logical paragraphing and a suitable register.`,tutor,[code,"composition","paragraphing"]],
    [`gce-zl-${short}-07`,subject,"Grammar, tense and sentence structure",`Apply language-specific word forms, tense, concord, sentence patterns and punctuation to communicate accurately in ${subject}.`,tutor,[code,"grammar","concord","tense"]],
    [`gce-zl-${short}-08`,subject,"Oral literature, idioms and cultural meaning",`Interpret proverbs, idioms, stories and other oral forms in ${subject}, explaining their meaning and use in context.`,tutor,[code,"oral literature","idioms","proverbs"]],
    [`gce-zl-${short}-09`,subject,"Translation and accurate expression",`Transfer meaning between ${subject} and English without word-for-word distortion, preserving sense, tone and context.`,tutor,[code,"translation","meaning"]],
  ] as Row[]),

  // Religious Education paper pathways are deliberately kept separate.
  ["gce-re44-02","Religious Education 2044","Religious beliefs, teachings and sources","Identify key beliefs and teachings in the prescribed religious tradition and explain how authoritative sources inform faith and practice.","mumba",["2044","beliefs","teachings"]],
  ["gce-re44-03","Religious Education 2044","Worship, rites and religious practice","Explain the purpose and significance of worship, ceremonies, rites of passage and other religious practices.","mumba",["2044","worship","rites"]],
  ["gce-re44-04","Religious Education 2044","Ethics, values and moral decision-making","Apply religious principles to moral questions, giving reasons and considering the effects of decisions on individuals and communities.","mumba",["2044","ethics","values"]],
  ["gce-re44-05","Religious Education 2044","Religion, family and community life","Examine how religious beliefs influence family responsibilities, community relationships, service and social conduct.","mumba",["2044","family","community"]],
  ["gce-re44-06","Religious Education 2044","Religion and contemporary social issues","Discuss religious responses to social challenges and support conclusions with relevant teachings and examples.","mumba",["2044","society","application"]],
  ["gce-re46-03","Religious Education 2046","Religious beliefs and understanding of human life","Explain key religious ideas about human identity, purpose, responsibility and relationships with others.","mumba",["2046","beliefs","human life"]],
  ["gce-re46-04","Religious Education 2046","Religious texts, interpretation and application","Interpret prescribed religious sources carefully and relate their teachings to practical situations.","mumba",["2046","texts","interpretation"]],
  ["gce-re46-05","Religious Education 2046","Religious practices, worship and community","Describe the significance of religious practices and assess their contribution to individual and community life.","mumba",["2046","worship","community"]],
  ["gce-re46-06","Religious Education 2046","Moral principles and contemporary issues","Evaluate moral choices using relevant religious principles, evidence and balanced reasoning.","mumba",["2046","morality","evaluation"]],
  ["gce-re46-07","Religious Education 2046","Religion, culture and social change","Explore the relationship between religious belief, cultural practice and change in society, using relevant examples.","mumba",["2046","culture","social change"]],

  ["gce-re46-08","Religious Education 2046","Religious identity, dialogue and religious diversity","Explain how religious identity is expressed, consider respectful engagement across beliefs and assess the role of dialogue in diverse communities.","mumba",["2046","religious identity","dialogue","diversity"]],

  // Creative and practical subjects.
  ["gce-music-05","Musical Arts Education","Music notation, rhythm and metre","Read and write appropriate musical notation, recognise rhythmic values and organise beats into metres.","njovu",["6020","notation","rhythm"]],
  ["gce-music-06","Musical Arts Education","Melody, harmony and musical structure","Identify melodic movement, harmonic relationships, phrases and common structural forms in studied music.","njovu",["6020","melody","harmony","form"]],
  ["gce-music-07","Musical Arts Education","Zambian music, instruments and traditions","Describe selected Zambian musical traditions, instruments, performance contexts and the roles music plays in society.","njovu",["6020","Zambian music","instruments"]],
  ["gce-music-08","Musical Arts Education","Rehearsal, ensemble and performance evaluation","Prepare an ensemble performance, coordinate entries and dynamics, and evaluate technique, interpretation and presentation.","njovu",["6020","ensemble","evaluation"]],

  ["gce-dt-05","Design and Technology","Structures, mechanisms and motion","Explain how structures and mechanisms carry loads or transmit movement, and select suitable solutions for a design need.","njovu",["6045","structures","mechanisms"]],
  ["gce-dt-06","Design and Technology","Electrical and electronic control in products","Recognise basic electrical and electronic components and explain how simple control systems support product functions.","njovu",["6045","circuits","control"]],
  ["gce-dt-07","Design and Technology","Production planning and quality control","Plan stages of manufacture, estimate resources and use quality checks to compare a product with its design specification.","njovu",["6045","production","quality control"]],
  ["gce-dt-08","Design and Technology","Sustainable design and environmental impact","Evaluate material choices, product life cycle, repair, reuse and waste reduction when developing design solutions.","njovu",["6045","sustainability","life cycle"]],

  ["gce-fashion-05","Fashion and Fabrics","Textile design, colour and pattern","Develop fabric and garment design ideas using line, shape, colour, pattern and suitable decorative techniques.","njovu",["6050","textile design","colour"]],
  ["gce-fashion-06","Fashion and Fabrics","Garment fitting, alterations and quality","Assess garment fit, make suitable alterations and inspect seams, fastenings, finishing and overall construction quality.","njovu",["6050","fitting","alterations"]],
  ["gce-fashion-07","Fashion and Fabrics","Care, laundering and maintenance of textiles","Select appropriate cleaning, storage and care methods based on fibre and fabric properties and garment construction.","njovu",["6050","laundering","textile care"]],
  ["gce-fashion-08","Fashion and Fabrics","Clothing choice, consumer needs and costing","Relate clothing choices to function, climate, age, resources and occasion, and estimate material and production costs.","njovu",["6050","consumer needs","costing"]],

  ["gce-food-05","Food and Nutrition","Food commodities and their properties","Classify common food commodities and explain how their composition and properties influence selection and preparation.","njovu",["6065","food commodities","composition"]],
  ["gce-food-06","Food and Nutrition","Food science and changes during cooking","Explain the effects of heat, moisture and preparation methods on starch, proteins, fats, colour, flavour and texture.","njovu",["6065","food science","cooking"]],
  ["gce-food-07","Food and Nutrition","Kitchen organisation, equipment and hygiene","Organise food preparation safely by selecting equipment, managing time and preventing contamination.","njovu",["6065","kitchen management","hygiene"]],
  ["gce-food-08","Food and Nutrition","Food service, presentation and costing","Plan, present and cost meals while considering portion size, appearance, service requirements and available resources.","njovu",["6065","presentation","costing"]],

  ["gce-home-05","Home Management","Housing, furnishings and the home environment","Evaluate housing needs, household layout, furnishings, ventilation, lighting and safe use of domestic space.","njovu",["6075","housing","home environment"]],
  ["gce-home-06","Home Management","Family needs, care and consumer choices","Relate household decisions to the needs of children, adults and older people and make informed consumer choices.","njovu",["6075","family needs","consumer choices"]],
  ["gce-home-07","Home Management","Household equipment, energy and maintenance","Select and care for household equipment, use energy responsibly and plan routine maintenance and repairs.","njovu",["6075","equipment","energy"]],
  ["gce-home-08","Home Management","Work simplification and household planning","Use planning, work sequences, labour-saving methods and time management to complete household tasks efficiently.","njovu",["6075","work simplification","planning"]],

  ["gce-pe-05","Physical Education","Anatomy, body systems and exercise response","Relate the skeletal, muscular, circulatory and respiratory systems to movement and changes during physical activity.","janety",["6080","body systems","exercise response"]],
  ["gce-pe-06","Physical Education","Skill acquisition and movement analysis","Break down movement skills, identify performance errors and select practice methods to improve control and accuracy.","janety",["6080","skill acquisition","movement analysis"]],
  ["gce-pe-07","Physical Education","Sports leadership, coaching and event management","Plan safe activities, organise teams and events, communicate instructions and apply fair officiating procedures.","janety",["6080","leadership","event management"]],
  ["gce-pe-08","Physical Education","Health, nutrition, recovery and injury prevention","Explain the role of nutrition, hydration, rest, recovery and safe training in maintaining health and reducing injury risk.","janety",["6080","nutrition","recovery","injury prevention"]],


  // Combined Science (5124): keep this distinct from separate Physics and Chemistry entries.
  ["gce-sci-05","Science","Physical science: motion, forces and energy","Apply core ideas about motion, forces, work, energy and power to familiar situations, showing formula choice, substitution and units.","phiri",["5124","motion","forces","energy"]],
  ["gce-sci-06","Science","Physical science: heat, waves and electricity","Explain selected thermal, wave and electrical phenomena using appropriate scientific terms, simple relationships and diagrams.","phiri",["5124","heat","waves","electricity"]],
  ["gce-sci-07","Science","Chemical science: reactions, acids and salts","Describe common chemical reactions, use word and symbol equations where appropriate, and explain acids, bases, indicators and salts.","mwansa",["5124","reactions","acids","salts"]],
  ["gce-sci-08","Science","Chemical science: materials, separation and practical work","Relate properties of substances to their uses, select suitable separation methods and interpret observations from simple investigations.","mwansa",["5124","materials","separation","practical"]],

  // Humanities, business and technical subjects with short existing pathways.
  ["gce-lit-07","Literature in English","Poetry: voice, imagery and structure","Analyse the speaker, imagery, sound, form and structure of a poem and connect these choices to its central meanings.","mumba",["2011","poetry","imagery"]],
  ["gce-lit-08","Literature in English","Drama: conflict, character and stagecraft","Explain how dialogue, conflict, characterisation and dramatic techniques shape meaning and audience response.","mumba",["2011","drama","stagecraft"]],
  ["gce-computer-07","Computer Studies","Data representation and information handling","Explain how data is represented, validated, stored and processed, and select suitable methods for handling information.","chisanga",["7010","data representation","validation"]],
  ["gce-computer-08","Computer Studies","Systems development and documentation","Describe stages of systems development, including problem definition, analysis, design, testing, implementation and maintenance.","chisanga",["7010","systems analysis","testing"]],
  ["gce-commerce-07","Commerce","Trade, distribution and international commerce","Explain channels of distribution, wholesale and retail functions, and factors affecting domestic and international trade.","mulenga",["7100","distribution","international trade"]],
  ["gce-commerce-08","Commerce","Business finance, insurance and risk","Compare sources of business finance and explain the roles of insurance, banking and risk management in commerce.","mulenga",["7100","finance","insurance"]],
  ["gce-civic-06","Civic Education","Constitutionalism, citizenship and the rule of law","Explain the purpose of a constitution, the rights and responsibilities of citizens and the importance of the rule of law in public life.","janety",["2030","constitution","citizenship","rule of law"]],
  ["gce-civic-07","Civic Education","Governance, public institutions and accountability","Describe the roles of public institutions and assess how transparency, accountability and citizen participation support good governance.","janety",["2030","governance","accountability","institutions"]],
  ["gce-civic-08","Civic Education","Human rights, conflict resolution and national unity","Apply human-rights principles to practical situations and evaluate peaceful approaches to conflict resolution and national cohesion.","janety",["2030","human rights","conflict resolution","national unity"]],
  ["gce-history-08","History","Historical sources, evidence and interpretation","Assess the reliability and usefulness of historical sources and construct explanations supported by relevant evidence.","mumba",["2167","historical sources","evidence"]],
  ["gce-history-09","History","Zambia's political and economic development","Explain major developments in Zambia's political and economic history and assess their causes, consequences and significance.","mumba",["2167","Zambia","development"]],
  ["gce-geography-09","Geography","Fieldwork methods, data and geographical enquiry","Plan a geographical investigation, collect and present field data, interpret results and draw evidence-based conclusions.","ngandu",["2218","fieldwork","data"]],
  ["gce-geography-10","Geography","Environmental management and sustainable development","Evaluate strategies for managing land, water, forests, minerals and other resources sustainably in Zambia and beyond.","ngandu",["2218","environmental management","sustainability"]],
  ["gce-agric-09","Agricultural Science","Farm power, machinery and agricultural structures","Compare sources of farm power and explain the selection, operation, care and safe use of basic farm equipment and structures.","ngandu",["5037","farm power","machinery"]],
  ["gce-agric-10","Agricultural Science","Farm business, records and marketing","Prepare and interpret simple farm records, budgets and production accounts, and explain marketing choices for farm products.","ngandu",["5037","farm records","marketing"]],
  ["gce-accounts-10","Principles of Accounts","Incomplete records and correction of errors","Reconstruct missing accounting information, correct errors and explain how adjustments affect financial statements.","mulenga",["7110","incomplete records","errors"]],
  ["gce-accounts-11","Principles of Accounts","Company accounts and interpretation","Prepare and interpret relevant company financial information and use accounting ratios to comment on performance.","mulenga",["7110","company accounts","ratios"]],
  ["gce-addmath-10","Additional Mathematics","Vectors, matrices and transformations","Use vector and matrix methods where appropriate to represent relationships, solve problems and describe transformations.","chanda",["4030","vectors","matrices"]],
  ["gce-addmath-11","Additional Mathematics","Advanced trigonometry and mathematical modelling","Apply trigonometric identities and equations to solve extended problems and interpret mathematical models.","chanda",["4030","trigonometry","modelling"]],
];

export const GCE_FULL_COVERAGE_TOPICS: SyllabusTopic[] = ROWS.map(([id, subject, title, summary, tutor, terms]) => ({
  id,
  tutorId: tutor,
  grade: "Grade 12",
  subject,
  title,
  summary,
  keyTerms: terms,
  starterPrompt: `Teach me "${title}" for ECZ GCE ${subject}. Explain the concept step by step, use a relevant Zambian example and finish with an exam-style practice task.`,
}));
