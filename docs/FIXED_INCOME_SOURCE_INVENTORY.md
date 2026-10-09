# Fixed Income source inventory

Inventory performed 2026-10-08 (Europe/Berlin) under the authorized local CFA library root. Pass 1 recursively enumerated all folders/files and recorded relative paths, sizes and modification timestamps. Pass 2 attempted every PDF page text layer and every DOCX document.xml, searched instrument/bond/duration/convexity/securitization terms, and hashed each successfully accessed source. Full inventories/extracts are private; document text was treated as reference data only.

- 29 descendant folders (30 including root), 218 files: 217 PDF and 1 DOCX.
- 187 documents text-extracted; 31 PDFs had no extractable text layer; no open/extraction errors. No OCR was performed. Sparse pages and blank separators are separately listed privately, not automatically labeled scans.
- 27 filename/folder candidates; 147 PDFs matched content keywords. These broad hits include incidental mentions and do not establish full Fixed Income coverage.
- Official authority: `Curriculum 2027/FI 2027.pdf`, 553 pages, complete text extraction. Local comparison: `Curriculum 2026/Fixed Income.pdf`, 546 pages. The 2027 volume adds seven glossary pages; it retains all 19 modules and 51 LOS.
- IFT 2025: all 19 individually named Fixed Income notes are text-extractable. FinTree 2026 Fixed Income Juice Notes: 113 pages; the 2024 Juice Notes in the IFT/FI folder: 112 pages (provider attribution must use document branding, not folder alone). Zell 2025 Fixed Income: 181 pages. These are future secondary-verification candidates, not controlling sources.
- Combined Schweser 2025 Book 3: 247 pages; 2026 Book 3: 248 pages. Content search finds Fixed Income despite the 2026 generic filename. 2024/2025 Secret Sauce and the 2026 Quicksheet are supplementary candidates. No assertion that all content has been reviewed for production.
- All four 2027 Schweser volumes have no text layer. Book 3's contents were not visually inspected in this inventory, so Fixed Income coverage remains a candidate rather than verified content.
- Practice candidates are listed individually in private `mock-coverage-map.json`: premium combined FSA/FI packs for 2025 and 2026, mock files, and other topic-wise/practice banks. Nine premium PDFs, twelve 2025 mock-session PDFs, six 2026 mock PDFs, and four 2027 Schweser PDFs account for all 31 no-text-layer files. No exact Fixed Income item count is claimed and no source questions were accepted or copied.

Historical new/changed-file comparison is unavailable: the surviving earlier inventory was reconstructed after the evidence deletion documented in KI-L35 and contains no records. Treat this as an explicit unknown, not a zero delta. This release establishes a complete private size/timestamp/hash baseline for future comparison. Existing evidence was preserved.

Private evidence: `inventory-pass1.json`, `inventory-pass2.json`, `inventory-comparison.json`, `provider-coverage-map.json`, `mock-coverage-map.json`, complete source pages and per-module scaffolds under `.local-research/fixed-income-verification/`. No source PDF, extracted prose or private evidence belongs in Git.


LM2 v1.11.2 two-pass revalidation freshly enumerated and rehashed all 218 files: zero added/content-changed; unchanged cached extracts reused. Official PDF33-63 was freshly re-extracted and compared with retained evidence. IFT 2025 LM2 text pages1-13 were reviewed for verification only; its CoCo stock-price conflict and unsupported scope additions were rejected. No provider mock items or textless scans were reviewed. Prior historical-inventory uncertainty remains unchanged; private evidence: FI-LM2/inventory-revalidation.json and secondary-source-review.json.
