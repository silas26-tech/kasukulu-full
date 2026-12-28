import { CBC_FORM_TOPICS, ECZ_TOPICS, TUTORS } from "../src/data/curriculum.ts";
import { CBC_FORM_TO_GRADE, CBC_SUBJECTS, CBC_OFFICIAL_SYLLABUS_SOURCES, CBC_SPECIAL_EDUCATION_SUBJECTS } from "../src/data/cbcCurriculum.ts";
import { BIOLOGY_FORM_1_TO_4_TOPICS } from "../src/data/biologyFormSyllabus.ts";
import { PHYSICS_FORM_1_TO_4_TOPICS } from "../src/data/physicsFormSyllabus.ts";
import { HISTORY_FORM_TOPICS } from "../src/data/historyFormSyllabus.ts";
import { MATHEMATICS_FORM_TOPICS } from "../src/data/mathematicsFormSyllabus.ts";
import { CHEMISTRY_FORM_TOPICS } from "../src/data/chemistryFormSyllabus.ts";
import { GEOGRAPHY_FORM_TOPICS } from "../src/data/geographyFormSyllabus.ts";
import { CIVIC_EDUCATION_FORM_TOPICS } from "../src/data/civicEducationFormSyllabus.ts";
import { RELIGIOUS_EDUCATION_FORM_TOPICS } from "../src/data/religiousEducationFormSyllabus.ts";
import { COMMERCE_FORM_TOPICS } from "../src/data/commerceFormSyllabus.ts";
import { MATHEMATICS_II_FORM_TOPICS, FOOD_AND_NUTRITION_FORM_TOPICS, HOSPITALITY_MANAGEMENT_FORM_TOPICS, TRAVEL_AND_TOURISM_FORM_TOPICS, COMPUTER_SCIENCE_FORM_TOPICS } from "../src/data/additionalCbcFormSyllabus.ts";
import { ICT_FORM_1_TO_4_TOPICS } from "../src/data/ictFormSyllabus.ts";
import { FASHION_TOPICS, PE_TOPICS, MUSIC_TOPICS, FRENCH_TOPICS } from "../src/data/moreSubjectsSyllabus.ts";
import { PRINCIPLES_OF_ACCOUNTS_FORM_TOPICS } from "../src/data/principlesOfAccountsFormSyllabus.ts";
import { ZAMBIAN_LANGUAGES_FORM_TOPICS } from "../src/data/zambianLanguagesFormSyllabus.ts";
import { LITERATURE_FORM_TOPICS } from "../src/data/literatureFormSyllabus.ts";
import { ENGLISH_FORM_1_TO_4_TOPICS } from "../src/data/englishFormSyllabus.ts";
import { DESIGN_TECHNOLOGY_FORM_TOPICS } from "../src/data/designTechnologyFormSyllabus.ts";

const failures: string[] = [];
const ids = new Set<string>();
const tutorIds = new Set(TUTORS.map((tutor) => tutor.id));
const forms = ["Form 1", "Form 2", "Form 3", "Form 4"] as const;

for (const topic of ECZ_TOPICS) {
  if (!topic.id?.trim()) failures.push("A topic has no id.");
  else if (ids.has(topic.id)) failures.push(`Duplicate topic id: ${topic.id}`);
  else ids.add(topic.id);

  if (!topic.subject?.trim()) failures.push(`Topic ${topic.id} has no subject.`);
  if (!topic.title?.trim()) failures.push(`Topic ${topic.id} has no title.`);
  if (!topic.summary?.trim()) failures.push(`Topic ${topic.id} has no summary.`);
  if (!topic.starterPrompt?.trim()) failures.push(`Topic ${topic.id} has no starter prompt.`);
  if (!Array.isArray(topic.keyTerms)) failures.push(`Topic ${topic.id} has invalid key terms.`);
  if (!topic.tutorId?.trim() || !tutorIds.has(topic.tutorId)) {
    failures.push(`Topic ${topic.id} references an unknown tutor: ${topic.tutorId || "(empty)"}`);
  }
}

