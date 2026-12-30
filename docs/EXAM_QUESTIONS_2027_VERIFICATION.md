# Verification and quarantine

Five scanned topic volumes contained 1,054 image pages. The local index maps 101 module sections by physical PDF page, including a pagination offset. No original full exams or sessions were identified.

The pipeline matched 1,008 numbered positions. Review admitted 185 distinct questions to the first bank. The first pass held back 823, comprising 666 pending visual review, 154 incomplete extractions and 3 suspected answer conflicts. OCR did not resolve 14 keys and 11 explanation bodies. Missing OCR does not establish missing source material. Three similar pairs were flagged for comparison. No exact duplicate was confirmed. Comparisons are heuristic and incomplete choices can escape detection.

For each admission compare the question and solution scans, check all numerical inputs, symbols and option order, match number and key to the explanation, and recalculate where applicable. A source scan is authoritative for layout. Approved entries retain the original solution image. The recovery pass pairs source regions across pages and requires a separate private decision for each remaining position. The final ledger contains 1,003 admissions and five quarantines. See [recovery notes](RELEASE_NOTES_v1.12.1.md). No curriculum completion, LOS coverage or official mock status follows from admission.

## Checks

- Run `python -B scripts/test_ex27.py` for synthetic inventory, multiline extraction, separate key and duplicate tests.
- Run `npm run check` with local curriculum evidence. It includes Vitest, type checking, production output inspection and the existing subject validators.
- Run `npm run check:public` in a clean checkout. The public workflow cannot access ignored evidence. The build check rejects private paths and unexpected PDFs, verifies the existing outline by checksum and checks question samples when a local bank exists.
- For a browser check, run the dev server and `node scripts/ex27-browser.mjs 5173`. Use a locally available Playwright installation or set PLAYWRIGHT_PATH to its module directory and CHROME_PATH to a supported executable. The test uses an isolated context and blocks external requests. Set EXAM_BANK to the local JSON path for additional simulation and scan checks.

The original PDFs, OCR, approvals, audit reports and generated JSON stay outside the release. Permissions for redistribution were not established.
