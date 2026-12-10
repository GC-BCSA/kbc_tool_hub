# Risk Register

**Step-by-step guide with screenshots:** [guide.html](guide.html) (the hub's **Help** button opens it).

Score risks by probability x impact, see them on a heat map, and track owners, mitigation and status.

Open it from the Tools Hub, or open `index.html` in this folder directly in a browser.

## Quick start

1. The tool opens with sample data. Replace it with your own CSV in the **CSV data** box, or click **CSV template** for a starter file.
2. Click **Render**.
3. Adjust the options, then export.

## Data format

| Column | Required | Notes |
|---|---|---|
| `risk` | Yes | Short description |
| `probability` | Yes | 1-5 |
| `impact` | Yes | 1-5 |
| `id` | No | Defaults to R1, R2, ... |
| `category` | No | e.g. People, Financial |
| `owner` | No | |
| `mitigation` | No | |
| `status` | No | `Open`, `In Progress`, `Mitigated`, `Closed` |

Risk score = probability x impact (1-25). Values outside 1-5 are clamped.

```csv
id,risk,category,probability,impact,owner,mitigation,status
R01,Key developer leaves,People,3,4,HR,Succession plan + docs,Open
R02,Budget overrun,Financial,2,5,Finance,Monthly variance tracking,Mitigated
```

## Options

- **Sort by:** score, probability, impact, ID or status
- **Filter status**
- **Export CSV** downloads the register

## General notes

- Lines starting with `#` are ignored, so you can leave comments in your data.
- Values are split on commas. **Do not put commas inside a value**, even in quotes (write `1000000`, not `1,000,000`).
- Column names are not case-sensitive and can be in any order.
- Click **CSV template** to download a starter file.
- Nothing is saved between visits. Keep your CSV somewhere safe (Excel, SharePoint, etc.).
- Everything runs in the browser. The only outside file it loads is the D3.js charting library from cdn.jsdelivr.net.

## Changing this tool

The page and its logic are in `index.html` in this folder: the data parsing (`parseCSV`) and drawing (`render...`) functions are in the `<script>` at the bottom, and the sample data is the `placeholder` of the CSV box. The look is shared with the other tools: change it in `hub/theme.css` and `hub/tool.css` (see MAINTAINING.md). Only styles unique to this tool are in its own `<style>` block.
