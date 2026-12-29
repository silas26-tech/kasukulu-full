# Native curriculum source register and coverage audit

Last reviewed: 29 December 2026

This register separates official curriculum structure, Kasukulu topic catalogues and content still awaiting review. A source link does not mean Kasukulu has reproduced the full syllabus. The Ministry's Curriculum Development Centre (CDC) develops teaching syllabi; ECZ publishes assessment schemes and examination guidance.

## Official primary sources

### Lower Primary: Grades 1–3

- Source: Ministry of Education / Curriculum Development Centre, *Lower Primary Education Syllabi, Grades 1–3* (2024).
- Official PDF: https://www.edu.gov.zm/wp-content/uploads/2025/04/LOWER-PRIMARY-SYLLABI-GRADE-1-3-FINAL-CAMERA-REDY-1.pdf
- Official structure used in the native catalogue:
  - English Language
  - Zambian Languages
  - Mathematics and Science (integrated learning area)
  - Creative and Technology Studies (integrated learning area)
- The native app currently shows these learning areas but does not expose the old, unreviewed Primary topic draft as a verified CBC syllabus. Grade-specific topic extraction and teacher review remain required.

### Upper Primary: Grades 4–6

- Expressive Arts (2024), Ministry/CDC:
  https://www.edu.gov.zm/wp-content/uploads/2025/02/EXPRESSIVE-ARTS_UPPER-PRIMARY-FINALISED-31-01-25.pdf
- Technology Studies (2024), Ministry/CDC:
  https://www.edu.gov.zm/wp-content/uploads/2025/04/TECHNOLOGY-STUDIES-UPPER-PRIMARY.pdf
- The Lower Primary syllabus explains the transition to separate upper-primary subjects: English Language, Zambian Language, Mathematics, Science, Social Studies, Technology Studies, Home Economics and Expressive Arts.
- The CDC Digital Library's Primary Education syllabus collection now lists 12 primary syllabus resources, including the 2024 Lower Primary syllabus and Grade 4–6 subject syllabi. The older Ministry New Curriculum landing page still says primary documents will be added soon; for primary syllabus availability, use the CDC's maintained library catalogue as the current source register.
- Grade 4–6 official syllabus records located in the CDC library:
  - English Language: https://library.cdcrepository.info/resource.php?id=251
  - Zambian Languages: https://library.cdcrepository.info/resource.php?id=256
  - Mathematics: https://library.cdcrepository.info/resource.php?id=253
  - Science: https://library.cdcrepository.info/resource.php?id=254
  - Social Studies: https://library.cdcrepository.info/resource.php?id=255
  - Technology Studies: https://library.cdcrepository.info/resource.php?id=246
  - Expressive Arts: https://library.cdcrepository.info/resource.php?id=252
  - Home Economics and Hospitality (catalogued under Hospitality Management): https://library.cdcrepository.info/resource.php?id=273
- Lower Primary Grades 1–3 combined syllabus: https://library.cdcrepository.info/resource.php?id=239. It provides the grade-band source for the integrated learning areas listed above. The syllabus includes grade-specific content that must be transcribed carefully; do not treat a combined grade-band PDF as proof that a grade/topic mapping has already been imported.
- The native app marks the primary learning-area/subject source as located. This means an authoritative syllabus document has been found, not that every grade-specific topic has been transcribed, teacher-reviewed or made learner-ready. Topic packs remain pending until extraction, grade mapping and quality review are complete.
- First native topic import completed across Grades 4–6: Grade 4 has 47 topics, Grade 5 has 48 and Grade 6 has 48 (143 total), transcribed and paraphrased from each grade's own section of the CDC 2024 *Zambian Languages Primary School Syllabus, Grades 4–6* (resource 256). Source PDF: https://library.cdcrepository.info/resource.php?download=1&id=256. The syllabus structure includes listening and speaking, reading, vocabulary, comprehension, writing and language structure. These entries are a topic catalogue, not a claim that all full lesson notes, exercises or teacher-reviewed examples are complete.
- The other seven upper-primary subjects and Lower Primary now have official CDC syllabus PDFs located in the CDC Digital Library. Their grade-specific topic records still need transcription and review from their own source PDFs.
- The CDC Digital Library's live browse catalogue currently reports 43 Grade 1 resources, 40 Grade 2 resources, 1 Grade 3 resource, 47 Grade 4 resources, 0 Grade 5 resources and 2 Grade 6 resources. These are changing repository counts, not a complete syllabus coverage guarantee. In particular, Grade 5 has no teaching modules currently listed; do not infer or invent missing Grade 5 content from Grade 4 or Grade 6.
- Grade 4 catalogue: https://library.cdcrepository.info/browse.php?grade=g4&level=primary
- Grade 5 catalogue: https://library.cdcrepository.info/browse.php?grade=g5&level=primary
- Grade 6 catalogue: https://library.cdcrepository.info/browse.php?grade=g6&level=primary
- The 2023 Zambia Education Curriculum Framework allocates Grade 4–6 learning time to English Language, Mathematics, Science, Zambian Language, Social Studies, Technology Studies and the combined Expressive Arts/Home Economics area. See the CDC framework section 4.2.2.2; keep the combined time-allocation relationship visible when building the upper-primary experience.