function checkFormScope(
  label: string,
  records: Array<{ form: string; title: string }>,
  expected: Record<string, string[]>
) {
  for (const form of forms) {
    const normalise = (value: string) => value.trim().toLocaleLowerCase().replace(/\s+/g, " ");
    const actual = records.filter((item) => item.form === form).map((item) => normalise(item.title));
    const wanted = (expected[form] ?? []).map(normalise);
    if (JSON.stringify(actual) !== JSON.stringify(wanted)) {
      failures.push(
        `${label} ${form} topic scope differs from the official CDC contents. Expected [${wanted.join("; ")}], found [${actual.join("; ")}].`
      );
    }
  }
}

// Mathematics I topic records must carry actual CDC learning points, not generic filler.
for (const topic of MATHEMATICS_FORM_TOPICS) {
  if (!topic.summary || /study the official .* syllabus topic/i.test(topic.summary)) {
    failures.push("Mathematics I " + topic.form + " \"" + topic.title + "\" still has a generic placeholder summary.");
  }
  if (!Array.isArray(topic.keyPoints) || topic.keyPoints.length < 3) {
    failures.push("Mathematics I " + topic.form + " \"" + topic.title + "\" needs at least three topic-specific learning points.");
  }
  if ((topic.keyPoints ?? []).some((point) => /explain the main concepts|apply the topic knowledge|demonstrate the knowledge/i.test(point))) {
    failures.push("Mathematics I " + topic.form + " \"" + topic.title + "\" contains generic filler learning points.");
  }
}

// Subject topic files must provide specific learning points rather than generic placeholders.
for (const [subjectName, records] of [["Mathematics I", MATHEMATICS_FORM_TOPICS], ["Chemistry", CHEMISTRY_FORM_TOPICS], ["Geography", GEOGRAPHY_FORM_TOPICS], ["Civic Education", CIVIC_EDUCATION_FORM_TOPICS], ["Religious Education", RELIGIOUS_EDUCATION_FORM_TOPICS], ["Commerce", COMMERCE_FORM_TOPICS], ["Principles of Accounts", PRINCIPLES_OF_ACCOUNTS_FORM_TOPICS]] as const) {
  for (const topic of records) {
    if (!topic.summary || /study the official .* syllabus topic|study .* as presented in the 2024/i.test(topic.summary)) {
      failures.push(subjectName + " " + topic.form + " \"" + topic.title + "\" still has a generic placeholder summary.");
    }
    if (!Array.isArray(topic.keyPoints) || topic.keyPoints.length < 3) {
      failures.push(subjectName + " " + topic.form + " \"" + topic.title + "\" needs at least three topic-specific learning points.");
    }
    if ((topic.keyPoints ?? []).some((point) => /understand the main concepts and terminology|investigate relevant examples and applications|apply the knowledge and skills in practical or real-life contexts/i.test(point))) {
      failures.push(subjectName + " " + topic.form + " \"" + topic.title + "\" contains generic filler learning points.");
    }
  }
}


// Science, language, ICT and history topic files must not regress to generic filler.
for (const [subjectName, records] of [
  ["Biology", BIOLOGY_FORM_1_TO_4_TOPICS],
  ["Physics", PHYSICS_FORM_1_TO_4_TOPICS],
  ["History", HISTORY_FORM_TOPICS],
  ["English Language", ENGLISH_FORM_1_TO_4_TOPICS],
  ["ICT", ICT_FORM_1_TO_4_TOPICS],
] as const) {
  for (const topic of records) {
    if (!topic.summary?.trim()) failures.push(subjectName + " " + topic.form + " \"" + topic.title + "\" has no summary.");
    if (!Array.isArray(topic.keyPoints) || topic.keyPoints.length < 2) {
      failures.push(subjectName + " " + topic.form + " \"" + topic.title + "\" needs at least two topic-specific learning points.");
    }
    if ((topic.keyPoints ?? []).some((point) => /explain the key ideas and terminology|apply the .* procedures to practical business examples|interpret the records or results and communicate conclusions clearly|understand the main concepts and terminology|apply the knowledge and skills in practical or real-life contexts/i.test(point))) {
      failures.push(subjectName + " " + topic.form + " \"" + topic.title + "\" contains generic filler learning points.");
    }
  }
}

checkFormScope("Mathematics I", MATHEMATICS_FORM_TOPICS, {
  "Form 1": ["Numbers", "Integers", "Approximations and Estimation", "Sets", "Algebra", "Matrices", "Angles", "Trigonometry", "Statistics"],
  "Form 2": ["Coordinate Geometry", "Relations and Functions", "Algebra", "Polygons", "Systems of Equations", "Travel Graphs", "Financial Arithmetic"],
  "Form 3": ["Index Notation", "Shapes", "Symmetry", "Construction", "Locus", "Similarity and Congruence", "Statistics", "Bearings and Scale Drawing", "Variations", "Matrices"],
  "Form 4": ["Quadratic Equations and Functions", "Linear Programming", "Vectors", "Trigonometry", "Geometrical Transformations", "Probability"],
});

