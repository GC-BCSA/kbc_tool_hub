# RACI Matrix

**Step-by-step guide with screenshots:** [guide.html](guide.html) (the hub's **Help** button opens it).

Lay out who is Responsible, Accountable, Consulted and Informed for each task.

Open it from the Tools Hub, or open `index.html` in this folder directly in a browser.

## Quick start

1. The tool opens with sample data. Replace it with your own CSV in the **CSV data** box, or click **CSV template** for a starter file.
2. Click **Render**.
3. Adjust the options, then export.

## Data format

Columns: `task`, optional `group`, then **one column per role** (any names you like). Every column after `task`/`group` is treated as a role.

Cell values: `R`, `A`, `C`, `I`. Put more than one in a cell with spaces (`A R`). Leave blank for none.

```csv
task,group,PM,Engineering,Design,QA
Define Scope,Planning,R,C,C,I
System Architecture,Design,C,R,A,C
UAT Sign-off,QA,A,C,C,R
```

## Options

- **Render** draws the matrix
- **Export CSV** downloads the matrix as CSV

## General notes

- Lines starting with `#` are ignored, so you can leave comments in your data.
- Values are split on commas. **Do not put commas inside a value**, even in quotes (write `1000000`, not `1,000,000`).
- Column names are not case-sensitive and can be in any order.
- Click **CSV template** to download a starter file.
- Nothing is saved between visits. Keep your CSV somewhere safe (Excel, SharePoint, etc.).
- Everything runs in the browser. The only outside file it loads is the D3.js charting library from cdn.jsdelivr.net.

## Changing this tool

The page and its logic are in `index.html` in this folder: the data parsing (`parseCSV`) and drawing (`render...`) functions are in the `<script>` at the bottom, and the sample data is the `placeholder` of the CSV box. The look is shared with the other tools: change it in `hub/theme.css` and `hub/tool.css` (see MAINTAINING.md). Only styles unique to this tool are in its own `<style>` block.