## Ordinary Level CBC: Forms 1–4

- Official Ministry Directorate of Curriculum Development syllabus index:
  https://www.edu.gov.zm/?page_id=1142
- New Curriculum page:
  https://www.edu.gov.zm/?page_id=8082
- Kasukulu maps Form 1 to Grade 8, Form 2 to Grade 9, Form 3 to Grade 10 and Form 4 to Grade 11. This is the existing app's storage/display mapping; Forms remain the curriculum labels.
- Native Form catalogue: 961 topic records across 26 subjects, ported from the existing web app's learner-facing buildFormSyllabusTopics() feed (Grade 8: 288; Grade 9: 249; Grade 10: 233; Grade 11: 191).
- Inclusion rule: only the 26 subjects marked scope-checked in src/data/cbcCurriculum.ts are included. Their summaries and learning points are Kasukulu learner-friendly explanations; this is a scope/topic catalogue, not a copy of the Ministry PDF.
- Native status label: “CBC topic catalogue · scope checked against CDC syllabus”.
- This scope check is not a claim that every lesson, exercise, practical or assessment item is complete.

## Advanced Level: Forms 5–6

- 2023 Zambia Education Curriculum Framework (CDC Digital Library):
  https://library.cdcrepository.info/general-resource.php?id=1
- Ministry A-Level announcement (December 2026), naming 12 specialist areas:
  https://www.edu.gov.zm/?p=10772
- ZNBC report (30 November 2026) describing the five broad A-Level clusters and cautioning against treating unconfirmed circulating lists as final:
  https://znbc.co.zm/?p=16755
- The 2023 framework describes five broad A-Level pathway clusters and lists 26 subjects. The Ministry's December 2026 announcement names 12 specialist areas. ZNBC's 30 November report still describes five broad clusters. The native catalogue therefore keeps the five clusters and 12 announced specialist areas separate; it does not assume an unissued mapping between them:
  1. Natural Sciences
  2. Agricultural Science
  3. Computer Science
  4. Design and Technology
  5. Business Studies
  6. Social Sciences and Languages
  7. Performing and Creative Arts
  8. Physical Education and Sports
  9. Hospitality Management
  10. Travel and Tourism
  11. Textile Design and Technology
  12. Nutrition and Food Technology
- The native app records the 12 specialist areas named in the Ministry announcement, the five broad framework clusters and the 26 subjects listed in the framework. It does not invent cluster mappings or subject-to-pathway combinations. Those combinations must follow the latest approved Ministry guidance and the subjects actually offered by a school.
- Existing Kasukulu A-Level topic modules currently provide 188 draft topics in 10 subject labels. Their status is REVIEW_REQUIRED until checked against the corresponding final A-Level teaching syllabi. The other official A-Level subject cards remain visible with “topic pack not yet connected”.
- A-Level must remain separate from Grade 12 and Forms 1–4.

## ECZ assessment sources

- ECZ Guidelines & Circulars:
  https://www.exams-council.org.zm/guidlines/