checkFormScope("Mathematics II", MATHEMATICS_II_FORM_TOPICS, {
  "Form 1": ["Real numbers", "Sets and set operations", "Integers", "Algebraic expressions", "Estimation and approximation", "Coordinate geometry", "Relations and functions", "Angles and polygons", "Financial arithmetic", "Directions and bearings", "Similarity and congruency", "Right-angled triangles", "Mensuration"],
  "Form 2": ["Index notation", "Number bases", "Equations and inequalities", "Algebraic manipulation", "Matrices", "Variation", "Mensuration", "Symmetry", "Probability"],
  "Form 3": ["Equations and inequalities", "Functions", "Systems of equations", "Coordinate geometry", "Sequences and series", "Exponential and logarithmic functions", "Geometrical construction and loci", "Travel graphs", "Statistics"],
  "Form 4": ["Linear programming", "Vectors", "Trigonometry", "Earth geometry", "Geometrical transformations", "Calculus"],
});

checkFormScope("ICT", ICT_FORM_1_TO_4_TOPICS, {
  "Form 1": ["1.1 Introduction to ICT", "1.2 Components of Computer Systems", "1.3 File Management", "1.4 Basics of Internet and Online Tools", "1.5 Digital Literacy", "1.6 ICT in Business"],
  "Form 2": ["2.1 File Management", "2.2 Productivity Tools", "2.3 Digital Literacy", "2.4 ICT in Business"],
  "Form 3": ["3.1 Website Design", "3.2 Cloud Computing", "3.3 Productivity Tools", "3.4 Cybersecurity"],
  "Form 4": ["4.1 Computer Networking", "4.2 Cloud Computing", "4.3 Cybersecurity", "4.4 Digital Citizenship"],
});

function checkFormUnitScope(
  label: string,
  records: Array<{ form: string; unit: string }>,
  expected: Record<string, string[]>
) {
  for (const form of forms) {
    const normalise = (value: string) => value.trim().toLocaleLowerCase().replace(/\s+/g, " ");
    const actual = [...new Set(records.filter((item) => item.form === form).map((item) => normalise(item.unit)))];
    const wanted = (expected[form] ?? []).map(normalise);
    if (JSON.stringify(actual) !== JSON.stringify(wanted)) {
      failures.push(`${label} ${form} parent-topic scope differs from the official CDC contents. Expected [${wanted.join("; ")}], found [${actual.join("; ")}].`);
    }
  }
}

checkFormUnitScope("Food and Nutrition", FOOD_AND_NUTRITION_FORM_TOPICS, {
  "Form 1": ["1.1 Kitchen and Food Laboratory", "1.2 Nutrition", "1.3 Digestion and Absorption of Nutrients", "1.4 Cooking Food"],
  "Form 2": ["2.1 Practical Planning", "2.2 Recipes", "2.3 Meal Planning", "2.4 Table Setting and Table Etiquettes", "2.5 Packaging", "2.6 Food Additives", "2.7 Stocks, Soups, Sauces and Gravy", "2.8 Convenience Foods", "2.9 Food Storage"],
  "Form 3": ["3.1 Food Contamination", "3.2 Food Spoilage and Poisoning", "3.3 Food Preservation", "3.4 Food Commodities", "3.5 Flour Mixtures"],
  "Form 4": ["4.1 Research in Food and Nutrition", "4.2 Food Service", "4.3 Consumer Education", "4.4 Entrepreneurship"],
});

