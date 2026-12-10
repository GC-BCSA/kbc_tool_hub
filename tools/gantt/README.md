# Gantt Chart Builder

**Step-by-step guide with screenshots:** [guide.html](guide.html) (the hub's **Help** button opens it).

Paste a task list as CSV and get a Gantt chart you can export as a PNG.

Open it from the Tools Hub, or open `index.html` in this folder directly in a browser.

## Quick start

1. The tool opens with sample data. Replace it with your own CSV in the **CSV data** box, or click **CSV template** for a starter file.
2. Click **Render**.
3. Adjust the options, then export.

## Data format

| Column | Required | Notes |
|---|---|---|
| `task` | Yes | Task name |
| `start` | Yes | `YYYY-MM-DD` |
| `end` | Yes | `YYYY-MM-DD` |
| `owner` | No | Person responsible |
| `group` | No | Phase / workstream. Defaults to "Other" |
| `pct_complete` | No | 0-100 |

```csv
task,owner,start,end,group,pct_complete
Discovery,Amy,2024-01-08,2024-01-19,Planning,100
Architecture,Amy,2024-02-05,2024-02-23,Design,80
Backend Dev,James,2024-02-26,2024-04-12,Build,40
```

## Options

- **Color by:** Group, Owner or % Complete
- **Row height** slider
- **Today line:** show/hide
- **Task labels:** inside bar, right of bar, or none
- **Render** redraws, **Reset view** resets zoom, **Export PNG** opens the export preview (see below)
- **Timeline (X axis) / Tasks (Y axis) title**: optional axis titles
- **Date format**: how dates on the timeline are written (Jan 07, 07 Jan, 01/07, 01/07/26, 2026-01-07, Jan 2026)
- **Date label angle**: tilt the timeline dates from 0° to -90°
- **Style any text:** click a label, title or axis value in the chart to change its font (12 choices, including Times New Roman, Arial and Courier New), size, color, bold, italic or underline. **Reset** puts it back; **Apply to all text** gives every piece of text in the chart the same style, and **Reset all** undoes all text changes. The styling is included in **Export PNG** and lasts until the page is closed or reloaded.
- **Export PNG** opens a preview: pick an aspect ratio (1:1, 2:3, 3:2, 4:5, 5:4 or 16:9), a solid or transparent background, and drag the chart to where you want it in the image (**Center** puts it back), then **Download PNG**. The short side of the image is 2000 px.

Rows with invalid dates are skipped.

## General notes

- Lines starting with `#` are ignored, so you can leave comments in your data.
- Values are split on commas. **Do not put commas inside a value**, even in quotes (write `1000000`, not `1,000,000`).
- Column names are not case-sensitive and can be in any order.
- Click **CSV template** to download a starter file.
- Nothing is saved between visits. Keep your CSV somewhere safe (Excel, SharePoint, etc.).
- Everything runs in the browser. The only outside file it loads is the D3.js charting library from cdn.jsdelivr.net.

## Changing this tool

The page and its logic are in `index.html` in this folder: the data parsing (`parseCSV`) and drawing (`render...`) functions are in the `<script>` at the bottom, and the sample data is the `placeholder` of the CSV box. The look is shared with the other tools: change it in `hub/theme.css` and `hub/tool.css` (see MAINTAINING.md). Only styles unique to this tool are in its own `<style>` block.
