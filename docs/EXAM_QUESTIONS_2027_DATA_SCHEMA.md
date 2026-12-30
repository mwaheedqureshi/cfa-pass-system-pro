# Exam data v1

The JSON envelope has version 1 and a nonempty questions array. See `src/ex27/engine.ts` for the runtime checks and the ten exact topic strings.

| Field | Meaning |
|---|---|
| id | Unique stable string. The importer hashes relative document ID, exam, session, topic, source module and original number. Preserve these source identifiers across rebuilds. |
| document, provider, year | Relative document ID, printed series or publisher, positive curriculum year |
| exam, session, minutes | Optional original membership and positive session duration. Use consistent timing for items in a session. |
| topic, module, los, difficulty | Topic required. Source module labels are independent of curriculum publication. Omit unverified links. |
| number, page, answerPage, answerDocument | Original question number, one-based PDF page, optional answer page and separate answer document |
| stem, options, key | Text, three distinct strings in source order and zero-based correct index |
| explanation, provenance | Optional explanation or reference to the original scan, with source label |
| exhibit, solution | Optional embedded PNG, JPEG or WebP data URLs |
| mode, exhibits, solutions | Optional text, hybrid or image mode and ordered arrays of image URLs embedded as data. Image mode requires a question scan and group. The stem is searchable metadata and options are letter labels. |
| pages, answerPages | Ordered physical page numbers for each side |
| publisherKey, correction | Original zero-based answer or null if absent. A different scored answer requires a correction displayed during review. |
| status, confidence, discrepancy, group | Verified required, optional confidence from zero to one, discrepancy must be absent or false, optional duplicate group |

The browser database exam-questions-2027 has items, images and progress stores. A v1 progress backup contains marks, flags, runs and an optional active run. Runs store item IDs, selections, confidence ratings, review flags, time in milliseconds and submitted correctness. The active timer uses an absolute start timestamp and a remaining allowance. Existing attempts retain scores on reimport. Review displays the current version of each item. Use a new ID if the meaning or option order changes.
