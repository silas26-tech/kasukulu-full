import type { FormTopic } from './formTypes.ts';

// Topic headings and Form placement follow the 2024 CDC Literature in English
// Form 1–4 syllabus. Forms 3–4 share the prescribed-text study component.
export const LITERATURE_FORM_TOPICS: FormTopic[] = [
  // Form 1 — Introduction to Literature and Types of Literature
  {
    id: "lit-form1-01", form: "Form 1", unit: "1.1.1 Literature", title: "Meaning and Functions of Literature",
    summary: "Define literature, distinguish it from English Language and explain its personal, social and cultural functions.",
    keyPoints: ["Explain different definitions of literature", "Distinguish Literature as a subject from English Language", "Relate literature's functions to real-life situations"],
  },
  {
    id: "lit-form1-02", form: "Form 1", unit: "1.2.1.1 Forms of Oral Literature", title: "Forms of Oral Literature",
    summary: "Explore oral literature as spoken and performed works passed between generations.",
    keyPoints: ["Identify folktales, praises, proverbs, idioms and riddles", "Explain how oral literature is transmitted", "Use oral forms in suitable linguistic contexts"],
  },
  {
    id: "lit-form1-03", form: "Form 1", unit: "1.2.1.2 Folktales", title: "Folktales",
    summary: "Understand, tell, analyse and perform folktales from different traditions.",
    keyPoints: ["Identify types and functions of folktales", "Analyse characters, setting, plot, themes and moral lessons", "Narrate and act out folktales"],
  },
  {
    id: "lit-form1-05", form: "Form 1", unit: "1.2.1.3 Riddles", title: "Riddles",
    summary: "Explore riddles as oral literature and use them to develop observation, memory and creative thinking.",
    keyPoints: ["Explain different types and functions of riddles", "Solve and interpret riddles", "Create and use riddles in appropriate contexts"],
  },
  {
    id: "lit-form1-06", form: "Form 1", unit: "1.2.1.4 Proverbs", title: "Proverbs",
    summary: "Interpret proverbs and apply their wisdom in speech, writing and everyday situations.",
    keyPoints: ["Explain the meaning and functions of proverbs", "Interpret proverbs in context", "Use proverbs in dialogue, stories, debates and essays"],
  },
  {
    id: "lit-form1-07", form: "Form 1", unit: "1.2.1.5 Songs", title: "Songs",
    summary: "Study the purposes and forms of songs and develop skills in analysing, performing and composing them.",
    keyPoints: ["Classify songs by purpose and occasion", "Analyse meaning, language, message and structure", "Perform and compose songs"],
  },
  {
    id: "lit-form1-08", form: "Form 1", unit: "1.2.1.6 Praises", title: "Praises",
    summary: "Explore praises as oral literature and practise understanding, reciting, analysing and composing them.",
    keyPoints: ["Identify types and functions of praises", "Recite and analyse praises", "Compose praises for appropriate subjects and contexts"],
  },
  {
    id: "lit-form1-09", form: "Form 1", unit: "1.2.1.7 Idioms", title: "Idioms",
    summary: "Understand idiomatic expressions and use them appropriately in different linguistic contexts.",
    keyPoints: ["Explain the meaning of idioms", "Distinguish literal and intended meanings", "Use idioms in dialogue and role play"],
  },
  {
    id: "lit-form1-04", form: "Form 1", unit: "1.2.2.1 Forms of Written Literature", title: "Forms of Written Literature",
    summary: "Distinguish written literature and recognise its main forms: prose, drama and poetry.",
    keyPoints: ["Explain written literature", "Distinguish prose, drama and poetry", "Identify basic features of each form"],
  },
  {
    id: "lit-form1-10", form: "Form 1", unit: "1.2.2.2 Prose", title: "Prose",
    summary: "Explore prose and its basic structure, including fiction, non-fiction and the elements of a story.",
    keyPoints: ["Identify prose and its forms", "Recognise plot, character, setting and theme", "Read and compose short prose texts"],
  },
  {
    id: "lit-form1-11", form: "Form 1", unit: "1.2.2.3 Drama", title: "Drama",
    summary: "Understand drama as written literature intended for performance and identify its basic elements.",
    keyPoints: ["Identify plot, characters, dialogue, setting and theme", "Recognise stage directions and dramatic structure", "Perform short plays"],
  },
  {
    id: "lit-form1-12", form: "Form 1", unit: "1.2.2.4 Poetry", title: "Poetry",
    summary: "Explore poetry, its forms and basic elements, and practise reading, performing and composing poems.",
    keyPoints: ["Identify forms and elements of poetry", "Recognise imagery, metaphor, verse and stanza", "Perform and compose simple poems"],
  },

  // Form 2 — Zambian Literature and Genres of Literature
  {
    id: "lit-form2-05", form: "Form 2", unit: "2.1.1.1 Development of Zambian Literature", title: "Development of Zambian Literature",
    summary: "Explore the development of Zambian literature before and after independence and its historical, cultural and social contexts.",
    keyPoints: ["Describe the development of Zambian literature", "Explore Zambian oral traditions", "Analyse the messages and values in oral traditions"],
  },
  {
    id: "lit-form2-10", form: "Form 2", unit: "2.1.1.2 Themes in Zambian Literature", title: "Themes in Zambian Literature",
    summary: "Identify themes in Zambian literature and relate them to contemporary life and society.",
    keyPoints: ["Identify themes such as identity, culture, colonialism and independence", "Explain how themes are developed in literary works", "Relate literary themes to contemporary society"],
  },
  {
    id: "lit-form2-06", form: "Form 2", unit: "2.1.1.3 Zambian Authors", title: "Zambian Authors, Playwrights and Poets",
    summary: "Explore prominent Zambian authors, playwrights and poets and their contributions to literature.",
    keyPoints: ["Identify prominent Zambian writers and selected works", "Discuss their contributions to Zambian literature", "Relate their works to historical and cultural contexts"],
  },
  {
    id: "lit-form2-07", form: "Form 2", unit: "2.2.1 Prose", title: "Prose",
    summary: "Analyse prose through its setting, plot, characterisation, themes and point of view, and compose prose stories.",
    keyPoints: ["Identify elements and points of view in prose", "Analyse prose and interpret themes", "Compose original prose stories"],
  },
  {
    id: "lit-form2-08", form: "Form 2", unit: "2.2.2 Drama", title: "Drama",
    summary: "Study types and elements of drama and analyse and perform dramatic works.",
    keyPoints: ["Identify types and elements of drama", "Analyse plot, character, theme, dialogue, setting, acts, scenes and staging", "Analyse and dramatise plays"],
  },
  {
    id: "lit-form2-09", form: "Form 2", unit: "2.2.3 Poetry", title: "Poetry",
    summary: "Study types and elements of poetry and develop skills in interpretation, performance and composition.",
    keyPoints: ["Identify types and elements of poetry", "Analyse imagery, metaphor, themes, stanzas and verses", "Recite, analyse and compose poems"],
  },

  // Forms 3–4 — Selected Prescribed Text
  {
    id: "lit-form3-10", form: "Form 3", unit: "3-4.1.1.1 Novel/Play/Poetry", title: "Background and Context of Prescribed Texts",
    summary: "Study the background of a selected prescribed novel, play or poem, including its author, historical and cultural context and synopsis.",
    keyPoints: ["Research the author's biography and works", "Explain the historical, cultural and literary context", "Read and discuss the prescribed text"],
  },
  {
    id: "lit-form3-11", form: "Form 3", unit: "3-4.1.1.1 Novel/Play/Poetry", title: "Analysis of Prescribed Texts",
    summary: "Analyse prescribed texts using evidence from the text and relevant literary elements.",
    keyPoints: ["Analyse plot, characterisation, setting and themes", "Examine literary devices, mood, tone, diction and style", "Relate lessons from texts to contemporary society"],
  },
  {
    id: "lit-form3-12", form: "Form 3", unit: "3-4.1.1.1 Novel/Play/Poetry", title: "Dramatisation of Prescribed Texts",
    summary: "Interpret a prescribed text through performance, staging, voice, gestures and costumes.",
    keyPoints: ["Select and prepare a passage for performance", "Use staging, costumes, voice projection and gestures", "Dramatise the selected text effectively"],
  },
  {
    id: "lit-form3-13", form: "Form 3", unit: "3-4.1.1.1 Novel/Play/Poetry", title: "Creative Story Writing",
    summary: "Create an original story in prose, play or poem form using literary techniques developed through text study.",
    keyPoints: ["Develop a plot, characters and themes", "Use appropriate literary devices and diction", "Draft, review, write and present a story"],
  },
  {
    id: "lit-form4-13", form: "Form 4", unit: "3-4.1.1.1 Novel/Play/Poetry", title: "Background and Context of Prescribed Texts",
    summary: "Study the background of a selected prescribed novel, play or poem, including its author, historical and cultural context and synopsis.",
    keyPoints: ["Research the author's biography and works", "Explain the historical, cultural and literary context", "Read and discuss the prescribed text"],
  },
  {
    id: "lit-form4-14", form: "Form 4", unit: "3-4.1.1.1 Novel/Play/Poetry", title: "Analysis of Prescribed Texts",
    summary: "Analyse prescribed texts using evidence from the text and relevant literary elements.",
    keyPoints: ["Analyse plot, characterisation, setting and themes", "Examine literary devices, mood, tone, diction and style", "Relate lessons from texts to contemporary society"],
  },
  {
    id: "lit-form4-15", form: "Form 4", unit: "3-4.1.1.1 Novel/Play/Poetry", title: "Dramatisation of Prescribed Texts",
    summary: "Interpret a prescribed text through performance, staging, voice, gestures and costumes.",
    keyPoints: ["Select and prepare a passage for performance", "Use staging, costumes, voice projection and gestures", "Dramatise the selected text effectively"],
  },
  {
    id: "lit-form4-16", form: "Form 4", unit: "3-4.1.1.1 Novel/Play/Poetry", title: "Creative Story Writing",
    summary: "Create an original story in prose, play or poem form using literary techniques developed through text study.",
    keyPoints: ["Develop a plot, characters and themes", "Use appropriate literary devices and diction", "Draft, review, write and present a story"],
  },
];
