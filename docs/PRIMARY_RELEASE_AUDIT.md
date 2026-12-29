# Primary Wing release audit

Last updated: 29 December 2026

## Scope

This audit covers Primary Grades 1–6 and the separate Grade 7 transition catalogue. It distinguishes connected syllabus navigation from complete teaching content and teacher validation.

## 1. Grade-by-grade learning-area coverage

| Grade band | Learner-facing learning areas | Topic records | Status |
|---|---|---:|---|
| Grade 1 | English Language; Zambian Languages; Mathematics and Science; Creative and Technology Studies | 12 | CDC 2024 topic catalogue connected |
| Grade 2 | English Language; Zambian Languages; Mathematics and Science; Creative and Technology Studies | 12 | CDC 2024 topic catalogue connected |
| Grade 3 | English Language; Zambian Languages; Mathematics and Science; Creative and Technology Studies | 12 | CDC 2024 topic catalogue connected |
| Grade 4 | English Language; Zambian Languages; Mathematics; Science; Social Studies; Technology Studies; Home Economics; Expressive Arts | 62 | CDC 2024 topic catalogue connected |
| Grade 5 | Same eight upper-primary subjects | 72 | CDC 2024 topic catalogue connected |
| Grade 6 | Same eight upper-primary subjects | 72 | CDC 2024 topic catalogue connected |

The Grade 4–6 total above is the catalogue count grouped by source file and grade: Zambian Languages 47/48/48, English 10/11/11, Expressive Arts 11/13/13, and five other subject groupings with 3 records per grade. Verify totals from source files before treating this table as a release metric.

## 2. Lesson delivery

- Native lesson requests include the exact grade, subject, topic title, paraphrased syllabus summary, key terms and learning points as a custom-topic specification.
- Grade 1–3 instructions require short sentences, concrete objects, pictures, songs, stories and guided play.
- Grade 4–6 instructions require clear explanations, worked examples and progressive practice.
- Learner answers and generated lessons retain the existing on-device save/cache behaviour.
- Release gate: exercise authenticated Firebase learner sessions against the deployed lesson endpoint for at least one topic in each grade band and each learning area. Confirm lesson sections, MCQs and written tasks are returned and saved. CI compilation does not replace this runtime test.

## 3. Practical learning

- Primary practicals are now exposed for Grades 1–6.
- Lower Primary activities include picture-word cards, storytelling, counting/sorting and plant observation.
- Upper Primary activities include filtration, light/shadow observation, measurement, paper-bridge design, visual patterns, balanced-meal planning and community mapping.
- Activities include materials, procedure, observation/recording prompts, review questions and safety notes.
- Practical logs use the existing learner-scoped repository and allow-listed subject IDs.
- All Primary activities are supplementary classroom/home practice. They are not official ECZ SBA tasks.
- Release gate: a Zambian primary teacher must check every procedure and materials list, particularly local availability, child safety and age appropriateness.

## 4. Grade 7 separation

- Grade 7 remains outside the Grades 1–6 CBC Primary catalogue.
- Its legacy subject cards are visible as a separate transition/review set.
- Existing Grade 7 records retain legacy review status and must not be relabelled as the 2024 Grades 1–6 CBC syllabus.
- Release gate: review Grade 7 subjects and topics against the currently applicable Ministry/CDC transition guidance before presenting the Grade 7 pack as current.

## 5. Learner experience

- Kids World is available to Grades 1–3 learners; administrators can preview it.
- It contains alphabet learning, original child-focused songs, short stories with questions, Zambia/anthem learning and basic life-skill discovery.
- The Kids World gate does not replace the normal classroom; the My Classroom route remains available.
- Release gate: test the experience on small Android screens, with sound disabled, and on devices without browser speech synthesis.

## Teacher validation checklist

- [ ] Verify exact topic order and subtopic coverage against the official CDC syllabus for each grade.
- [ ] Confirm Zambian language choice and local language spelling with local teachers.
- [ ] Review every generated lesson for factual accuracy, age suitability and syllabus scope.
- [ ] Review each practical for safety, materials and supervision.
- [ ] Check that diagrams and charts are readable on a phone.
- [ ] Check accessibility: text scaling, contrast, audio alternatives and touch target size.
- [ ] Test Firebase-authenticated lesson generation and account-scoped progress saving.
- [ ] Test Kids World visibility for Grades 1, 2, 3, 4, 7, Grade 12, GCE and A-Level.
- [ ] Confirm Grade 7 content is visibly marked as a separate legacy/transition pack.
- [ ] Obtain sign-off from a Zambian primary teacher before claiming full syllabus validation.

## Official source register

- Lower Primary Grades 1–3: https://www.edu.gov.zm/wp-content/uploads/2025/04/LOWER-PRIMARY-SYLLABI-GRADE-1-3-FINAL-CAMERA-REDY-1.pdf
- Upper Primary English Language: https://library.cdcrepository.info/resource.php?id=251
- Upper Primary Mathematics: https://library.cdcrepository.info/resource.php?id=253
- Upper Primary Science: https://library.cdcrepository.info/resource.php?id=254
- Upper Primary Social Studies: https://library.cdcrepository.info/resource.php?id=255
- Upper Primary Zambian Languages: https://library.cdcrepository.info/resource.php?id=256
- Upper Primary Technology Studies: https://library.cdcrepository.info/resource.php?id=246
- Upper Primary Expressive Arts: https://library.cdcrepository.info/resource.php?id=252
- Upper Primary Home Economics / Hospitality Management: https://library.cdcrepository.info/resource.php?id=273

