# Private import guide

Import is optional. Public practice works immediately without a file.

For an existing bank, export progress first. Open Exam Questions 2027 in the same browser profile and choose Settings, then **Import question bank** or **Merge additional questions** while paused. Select the local bank.json and confirm the additions and existing IDs. Wait for completion before resuming. A second import updates the same IDs.

## Recovery rebuild

The legacy importer below builds the baseline only. Keep the versioned backup and all private review files. Use Python with Pillow 13, PyMuPDF and Tesseract. Run `python -B scripts/ex27_recover.py` for paired regions and `python -B scripts/ex27_finalize.py` after review. Cached crops and OCR are reused. Start a separate workspace for changed sources or geometry. The finalizer reads backup-v1.12.0, paired/regions, paired/references, reviews and decisions. Review batches follow pending inventory order in groups of twelve with a final partial group. Each stores choices or a question mark plus notes. Supply reasons for exclusions and evidence for independent answers. Keep layout fixes and every review input private.

## Legacy initial extraction

Run from the repository root with Python 3.10+, PyMuPDF and Tesseract with English data. On Windows the scanner uses the standard Program Files installation. Set the TESSERACT environment variable to override it. The input directory is `../CFA/2027`. The scripts never modify source books.

```powershell
python -B scripts/ex27_scan.py
python -B scripts/ex27_import.py
python -B scripts/test_ex27.py
```

Everything below is relative to the ignored `.local-research/ex27/` directory. Back up this directory privately. A fresh clone lacks both private manifests and all question data.

1. Read inventory.json for checksums and page counts. Cached TSV files are keyed by file SHA-256. A changed document gets fresh OCR. Text pages use native extraction. Inspect report.json for changes and unsupported sources.
2. Keep the existing books.json and approved.json for a rebuild. For new books, add a books.json entry keyed by relative path. Supply provider, year, level, category and sections in original order. Each section needs topic, module, q and a. The latter two are one-based PDF divider pages immediately before the question and answer ranges. The next divider ends the answers. Optional questionEnd and answerEnd are exclusive. Use answerDocument for a separate answer book and include its checksum as answerSha in approvals. Use exam, session and minutes only where supported by the book.
3. Run the importer. Review candidates.json, evidence.json and duplicates.json against the original pages. Unsupported layouts require manual transcription or a parser extension. Keep shared cases and ambiguous tables out until the full context is available.
4. After verification, add an approved.json entry keyed by candidate ID. Supply sha, fields containing checked stem, options, key, page, answerPage and explanation, plus optional exhibit and solution arrays containing PDF page, top and bottom in points. The regenerated source crops preserve typography and tables. A checksum change requires renewed review.
5. Rerun the importer and choose **Import question bank** in the centre. Select bank.json, review the merge count and confirm. Unversioned imports retain existing IDs. See [provider setup](EXAM_QUESTIONS_2027_PROVIDERS.md) for automatic upgrades. Removed IDs remain in browser storage until explicit library removal. For a replacement, export progress first and retain the prior bank for old attempts.

Never place any of these files under public, src or a release attachment. Import only trusted files. IndexedDB is local browser storage and can be cleared or evicted.