checkFormUnitScope("Design and Technology Studies", DESIGN_TECHNOLOGY_FORM_TOPICS, {
  "Form 1": ["1.1 SAFETY", "1.2 MATERIALS", "1.3 GRAPHICS", "1.4 ENERGY", "1.5 STRUCTURES", "1.6 MECHANISMS", "1.7 ELECTRONICS", "1.8 DESIGNING", "1.9 ENTREPRENEURSHIP"],
  "Form 2": ["2.1 MATERIALS", "2.2 GRAPHICS", "2.3 ENERGY", "2.4 STRUCTURES", "2.5 MECHANISMS", "2.6 ELECTRONICS", "2.7 DESIGNING", "2.8 ENTREPRENEURSHIP", "2.9 BUSINESS FINANCIAL RECORDS"],
  "Form 3": ["3.1 HARDWARE", "3.2 MANUFACTURING", "3.3 GRAPHICS", "3.4 ENERGY", "3.5 STRUCTURES", "3.6 MECHANISMS", "3.7 ELECTRONICS", "3.8 ENTREPRENEURSHIP"],
  "Form 4": ["4.1 ADHESIVES", "4.2 FINISHES AND FINISHING", "4.3 GRAPHICS", "4.4 ENERGY", "4.5 STRUCTURES", "4.6 MECHANISMS", "4.7 ELECTRONICS"],
});

checkFormUnitScope("Computer Science", COMPUTER_SCIENCE_FORM_TOPICS, {
  "Form 1": ["1.1 Fundamentals of Computing", "1.2 Productivity Tools: Word Processing", "1.3 Data Representation", "1.4 Computer Networks", "1.5 Cybersecurity", "1.6 Data Processing", "1.7 Web Design", "1.8 Digital Citizenship", "1.9 Databases", "1.10 Artificial Intelligence", "1.11 Internet of Things", "1.12 Logic Gates"],
  "Form 2": ["2.1 Productivity Tools", "2.2 Data Representation", "2.3 Introduction to Programming", "2.4 Networking", "2.5 Cybersecurity", "2.6 Algorithms", "2.7 Web Development", "2.8 Database", "2.9 Artificial Intelligence (AI)", "2.10 Internet of Things", "2.11 Robotics"],
  "Form 3": ["3.1 Productivity Tools: Presentation", "3.2 Logic Gates", "3.3 Networking", "3.4 Cybersecurity", "3.5 Programming", "3.6 Web Development", "3.6 Database", "3.7 Artificial Intelligence", "3.8 Internet of Things", "3.9 Mobile Application", "3.10 Cloud Computing", "3.11 Robotics"],
  "Form 4": ["4.1 Computer Systems", "4.2 Productivity Tools: Databases", "4.3 Computer Networking", "4.4 Programming", "4.5 Mobile Application Development", "4.6 Emerging Technologies", "4.7 Cloud Computing"],
});

checkFormUnitScope("Literature in English", LITERATURE_FORM_TOPICS, {
  "Form 1": ["1.1.1 Literature", "1.2.1.1 Forms of Oral Literature", "1.2.1.2 Folktales", "1.2.1.3 Riddles", "1.2.1.4 Proverbs", "1.2.1.5 Songs", "1.2.1.6 Praises", "1.2.1.7 Idioms", "1.2.2.1 Forms of Written Literature", "1.2.2.2 Prose", "1.2.2.3 Drama", "1.2.2.4 Poetry"],
  "Form 2": ["2.1.1.1 Development of Zambian Literature", "2.1.1.2 Themes in Zambian Literature", "2.1.1.3 Zambian Authors", "2.2.1 Prose", "2.2.2 Drama", "2.2.3 Poetry"],
  "Form 3": ["3-4.1.1.1 Novel/Play/Poetry"],
  "Form 4": ["3-4.1.1.1 Novel/Play/Poetry"],
});

checkFormUnitScope("Commerce", COMMERCE_FORM_TOPICS, {
  "Form 1": ["1.1 Commerce", "1.2 Production", "1.3 Home Trade", "1.4 Contracts", "1.5 Entrepreneurship"],
  "Form 2": ["2.1 Entrepreneurship", "2.2 Buying and Selling on Credit", "2.3 International Trade", "2.4 Customs and Excise Authority", "2.5 Online Business", "2.6 Consumer Protection"],
  "Form 3": ["3.1 Business Units", "3.2 Capital Markets", "3.3 Banking and Finance", "3.4 Insurance"],
  "Form 4": ["4.1 Communication", "4.2 Transport", "4.3 Warehousing", "4.4 Advertising"],
});

