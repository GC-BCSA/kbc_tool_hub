# FORA Guide

**Step-by-step guide with screenshots:** [guide.html](guide.html) (the hub's **Help** button opens it).

Instructions for completing a **Financial and Other Risk Assessment (FORA)**, a list of company filing databases by country, and a download button for the Word template.

## Using it

1. Click **Download template (.docx)** (top right) to get the March 2026 FORA template.
2. Follow the sections on the page: purpose, procedure, then the field-by-field guide (click a field to see what goes in it and where to look).
3. Section 10 lists company filing databases by country (type a country or region to filter).

## Files

| File | What it is |
|---|---|
| `index.html` | The guide page |
| `files/FORA_Template_Mar_2026.docx` | The current FORA template (the download button) |

## Changing this tool

- **New template:** replace `files/FORA_Template_Mar_2026.docx`. If you change the file name, update the links to it in `index.html` (search for `FORA_Template_Mar_2026`).
- **Instructions:** the text is plain HTML in `index.html`, one `<section>` per topic. The field-by-field guide is a list of `<details class="field">` blocks, one per template row.
- **Filing databases (section 10):** the `REGULATORS` list near the bottom of `index.html`, one line per link.
- **Look:** shared with the other tools (`hub/theme.css`, `hub/tool.css`). Only styles unique to this page are in its `<style>` block.

