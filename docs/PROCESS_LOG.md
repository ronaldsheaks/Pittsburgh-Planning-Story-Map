# Pittsburgh Planning LLM - Process Log

## Corpus chunks processed

- Pittsburgh City Plans 1.zip
- Pittsburgh City Plans 2.zip

## Current status

- Raw usable PDFs unpacked: **106**
- Canonical unique PDFs after exact dedupe: **104**
- Omitted duplicate files: **2**

## Dedupe method

1. Excluded `__MACOSX`, AppleDouble `._*` files, `.DS_Store`, and directory records.
2. Generated SHA-256 file hashes for each PDF.
3. Extracted normalized PDF text using PyMuPDF.
4. Generated normalized text hashes for exact-text duplicate detection.
5. Omitted exact duplicate pairs from active corpus while preserving an omitted-duplicates record.

## Duplicate pairs omitted

| filename                           | omit_reason                               |
|:-----------------------------------|:------------------------------------------|
| domi-ada-application-4.29.2026.pdf | exact_file_duplicate;exact_text_duplicate |
| domi-ada-policy-2024-revised.pdf   | exact_file_duplicate;exact_text_duplicate |

## Analytical outputs

- `data/concept_counts.json` - curated planning concept counts by document count and total count.
- `data/concept_correlations.json` - co-occurrence/correlation pairs using document-level concept presence.
- `data/phrase_counts_narrative_top150.json` - recurring phrases in the planning-narrative subset.
- `data/category_summary.json` - document counts by corpus category.

## Next ingestion rules

Each future chunk should be unpacked into the same pipeline. New documents should only enter the canonical corpus if their file hash and normalized text hash are not already present. Near-duplicates should be reviewed by title, first-page text, page count, and Jaccard/TF-IDF similarity.
