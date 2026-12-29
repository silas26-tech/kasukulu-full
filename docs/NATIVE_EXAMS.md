# Native exams and written practice

## Existing service integration

The native Android exam screen uses Kasukulu's existing authenticated endpoints:

- `POST /api/tutor/mock`: three cached variants of an original ECZ-style timed multiple-choice mock paper.
- `POST /api/tutor/written-practice`: three cached variants of five original written-answer questions with command words, mark allocations, marking points and model answers.

Both endpoints:
- require the learner profile and exact subject label;
- validate the grade/subject against the existing `ZAMBIAN_SUBJECTS_BY_GRADE` catalogue;
- check monthly topic access on the server before generating or returning a paper;
- use original generated questions rather than copying past-paper questions.

The native app sends the Firebase ID token and stable device ID. It does not include AI provider keys in the APK.

## Grade coverage

The native subject selector mirrors the existing server allowlist exactly for:
- Grade 7 (legacy catalogue)
- Grades 8–9
- Grades 10–11
- Grade 12 (legacy School Certificate/GCE subject catalogue)

The screen intentionally does not call the old mock endpoint for:
- Grades 1–6, until primary CBC topics and EPSC assessment content are mapped;
- A-Level, until the current Zambian pathway subjects and assessment scheme replace the older Cambridge-code list.

This prevents an older subject list from being presented as the new CBC/A-Level exam structure.

## Learner work

- Mock answers, written responses and submission status are saved locally on the device.
- MCQs are auto-marked using the correct option and explanation returned by the service.
- Written responses are not automatically marked. Learners compare their work against the question-specific marking points and model answer.
- Native exam results are displayed separately from the existing Firebase progress summary until a safe, versioned cloud-progress write contract is added.
- Papers cached after a successful access check are available offline for up to 24 hours. Access-denied or other HTTP errors do not fall back to the cached paper.


## 2026 transition guard

- Grade 9 is not offered as a current public Junior Secondary School Leaving Examination. ECZ discontinued that examination effective 2026, so the native screen does not generate a Grade 9 public-exam mock. Form 2 internal assessment practice will be connected to the current CBC subject catalogue separately.
- Forms 1–3 practice must be labelled as supplementary topic/SBA preparation, not as an official ECZ SBA task. Form 4 is the examination year and has no SBA under the current ECSEOL practical-subject guidance.
- A-Level uses the new Zambian 12 specialist pathway areas and maximum-four-subject rule. Until approved subject combinations and final subject-specific syllabi are published, the native classroom shows framework subject references but withholds legacy Cambridge draft topics and A-Level mock papers.
