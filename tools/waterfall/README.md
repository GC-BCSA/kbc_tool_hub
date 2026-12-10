# Waterfall Chart

**Step-by-step guide with screenshots:** [guide.html](guide.html) (the hub's **Help** button opens it).

Show how a starting value is built up or worn down by a series of positive and negative changes.

Open it from the Tools Hub, or open `index.html` in this folder directly in a browser.

## Quick start

1. The tool opens with sample data. Replace it with your own CSV in the **CSV data** box, or click **CSV template** for a starter file.
2. Click **Render**.
3. Adjust the options, then export.

## Data format

Columns: `label`, `value`, `type`.

| type | Meaning |
|---|---|
| `positive` | Increase |
| `negative` | Decrease (enter as a negative number) |
| `total` | A total bar. Leave `value` blank to have it calculated from the running total |
| `subtotal` | A subtotal bar. Leave `value` blank to calculate |

```csv
label,value,type
Starting Budget,1000000,total
New Contracts,350000,positive
Lost Accounts,-120000,negative
Q2 Subtotal,,subtotal
Final Total,,total
```

## Options

- **Number format:** integer, 2 decimals, dollars, SI (1.00k / 1.00M)
- **Connector lines:** show/hide
- **Value labels:** value + running total, value only, or none
- **Export PNG** opens a preview: pick an aspect ratio (1:1, 2:3, 3:2, 4:5, 5:4 or 16:9), a solid or transparent background, and drag the chart to where you want it in the image (**Center** puts it back), then **Download PNG**. The short side of the image is 2000 px.
- **X / Y axis title**: optional titles under the bars and beside the value axis
- **X axis label angle**: tilt the category labels from 0° (flat) to -90° (vertical)
- **Style any text:** click a label, title or axis value in the chart to change its font (12 choices, including Times New Roman, Arial and Courier New), size, color, bold, italic or underline. **Reset** puts it back; **Apply to all text** gives every piece of text in the chart the same style, and **Reset all** undoes all text changes. The styling is included in **Export PNG** and lasts until the page is closed or reloaded.

## General notes

- Lines starting with `#` are ignored, so you can leave comments in your data.
- Values are split on commas. **Do not put commas inside a value**, even in quotes (write `1000000`, not `1,000,000`).
- Column names are not case-sensitive and can be in any order.
- Click **CSV template** to download a starter file.
- Nothing is saved between visits. Keep your CSV somewhere safe (Excel, SharePoint, etc.).
- Everything runs in the browser. The only outside file it loads is the D3.js charting library from cdn.jsdelivr.net.

## Changing this tool

The page and its logic are in `index.html` in this folder: the data parsing (`parseCSV`) and drawing (`render...`) functions are in the `<script>` at the bottom, and the sample data is the `placeholder` of the CSV box. The look is shared with the other tools: change it in `hub/theme.css` and `hub/tool.css` (see MAINTAINING.md). Only styles unique to this tool are in its own `<style>` block.