checkFormUnitScope("Principles of Accounts", PRINCIPLES_OF_ACCOUNTS_FORM_TOPICS, {
  "Form 1": ["1.1 PRINCIPLES OF ACCOUNTS", "1.2 ETHICS", "1.3 BUSINESS TRANSACTIONS", "1.4 THE LEDGER", "1.5 BOOKS OF PRIME ENTRY"],
  "Form 2": ["2.1 BOOKS OF PRIME ENTRY", "2.2 TRIAL BALANCE", "2.3 CAPITAL AND REVENUE RECEIPTS AND EXPENDITURE", "2.4 FINANCIAL STATEMENTS OF A SOLE TRADER", "2.5 INTRODUCTION TO ACCOUNTING RATIOS"],
  "Form 3": ["3.1 ADJUSTMENTS TO FINANCIAL STATEMENTS", "3.2 BANK RECONCILIATION", "3.3 LIMITATIONS OF THE TRIAL BALANCE", "3.4 CONTROL ACCOUNTS", "3.5 ADJUSTMENTS TO FINANCIAL STATEMENTS"],
  "Form 4": ["4.1 ACCOUNTS OF NON-PROFIT MAKING ORGANISATIONS/CLUB ACCOUNTS", "4.2 PARTNERSHIP ACCOUNTS", "4.3 INCOMPLETE RECORDS AND SINGLE ENTRY", "4.4 MANUFACTURING ACCOUNTS", "4.5 DATA PROCESSING SYSTEMS IN ACCOUNTING"],
});

checkFormUnitScope("Zambian Languages", ZAMBIAN_LANGUAGES_FORM_TOPICS, {
  "Form 1": ["1.1 Listening and Speaking", "1.2 Reading", "1.3 Writing", "1.4 Language Structure", "1.5 Translation"],
  "Form 2": ["2.1 Listening and Speaking", "2.2 Reading", "2.3 Writing", "2.4 Language Structure", "2.5 Translation"],
  "Form 3": ["3.1 Listening and Speaking", "3.2 Reading", "3.3 Writing", "3.4 Language Structure", "3.5 Translation"],
  "Form 4": ["4.1 Listening and Speaking", "4.2 Reading", "4.3 Writing", "4.4 Language Structure", "4.5 Translation"],
});

checkFormUnitScope("Hospitality Management", HOSPITALITY_MANAGEMENT_FORM_TOPICS, {
  "Form 1": ["1.1 Introduction to hospitality", "1.2 Front office operations", "1.3 Food and beverages operations", "1.4 Housekeeping operations", "1.5 Cosmetology", "1.6 Entrepreneurship"],
  "Form 2": ["2.1 Introduction to hospitality", "2.2 Front office", "2.3 Housekeeping", "2.4 Food and beverage services", "2.5 Cosmetology", "2.6 Entrepreneurship"],
  "Form 3": ["3.1 Health and Safety", "3.2 Food safety", "3.3 Customer care", "3.4 Cosmetology", "3.5 Professional conduct", "3.6 Communication", "3.7 Security in hospitality", "3.8 Entrepreneurship"],
  "Form 4": ["4.1 Components of hospitality industry", "4.2 Principles of food preparation", "4.3 Gastronomy", "4.4 Management", "4.5 Entrepreneurship"],
});

checkFormUnitScope("Travel and Tourism", TRAVEL_AND_TOURISM_FORM_TOPICS, {
  "Form 1": ["1.1 Introduction to Travel and Tourism Industry", "1.2 Tourists", "1.3 Motivation in Tourism", "1.4 Tourism Products and Services"],
  "Form 2": ["2.1 Tourism Destination - Zambia", "2.2 Tourism Destination Planning", "2.3 Intermediaries in Tourism", "2.4 Seasonality in Tourism", "2.5 Impacts of Tourism"],
  "Form 3": ["3.1 Sustainable Tourism", "3.2 Hotels and Lodges", "3.3 Hotel Departments", "3.4 Customer Care in Travel and Tourism", "3.5 Events Planning in Tourism", "3.6 Marketing and Promotions in Tourism"],
  "Form 4": ["4.1 Tour Guiding", "4.2 Safari and Tour Operators", "4.3 Global Issues in Tourism", "4.4 Entrepreneurship"],
});