- ECSEOL 2026 Practical Subjects SBA Guidelines:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/ECSEOL-Practical-Subjects-SBA-Guidelines-.pdf
- ECSEOL 2026 Assessment Schemes:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/ECSEOL-Assessment-Schemes.pdf
- EPSC 2026 SBA Guidelines:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/EPSC-SBA-Guidelines.pdf
- EPSC 2026 Assessment Schemes:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/EPSC-Assessment-Schemes.pdf
- ECZ's 2026 ECSEOL practical-subject guidelines require school-based assessment in Forms 1, 2 and 3, with no SBA in Form 4; the SBA component contributes 30% to the subject's final score. Teachers set, supervise, assess and record official tasks. Kasukulu practical activities are supplementary practice, not official SBA tasks.
- The 2026 EPSC assessment scheme assigns 30% to SBA and 70% to the examination. Native Primary practical guides are not yet mapped to those official tasks.
- Use ECZ assessment schemes for assessment structure, competencies and examination design. Do not treat them as substitutes for CDC teaching syllabi.

## Transition and legacy handling

- The Ministry says the 2023 curriculum is being implemented in phases:
  https://www.edu.gov.zm/?p=6801
- Existing Grade 7 and Grade 12 content in Kasukulu belongs to legacy/transition catalogues. The native UI labels those records as legacy review items; they must not be silently mixed into new CBC Forms.
- Existing src/data/primarySyllabus.ts explicitly notes that several Primary subject drafts need teacher review against current CDC syllabi, and that some Creative & Technology Studies content follows an older 2013 syllabus. Those draft records are not promoted as verified native CBC topics.

## Native coverage summary

| Level | What is connected | Status |
|---|---|---|
| Grades 1–3 | Four official learning-area cards | Official combined CDC syllabus located; grade-specific topic import and review pending |
| Grades 4–6 | Eight official CDC syllabus subjects | The CDC Digital Library now lists all eight upper-primary syllabus PDFs. Grade 4–6 Zambian Languages has 143 topic records imported; the other seven subject packs still need transcription and review. |
| Grade 7 | Existing legacy catalogue | Transition review required |
| Grades 8–11 | 961 topics across 26 scope-checked CBC subjects | Connected |
| Grade 12 | Existing legacy catalogue | Keep separate; review required |
| A-Level | 12 announced pathways, 26 official framework subject cards, 188 draft topics in 10 subjects | Pathway combinations and topic packs require final-source review |

## Rules for future curriculum additions

1. Record the official CDC/Ministry teaching-syllabus source and publication year.
2. Keep the exact grade/form placement; never infer a topic's grade from its title.
3. Keep subject names and pathway names separate from topic labels.
4. Preserve the official learning area integration where the syllabus specifies it.
5. Mark records SCOPE_CHECKED, REVIEW_REQUIRED or SOURCE_PENDING; never mark draft content as verified.
6. Cross-check assessment content separately against ECZ assessment schemes.
7. Keep a subject visible with a pending message rather than showing invented or legacy topics.


## Additional official source verification — 29 December 2026

### Primary Grades 1–6

- Ministry New Curriculum downloads page:
  https://www.edu.gov.zm/?page_id=8082
  - The older Ministry landing page still says Primary documents will be added soon, but the maintained CDC Digital Library has since published the Primary syllabus PDFs below. Use the CDC Digital Library as the current source of truth for Primary syllabus availability.
  - It lists finalized Form 1–6 syllabi separately.
- Ministry Directorate of Curriculum Development:
  https://www.edu.gov.zm/?page_id=1142
  - Lists Lower Primary syllabi for Grades 1–3, plus selected Upper Primary syllabi (Expressive Arts and Technology Studies).
  - Also lists Form 1–6 teaching manuals for a number of subjects.
- ECZ 2026 EPSC Assessment Schemes:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/EPSC-Assessment-Schemes.pdf
  - This is an official assessment source aligned to CDC syllabi. It provides constructs, elements of construct, test design, test content and exemplar items/tasks for English Language, Zambian Languages, Mathematics, Science, Social Studies, Technology Studies, Home Economics and Hospitality, and Expressive Arts.
  - EPSC assessment is 30% SBA (Grades 4 and 5) and 70% final examination (Grade 6).
