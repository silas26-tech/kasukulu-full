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