checkFormUnitScope("Fashion and Fabrics", FASHION_TOPICS, {
  "Form 1": ["Introduction to textile and clothing", "Fashion and Fabrics Workroom", "Personal Hygiene and Fashion", "Clothing", "Tools and Equipment", "Fibres and Fabrics", "Clothing Designs", "Construction Processes", "Garment Construction"],
  "Form 2": ["Safety", "Grooming", "Wardrobe Planning", "Tools and Equipment", "Fibres, Yarns and Fabrics", "Colour Application", "Textile Design", "Construction Processes", "Crafts", "Clothing", "Consumer Education"],
  "Form 3": ["Grooming and Personal Hygiene", "Wardrobe Planning", "Tools and Equipment", "Fibres, Yarns and Fabrics", "Textile Design", "Pattern Drafting", "Construction Processes"],
  "Form 4": ["Wardrobe Planning", "Fibres, Yarns and Fabrics", "Pattern Drafting", "Crafts", "Embroidery and Soft Furnishings", "Care and Maintenance of Clothes and other Textile Products", "Consumer Education", "Entrepreneurship"],
});

checkFormUnitScope("Physical Education", PE_TOPICS, {
  "Form 1": ["History of Physical Education and Sport", "Physical Education and Health", "Sports Facilities and Equipment", "Movements and Perceptual Motor Learning", "Fitness Activities", "Gymnastics", "Recreational Games and Activities", "Swimming", "Sports Skills and Activity Development", "Anatomy and Physiology", "Sports Biomechanics", "Entrepreneurship in Sport"],
  "Form 2": ["History of Physical Education and Sport", "Physical Education and Health", "Fitness Activities", "Gymnastics", "Recreational Games and Activities", "Organisation and Management of Games and Sports Events", "Swimming", "Sports Skills and Activities Development", "Anatomy and Physiology", "Sports Biomechanics", "Entrepreneurship in Sports"],
  "Form 3": ["Physical Education and Health", "Fitness Activities", "Gymnastics", "Combative Activities", "Organisation and Management of Games and Sports Events", "Sports Nutrition", "Sports Skills and Activities Development", "Anatomy and Physiology", "Sports Biomechanics", "Orienteering", "Entrepreneurship in Sports"],
  "Form 4": ["Sports Facilities and Equipment", "Fitness Activities", "Organisation and Management of Games and Sports Events", "Sports Skills and Activities Development", "Anatomy and Physiology", "Sports Biomechanics", "Orienteering", "Entrepreneurship"],
});

checkFormUnitScope("Music Arts", MUSIC_TOPICS, {
  "Form 1": ["Musical Arts and Society", "Rhythm", "Pitch", "Intervals", "Melody", "Form", "Musical Terms and Signs", "Harmony", "Tone Colour (Timbre)", "Voice", "Musical Instruments", "Musical Arts and Technology"],
  "Form 2": ["World Music", "Rhythm", "Pitch", "Intervals", "Melody", "Form", "Musical Terms and Signs", "Harmony", "Texture", "Conducting", "Voice", "Musical Instruments", "Musical Arts and Technology"],
  "Form 3": ["World Music", "Pitch", "Melody", "Form", "Modulation", "Texture", "Musical Terms and Signs", "Harmony", "Voice", "Musical Instruments", "Musical Arts and Technology"],
  "Form 4": ["World Music", "Harmony", "Voice", "Musical Instruments", "Dance", "Musical Arts and Technology", "Entrepreneurship"],
});

checkFormUnitScope("French Language", FRENCH_TOPICS, {
  "Form 1": ["1.1 Phonetics", "1.2 Greetings", "1.3 Identification", "1.4 Ownership", "1.5 Family", "1.6 Attributes of a person or a thing", "1.7 Numeracy", "1.8 Preferences", "1.9 Localisation and Movement", "1.10 Accommodation and Hygiene", "1.11 My School", "1.12 Daily Activities", "1.13 The Past", "1.14 Weather"],
  "Form 2": ["2.1 Permission and Prohibition", "2.2 Possibility and impossibility", "2.3 Leisure Activities", "2.4 Communication and Technology", "2.5 Post Office", "2.6 Hotels and restaurants", "2.7 Hospital", "2.8 Transport", "2.9 Police", "2.10 Ownership", "2.11 Preferences"],
  "Form 3": ["3.1 Shopping", "3.2 Sports", "3.3 Banking", "3.4 Communication and Technology", "3.5 Opinions", "3.6 Information", "3.7 Accommodation", "3.8 Events", "3.9 Obligation", "3.10 Immigration and customs", "3.11 Numeracy"],
  "Form 4": ["4.1 Encounter", "4.2 Tourism", "4.3 Music", "4.4 Narration", "4.5 The Future", "4.6 Employment", "4.7 Democracy", "4.8 Education and technology", "4.9 Health", "4.10 Environment"],
});