- ECZ 2026 EPSC SBA Guidelines:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/EPSC-SBA-Guidelines.pdf
  - Use with the assessment schemes when designing supplementary practice and teacher-facing SBA guidance.
- Source boundary: the EPSC assessment schemes are assessment blueprints, not a replacement for the full CDC teaching syllabi. Use the CDC syllabus PDFs below for topic transcription; use EPSC schemes for assessment competencies and test design. Keep each topic import labelled with its source and review status.

### Current ECZ examination transition

- ECZ 2027 candidate registration guidelines:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/2027-GUIDELINES-AND-REGULATIONS-ON-CANDIDATE-REGISTRATION.pdf
  - GCE candidates may enter for up to nine subjects.
  - Subjects with a practical component should be entered only at centres with facilities to conduct the practical as School Based Assessment.
- ECZ notice on Junior Secondary School Leaving:
  https://www.exams-council.org.zm/grade-9/
  - The Junior Secondary School Leaving Examination is no longer conducted effective 2026; the last examination was in 2025.
- ECZ 2025 newsletter on the curriculum transition:
  https://www.exams-council.org.zm/wp-content/uploads/2026/04/Newsletter_July-to-December-2025.pdf
  - Explains the end of Grade 9 internal/external examinations and the move to Forms under the 2023 framework.
- Implementation rule: Grade 9/Form 2 practice may still support school learning, but Kasukulu must not label it as preparation for a current Grade 9 public leaving examination.

### New Zambian A-Level

- Ministry A-Level announcement:
  https://www.edu.gov.zm/?p=10772
  - First intake begins February 2027.
  - Learners may register for a maximum of four subjects based on approved subject combinations.
  - The Ministry names 12 specialist areas, listed in the A-Level section above.
- The Ministry announcement does not publish the complete approved subject-combination matrix. However, the CDC Digital Library lists 26 new Zambian A-Level subject syllabi, dated 19 August 2026, across its first three syllabus search pages. Subject-specific syllabi are therefore available; the native topic packs must be transcribed and checked against those PDFs. Keep the approved combination matrix pending, and do not reuse old Cambridge topic packs as the new Zambian A-Level syllabus.


### Copyright and question-writing boundary

- The ECZ 2026 EPSC Assessment Schemes publication carries an ECZ copyright notice and prohibits reproduction or transmission without written permission.
- Use the document to understand constructs, elements of construct, assessment weightings, test design and competency coverage. Write new Kasukulu questions and scenarios in original wording.
- Do not copy ECZ exemplar items, full question wording, tables or answer keys into the app without permission. The same caution applies to ECSEOL assessment schemes and SBA guides.


- ECZ's 2025 transition newsletter further states that ordinary-level GCE examinations continue under the 2013 curriculum through 2028; the first GCE examination based on the 2023 curriculum is planned for 2029:
  https://www.exams-council.org.zm/wp-content/uploads/2026/04/Newsletter_July-to-December-2025.pdf
- Therefore, the current GCE subject catalogue is kept separate from the new Zambian A-Level pathway catalogue. Do not mix 2027 GCE subject codes with the new Forms 5–6 A-Level pathway and subject combinations.


### CDC Digital Library — exact Primary syllabus resources

The CDC Digital Library identifies itself as an open-access CBC repository maintained by the Curriculum Development Centre, Ministry of Education. Its syllabus catalogue was checked on 29 December 2026:

- Lower Primary Syllabi (Grades 1–3): https://library.cdcrepository.info/resource.php?id=239
- English Language, Grades 4–6: https://library.cdcrepository.info/resource.php?id=251
- Expressive Arts, Grades 4–6: https://library.cdcrepository.info/resource.php?id=245
- Mathematics, Grades 4–6: https://library.cdcrepository.info/resource.php?id=253
- Science, Grades 4–6: https://library.cdcrepository.info/resource.php?id=254
- Social Studies, Grades 4–6: https://library.cdcrepository.info/resource.php?id=255
- Zambian Languages, Grades 4–6: https://library.cdcrepository.info/resource.php?id=256
- Technology Studies, Grades 4–6: https://library.cdcrepository.info/resource.php?id=246
- Home Economics and Hospitality, Grades 4–6: https://library.cdcrepository.info/resource.php?id=273

