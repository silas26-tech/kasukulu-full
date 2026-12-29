# Native practical learning and logbooks

## Source content

The native practical library ports the existing Kasukulu supplementary guide catalogue:

- 30 practical guides
- 15 subjects
- Biology, Chemistry, Physics, Agricultural Science, Geography, Computer Studies, Art and Design, Musical Arts Education, Design and Technology, Fashion and Fabrics, Food and Nutrition, Home Management, Hospitality Management, Travel and Tourism, Physical Education.

Each guide includes its purpose, materials, safety notes, procedure, recording prompts and review questions where those fields exist in the source data. These are supplementary learner activities; they are not presented as official ECZ SBA tasks.

## ECZ assessment alignment

Official ECZ sources:

- 2026 ECSEOL Practical Subjects SBA Guidelines:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/ECSEOL-Practical-Subjects-SBA-Guidelines-.pdf
- 2026 ECSEOL Assessment Schemes:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/ECSEOL-Assessment-Schemes.pdf
- 2026 EPSC SBA Guidelines:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/EPSC-SBA-Guidelines.pdf
- 2026 EPSC Assessment Schemes:
  https://www.exams-council.org.zm/wp-content/uploads/2026/11/EPSC-Assessment-Schemes.pdf

Rules reflected in the native practical screen:

- Grade 8/Form 1, Grade 9/Form 2 and Grade 10/Form 3: practical guides support learning during the SBA years. ECZ says official SBA tasks are teacher-set, supervised, assessed and recorded, and SBA contributes 30% to the final subject score.
- Grade 11/Form 4: revision only; ECZ's 2026 practical-subject guidelines state that Form 4 is the examination year and has no SBA tasks.
- Grade 12/GCE: supplementary ECZ practical revision; use the relevant legacy examination syllabus and approved practical-centre requirements.
- Grades 1–7 and A-Level: the native app does not display this Ordinary Level guide library as if it were aligned to those levels.

## Logbook storage

Native logbooks reuse the existing Firestore schema:

`practical_logbooks/{uid}/subjects/{subjectId}`

Each subject document stores only `entries` and `updatedAt`. Entry fields are `id`, `activity`, `date`, `status`, `observations` and `conclusion`.

The repository:
- checks that the Firebase signed-in UID matches the learner UID;
- reads/writes only that learner's own logbook documents;
- keeps a local cache and queues a subject for retry if a write fails;
- enforces the existing 200-entry document limit;
- does not alter other learner records or account documents.

## Small Firestore rules addition

The existing rules already restrict logbooks to the signed-in learner's own UID and an explicit subject allowlist. The native screen exposes Hospitality Management and Travel and Tourism, which were not yet in that allowlist. This branch adds only these two subject IDs:

- `hospitality_management`
- `travel_and_tourism`

All existing ownership, field, timestamp and 200-entry checks remain unchanged. The updated `firestore.rules` file is not automatically published to Firebase. The project owner must review and publish it in the existing Firebase project before cloud logbooks for those two subjects can sync. Until then, the app retains those entries on the device and reports that sync is pending.