const expectedEnglishComponents: Record<string, Record<string, number>> = {
  "Form 1": { "Listening and Speaking": 14, "Reading Comprehension": 1, "Composition": 7, "Structure": 20, "Summary": 6 },
  "Form 2": { "Listening and Speaking": 11, "Reading Comprehension": 1, "Composition": 9, "Structure": 13, "Summary": 1 },
  "Form 3": { "Listening and Speaking": 7, "Reading Comprehension": 1, "Composition": 11, "Structure": 7, "Summary": 4 },
  "Form 4": { "Listening and Speaking": 5, "Reading Comprehension": 1, "Composition": 9, "Structure": 4, "Summary": 3 },
};
for (const form of forms) {
  for (const [component, expected] of Object.entries(expectedEnglishComponents[form])) {
    const actual = ENGLISH_FORM_1_TO_4_TOPICS.filter(
      (topic) => topic.form === form && topic.component === component
    ).length;
    if (actual !== expected) failures.push(`English Language ${form} ${component} should have ${expected} syllabus entries; found ${actual}.`);
  }
}

const expectedCbcTopicCounts: Record<string, number[]> = {
  "Mathematics I": [9, 7, 10, 6],
  "Mathematics II": [13, 9, 9, 6],
  "ICT": [6, 4, 4, 4],
  "Agricultural Science": [13, 10, 8, 11],
  "Biology": [20, 18, 18, 11],
  "Chemistry": [4, 5, 5, 4],
  "Physics": [18, 13, 16, 8],
  "Civic Education": [10, 12, 8, 9],
  "Religious Education": [6, 6, 6, 6],
  "Geography": [7, 4, 7, 9],
  "History": [8, 6, 5, 6],
  "Art and Design": [14, 12, 10, 11],
  "Food and Nutrition": [7, 9, 5, 4],
  "Fashion and Fabrics": [9, 11, 7, 8],
  "Physical Education": [12, 11, 11, 8],
  "Music Arts": [12, 13, 11, 7],
  "French Language": [14, 11, 11, 10],
  "Hospitality Management": [6, 6, 8, 5],
  "Travel and Tourism": [4, 5, 6, 4],
  "Commerce": [5, 6, 4, 4],
  "Principles of Accounts": [5, 5, 5, 5],
  "Zambian Languages": [5, 5, 5, 5],
  "Literature in English": [12, 6, 4, 4],
  "English Language": [48, 35, 30, 22],
  "Computer Science": [12, 11, 12, 7],
  "Design and Technology Studies": [9, 9, 8, 7],
};

for (const [subjectName, expectedCounts] of Object.entries(expectedCbcTopicCounts)) {
  const subject = CBC_SUBJECTS.find((item) => item.name === subjectName);
  const aliases = subject?.topicSubjects ?? [subjectName];
  forms.forEach((form, index) => {
    const grade = CBC_FORM_TO_GRADE[form];
    const actual = CBC_FORM_TOPICS.filter(
      (topic) => topic.grade === grade && aliases.includes(topic.subject)
    ).length;
    if (actual !== expectedCounts[index]) {
      failures.push(`${subjectName} ${form} should contain ${expectedCounts[index]} audited topic records; found ${actual}.`);
    }
  });
}

if (CBC_SUBJECTS.length !== 26) {
  failures.push(`The ordinary Form 1–4 CBC catalogue should contain 26 subject entries; found ${CBC_SUBJECTS.length}.`);
}
if (CBC_SUBJECTS.some((subject) => subject.name === "Braille")) {
  failures.push("Braille must remain separate from ordinary pathway subjects until the Form 1–4 Braille syllabus is mapped.");
}
if (!CBC_SPECIAL_EDUCATION_SUBJECTS.some((subject) => subject.name === "Braille")) {
  failures.push("The specialist Braille syllabus must remain discoverable in the special-education catalogue.");
}