The eight upper-primary subject resources above match the current Primary learning-area structure. Import each subject and grade from its own PDF; do not copy topic sequences across grades or substitute the EPSC assessment scheme for the teaching syllabus. The lower-primary PDF is a combined syllabus resource and must be separated by grade/learning area during transcription.

### CDC Digital Library — new Zambian A-Level syllabi

The CDC Digital Library's A-Level syllabus catalogue was checked on 29 December 2026. It lists 26 subject syllabus PDFs uploaded 19 August 2026 across search pages 1–3. Subject labels include Textile Design and Technology, Zambian Languages, Religious Studies, Physics, Physical Education, Literature in Zambian Languages, Literature in English, History, Geography, French Language and Literature, Food and Nutrition, English Language, Design and Technology, Civic Education, Chemistry, Biology, Art and Design, Computer Science, Agricultural Science, Musical Art, Economics, Business Studies, Accounting, Travel and Tourism, Mathematics and Hospitality Management.

Use these CDC A-Level PDFs as the source for new A-Level topic transcription. The Ministry's 12 specialist pathway areas and maximum-four-subject rule remain separate from the 26 subject syllabi. The approved subject-combination matrix has not yet been located in the public sources checked, so do not claim that any arbitrary four subjects form an approved combination.


Exact CDC A-Level resource IDs (all added 19 August 2026):

| Subject | CDC resource |
|---|---:|
| Textile Design and Technology | [356](https://library.cdcrepository.info/resource.php?id=356) |
| Zambian Languages | [355](https://library.cdcrepository.info/resource.php?id=355) |
| Religious Studies | [354](https://library.cdcrepository.info/resource.php?id=354) |
| Physics | [353](https://library.cdcrepository.info/resource.php?id=353) |
| Physical Education | [352](https://library.cdcrepository.info/resource.php?id=352) |
| Literature in Zambian Languages | [351](https://library.cdcrepository.info/resource.php?id=351) |
| Literature in English | [349](https://library.cdcrepository.info/resource.php?id=349) |
| History | [347](https://library.cdcrepository.info/resource.php?id=347) |
| Geography | [345](https://library.cdcrepository.info/resource.php?id=345) |
| French Language and Literature | [344](https://library.cdcrepository.info/resource.php?id=344) |
| Food and Nutrition | [342](https://library.cdcrepository.info/resource.php?id=342) |
| English Language | [340](https://library.cdcrepository.info/resource.php?id=340) |
| Design and Technology | [335](https://library.cdcrepository.info/resource.php?id=335) |
| Civic Education | [334](https://library.cdcrepository.info/resource.php?id=334) |
| Chemistry | [333](https://library.cdcrepository.info/resource.php?id=333) |
| Biology | [331](https://library.cdcrepository.info/resource.php?id=331) |
| Art and Design | [330](https://library.cdcrepository.info/resource.php?id=330) |
| Computer Science | [329](https://library.cdcrepository.info/resource.php?id=329) |
| Agricultural Science | [328](https://library.cdcrepository.info/resource.php?id=328) |
| Musical Art | [327](https://library.cdcrepository.info/resource.php?id=327) |
| Economics | [326](https://library.cdcrepository.info/resource.php?id=326) |
| Business Studies | [325](https://library.cdcrepository.info/resource.php?id=325) |
| Accounting | [324](https://library.cdcrepository.info/resource.php?id=324) |
| Travel and Tourism | [323](https://library.cdcrepository.info/resource.php?id=323) |
| Mathematics | [322](https://library.cdcrepository.info/resource.php?id=322) |
| Hospitality Management | [321](https://library.cdcrepository.info/resource.php?id=321) |

These are source PDFs, not permission to copy their text. Extract syllabus outcomes and topic headings for internal mapping, then author original Kasukulu summaries, explanations, questions and examples. Keep the 12 Ministry specialist pathways distinct from this 26-subject syllabus catalogue.
