---
name: add-investing-report
description: "Add a finished investing research PDF to this repository. Use when importing a new report or article into investing/ and updating both its README index and the public index.html catalog."
---

# Add an Investing Report

Use this workflow to add a finished PDF report to `investing/` and keep the repository's two catalogs in sync.

## Requirements

- Work in the `deep_research_report` repository.
- The source must be a finished PDF. Do not invent, rewrite, or silently convert the report.
- Get the title from the user or the report itself; ask if it is unclear.
- Keep the original source file unchanged.

## Procedure

1. Confirm the repository root and inspect `investing/`, `investing/README.md`, and `index.html`.
2. Confirm the report's PDF, display title, and whether it is a Deep Research report. Check for an existing file or catalog entry with the same title before copying; never overwrite a file without permission.
3. Copy the PDF into `investing/` using a clear filename. Preserve its existing name if suitable. If the filename needs sanitizing, use a stable, readable name and avoid collisions.
4. Add a row to the PDF table in `investing/README.md`, keeping it alphabetized by filename. Use the actual addition date for “Last synced (approx.)”; do not guess metadata.
5. Add a matching `<li>` to the `#posts` list in `index.html`, in title order. Link to `investing/<filename>.pdf`, percent-encoding spaces and other URL characters. Escape HTML in the visible title. Keep the existing markup and label conventions; only use the “Deep Research” tag when confirmed.
6. Check that the README filename and title match the copied file and HTML entry, and that the link resolves to the new PDF. The page's report count is derived from the list automatically; do not hard-code it.
7. Review the diff and report the added filename and updated catalogs. Do not update unrelated files or publish/commit changes unless asked.

If the supplied article is not a PDF, explain that the current investing catalogs are PDF-based and ask how the user wants it represented before changing the structure.