for (const source of CBC_OFFICIAL_SYLLABUS_SOURCES) {
  if (source.kasukuluTopicAudit !== "scope-checked") {
    failures.push(`Official source "${source.subject}" is not marked scope-checked.`);
  }
}
const officialSourceNames = new Set(CBC_OFFICIAL_SYLLABUS_SOURCES.map((source) => source.subject));
const officialSourceAliases: Record<string, string> = {
  "Information and Communication Technology (ICT)": "ICT",
  "Physical Education": "Physical Education and Sport",
  "Commerce": "Commerce and Principles of Accounts",
  "Principles of Accounts": "Commerce and Principles of Accounts",
};
for (const subject of CBC_SUBJECTS) {
  if (subject.topicAuditStatus !== "scope-checked") {
    failures.push(`CBC subject "${subject.name}" is not marked scope-checked.`);
  }
  const sourceName = officialSourceAliases[subject.name] ?? subject.name;
  if (!officialSourceNames.has(sourceName)) {
    failures.push(`CBC subject "${subject.name}" has no official CDC syllabus source record.`);
  }
}

const cbcIds = new Set<string>();
const cbcNames = new Set<string>();
for (const subject of CBC_SUBJECTS) {
  if (cbcIds.has(subject.id)) failures.push(`Duplicate CBC subject id: ${subject.id}`);
  cbcIds.add(subject.id);
  if (cbcNames.has(subject.name)) failures.push(`Duplicate CBC subject name: ${subject.name}`);
  cbcNames.add(subject.name);
}

for (const topic of CBC_FORM_TOPICS) {
  const hasSubjectMapping = CBC_SUBJECTS.some((subject) =>
    (subject.topicSubjects ?? [subject.name]).includes(topic.subject)
  );
  if (!hasSubjectMapping) {
    failures.push(`CBC topic "${topic.title}" (${topic.grade} · ${topic.subject}) has no matching subject-catalogue mapping.`);
  }
}

for (const subject of CBC_SUBJECTS.filter((item) => item.topicAuditStatus === "scope-checked")) {
  const aliases = subject.topicSubjects ?? [subject.name];
  for (const form of forms) {
    const grade = CBC_FORM_TO_GRADE[form];
    const count = CBC_FORM_TOPICS.filter(
      (topic) => topic.grade === grade && aliases.includes(topic.subject)
    ).length;
    if (count === 0) failures.push(`Scope-checked subject "${subject.name}" has no topics in ${form}.`);
  }
}

const counts = new Map<string, number>();
for (const topic of ECZ_TOPICS) {
  counts.set(topic.grade, (counts.get(topic.grade) ?? 0) + 1);
}

console.log(`Curriculum audit: ${ECZ_TOPICS.length} total topic records, ${ids.size} unique ids, ${TUTORS.length} tutor profiles.`);
for (const [grade, count] of [...counts.entries()].sort(([a], [b]) => a.localeCompare(b))) {
  console.log(`  ${grade}: ${count} topics`);
}

const cbcContentGaps = CBC_FORM_TOPICS.filter((topic) =>
  !topic.learningPoints?.length ||
  /study .* as presented in the 2024|study the official .* syllabus topic/i.test(topic.summary)
);
console.log(`CBC topic learning-content coverage: ${CBC_FORM_TOPICS.length - cbcContentGaps.length}/${CBC_FORM_TOPICS.length} topics have explicit learning points and non-generic summaries.`);
if (cbcContentGaps.length) {
  console.warn("CBC topic content still needing detailed CDC learning-point review:");
  for (const topic of cbcContentGaps.slice(0, 80)) {
    console.warn("  - " + topic.grade + " · " + topic.subject + " · " + topic.title);
  }
  if (cbcContentGaps.length > 80) console.warn("  - ...and " + (cbcContentGaps.length - 80) + " more.");
}

console.log(`CBC Form 1–4 topic records: ${CBC_FORM_TOPICS.length}`);
for (const subject of CBC_SUBJECTS) {
  const aliases = subject.topicSubjects ?? [subject.name];
  const count = CBC_FORM_TOPICS.filter((topic) => aliases.includes(topic.subject)).length;
  console.log(`  ${subject.name}: ${count} topic records · ${subject.topicAuditStatus ?? "status missing"}`);
}

if (failures.length) {
  console.error(`\nCurriculum audit failed with ${failures.length} issue(s):`);
  for (const failure of failures.slice(0, 100)) console.error(`- ${failure}`);
  if (failures.length > 100) console.error(`- ...and ${failures.length - 100} more.`);
  process.exitCode = 1;
} else {
  console.log("Curriculum structure, subject mappings, audited scope lists and tutor references are valid.");
}
