# Sankey Diagram

**Step-by-step guide with screenshots:** [guide.html](guide.html) (the hub's **Help** button opens it).

Show how amounts flow between categories, across up to 6 levels.

Open it from the Tools Hub, or open `index.html` in this folder directly in a browser.

## Quick start

1. The tool opens with sample data. Replace it with your own CSV in the **CSV data** box, or click **CSV template** for a starter file.
2. Click **Render**.
3. Adjust the options, then export.

## Data format

**Levels (recommended, up to 6):** one column per level, `level1` to `level6`, then `value`. Each row is one path from left to right; rows that share the start of a path are added together. Leave the later level cells empty for a shorter path, but don't skip one in the middle.

```csv
level1,level2,level3,level4,value
Budget,Salaries,Engineering,Apps,130000
Budget,Salaries,Engineering,Platform,150000
Budget,Salaries,Sales,,170000
Budget,Operations,Facilities,,80000
```

The same name can appear at two levels (for example "Other") and stays two separate nodes. Extra spaces and capitals are tidied, so `Budget ` and `budget` count as the same node.

**Pairs (still supported):** three columns, `source`, `target`, `value`. Each row is one flow; a node can be a target in one row and a source in another.

Currency symbols in `value` are stripped (`$450000` works). If something is wrong, the message names the row and says what to fix.

## Options

- **Node alignment:** left, right, center, justify
- **Node width**, **node padding**, **link opacity** sliders
- **Labels**: show node names beside the nodes or inside them; **Label rotation** turns them from -90° to 90° (both update the chart straight away)
- **Color scheme:** DOE Brand, Tableau, Pastel, Dark
- **Export PNG** opens a preview: pick an aspect ratio (1:1, 2:3, 3:2, 4:5, 5:4 or 16:9), a solid or transparent background, and drag the chart to where you want it in the image (**Center** puts it back), then **Download PNG**. The short side of the image is 2000 px.
- **Style any text:** click a label, title or axis value in the chart to change its font (12 choices, including Times New Roman, Arial and Courier New), size, color, bold, italic or underline. **Reset** puts it back; **Apply to all text** gives every piece of text the same style, and **Reset all** undoes all text changes. The styling is included in **Export PNG** and lasts until the page is closed or reloaded.

## General notes

- Lines starting with `#` are ignored, so you can leave comments in your data.
- Values are split on commas. **Do not put commas inside a value**, even in quotes (write `1000000`, not `1,000,000`).
- Column names are not case-sensitive and can be in any order.
- Click **CSV template** to download a starter file.
- Nothing is saved between visits. Keep your CSV somewhere safe (Excel, SharePoint, etc.).
- Everything runs in the browser. The only outside file it loads is the D3.js charting library from cdn.jsdelivr.net.

## Changing this tool

The page and its logic are in `index.html` in this folder: the data parsing (`parseCSV`) and drawing (`render...`) functions are in the `<script>` at the bottom, and the sample data is the `placeholder` of the CSV box. The look is shared with the other tools: change it in `hub/theme.css` and `hub/tool.css` (see MAINTAINING.md). Only styles unique to this tool are in its own `<style>` block.
