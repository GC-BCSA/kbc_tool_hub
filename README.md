<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="hub/img/kbc-logo-white.png">
    <img src="hub/img/kbc-logo.png" alt="KBC logo" width="96">
  </picture>
</p>

<h1 align="center">Tools Hub</h1>

<p align="center">
  Maps, charts and project tools in one web page.<br>
  No install, no login, no server, and nothing is ever saved.
</p>

<p align="center">
  <img src="hub/guide/home.png" alt="The Tools Hub home page" width="900">
</p>

---

## Contents

| Section | What's in it |
|---|---|
| [Quick start](#quick-start) | Open the hub and make your first chart |
| [Important: nothing is saved](#important-nothing-is-saved) | Read this before you start |
| [The tools](#the-tools) | All 8 tools, each with a visual guide |
| [The hub at a glance](#the-hub-at-a-glance) | Every button, numbered |
| [Using a tool](#using-a-tool) | Help, Reload and New tab |
| [Troubleshooting](#troubleshooting) | Fixes for common problems |
| [For whoever maintains this](#for-whoever-maintains-this) | Folder layout, where to change things, history |

---

## Quick start

1. **Open `index.html`.** Double-click it, or go to the address where the folder is hosted (GitHub Pages, SharePoint or any web server).
2. **Pick a tool** from the list on the left or from the cards.
3. **Paste your data**, or click **CSV template** to download a starter file. Every tool opens with example data, so you can see how it works first.
4. **Export** a PNG or CSV before you leave the tool.

> [!TIP]
> Stuck on a tool? Click **Help** at the top right of the tool. It opens a step-by-step guide with screenshots.

## Important: nothing is saved

> [!IMPORTANT]
> The hub and the tools **never store anything**: no browser storage, no cookies, no cache. Switching tools, clicking **Reload**, refreshing or closing the page clears what you entered.
>
> - Keep your data in Excel or a CSV file and paste it in each time.
> - Export your chart, map or table **before** you leave the tool.

---

## The tools

Click a picture to open the tool's visual guide.

<table>
<tr>
<td width="50%" valign="top">
<a href="tools/fora/guide.html"><img src="tools/fora/guide/hero.png" alt="FORA Guide"></a>
<h3>FORA Guide</h3>
How to complete a Financial and Other Risk Assessment, step by step, with filing databases by country and the March 2026 Word template.<br>
<a href="tools/fora/guide.html">Visual guide</a> · <a href="tools/fora/README.md">README</a>
</td>
<td width="50%" valign="top">
<a href="tools/zip_map/guide.html"><img src="tools/zip_map/guide/hero.png" alt="ZIP Series Plotter"></a>
<h3>ZIP Series Plotter</h3>
Plot up to 10 series of U.S. ZIP codes on a map, with pin color, shape and size per series. Export PNG.<br>
<a href="tools/zip_map/guide.html">Visual guide</a> · <a href="tools/zip_map/README.md">README</a>
</td>
</tr>
<tr>
<td valign="top">
<a href="tools/choropleth_map/guide.html"><img src="tools/choropleth_map/guide/hero.png" alt="Choropleth Map"></a>
<h3>Choropleth Map</h3>
Shade U.S. states or counties by value across up to 6 layers. Export PNG.<br>
<a href="tools/choropleth_map/guide.html">Visual guide</a> · <a href="tools/choropleth_map/README.md">README</a>
</td>
<td valign="top">
<a href="tools/gantt/guide.html"><img src="tools/gantt/guide/hero.png" alt="Gantt Chart Builder"></a>
<h3>Gantt Chart Builder</h3>
Paste a task list as CSV and get a Gantt chart, colored by group, owner or % complete. Export PNG.<br>
<a href="tools/gantt/guide.html">Visual guide</a> · <a href="tools/gantt/README.md">README</a>
</td>
</tr>
<tr>
<td valign="top">
<a href="tools/raci_matrix/guide.html"><img src="tools/raci_matrix/guide/hero.png" alt="RACI Matrix"></a>
<h3>RACI Matrix</h3>
Who is Responsible, Accountable, Consulted and Informed for each task, with automatic checks. Export CSV.<br>
<a href="tools/raci_matrix/guide.html">Visual guide</a> · <a href="tools/raci_matrix/README.md">README</a>
</td>
<td valign="top">
<a href="tools/risk_register/guide.html"><img src="tools/risk_register/guide/hero.png" alt="Risk Register"></a>
<h3>Risk Register</h3>
Score risks by probability × impact on a heat map and track owners, mitigation and status. Export CSV.<br>
<a href="tools/risk_register/guide.html">Visual guide</a> · <a href="tools/risk_register/README.md">README</a>
</td>
</tr>
<tr>
<td valign="top">
<a href="tools/sankey/guide.html"><img src="tools/sankey/guide/hero.png" alt="Sankey Diagram"></a>
<h3>Sankey Diagram</h3>
Show how an amount splits and flows across up to 6 levels. Export PNG.<br>
<a href="tools/sankey/guide.html">Visual guide</a> · <a href="tools/sankey/README.md">README</a>
</td>
<td valign="top">
<a href="tools/waterfall/guide.html"><img src="tools/waterfall/guide/hero.png" alt="Waterfall Chart"></a>
<h3>Waterfall Chart</h3>
Show how a starting value is built up or worn down, with subtotals and totals calculated for you. Export PNG.<br>
<a href="tools/waterfall/guide.html">Visual guide</a> · <a href="tools/waterfall/README.md">README</a>
</td>
</tr>
</table>

Every tool also works on its own: open `tools/<folder>/index.html` directly.

**Every PNG tool** (maps, Gantt, Sankey, Waterfall) shares the same export window: choose an aspect ratio (1:1, 2:3, 3:2, 4:5, 5:4 or 16:9), a solid or transparent background, and drag the picture into place. **The charts** also let you click any text to change its font, size, color, bold, italic or underline, or apply one style to all text.

---

## The hub at a glance

<p align="center">
  <img src="hub/guide/home-tour.png" alt="The hub home page with numbered markers" width="900">
</p>

| # | What it is | What it does |
|:-:|---|---|
| 1 | **Sidebar** | Every tool, grouped by category. Click one to open it. |
| 2 | **Search** | Filters the tools as you type. Press `/` to jump to it from anywhere. |
| 3 | **Light / dark** | Switches the hub and the open tool. Every visit starts in dark mode. |
| 4 | **Tool cards** | A short description of each tool. Click **Open**. |
| 5 | **Collapse** | Shrinks the sidebar to icons to give the tool more room. |

<p align="center">
  <img src="hub/guide/home-light.png" alt="The hub in light mode" width="700"><br>
  <sub>The same page in light mode.</sub>
</p>

## Using a tool

<p align="center">
  <img src="hub/guide/tool-tour.png" alt="A tool open inside the hub, with numbered markers" width="900">
</p>

| # | What it is | What it does |
|:-:|---|---|
| 1 | **Tool name** | The tool that is open. |
| 2 | **Help** | Opens the tool's visual guide in a new tab. |
| 3 | **Reload** | Starts the tool fresh with its example data. Anything you entered is cleared. |
| 4 | **New tab** | Opens the tool on its own page, full width. |
| 5 | **Collapsed sidebar** | Click an icon to switch tools. The highlighted icon is the open tool. |

**Links can be shared:** `index.html#/sankey` opens straight to the Sankey tool. Use the folder name of any tool after `#/`.

---

## Troubleshooting

<details>
<summary><b>My data disappeared</b></summary>

Nothing is ever saved, by design. Switching tools, **Reload**, refreshing or closing the page clears it. Keep your data in Excel or a CSV file and paste it in again, and export before you leave a tool.
</details>

<details>
<summary><b>A tool shows an error after I paste my data</b></summary>

Click **CSV template** in that tool and compare the column names with yours. Most errors are a missing column or a comma inside a number (write `1000000`, not `1,000,000`). Each tool's **Help** guide has a troubleshooting section.
</details>

<details>
<summary><b>The ZIP map shows no pins</b></summary>

The ZIP Series Plotter looks up ZIP locations online, so it needs an internet connection. Check that the ZIPs are 5 digits and click **Plot ZIPs** again.
</details>

<details>
<summary><b>A chart or map is blank</b></summary>

The charts and maps load a drawing library (D3.js) from the internet. Check your connection, then click **Reload**.
</details>

<details>
<summary><b>Still stuck?</b></summary>

Press `F12`, open **Console**, and send any red messages to the tool owner with your data (or a sample of it).
</details>

---

## For whoever maintains this

> [!NOTE]
> **To add, remove or rename a tool, edit one file: [`tools.js`](tools.js).** [MAINTAINING.md](MAINTAINING.md) has step-by-step instructions for every common change, including the Help guides and how to retake their screenshots.

It's plain HTML, CSS and JavaScript with no build step. Host the folder anywhere that serves files, or open it from disk.

### Folder layout

```
index.html            The hub page (rarely needs editing)
tools.js              ★ THE REGISTRY: list of tools and categories
hub/
  theme.css           ★ Shared look for hub AND tools: colors (light-blue accent), fonts, glass, buttons
  hub.css             Hub page layout
  tool.css            Shared tool layout (top bar, sidebar, chart stage, tables)
  hub.js              Hub behavior (sidebar, search, routing, theme)
  tool.js             Loaded by each tool: light/dark mode, sample data, hub embedding
  export.js           Shared "Export PNG" dialog: aspect ratio, background, position
  textstyle.js        Click any chart text to change its font, size, color, bold/italic/underline
  guide.css           Look of the visual Help guides (tools/<folder>/guide.html)
  guide-screenshots.py  Retakes the guide screenshots and the pictures in this README
  guide/              Pictures used in this README
  img/                KBC logo (dark blue for light mode, white for dark mode) and browser-tab icons
tools/
  <tool folder>/      One folder per tool: index.html, README.md, guide.html (Help page) and guide/ (its screenshots)
README.md             This file
MAINTAINING.md        How to change things (handoff guide)
```

To refresh the pictures in this README after changing the hub's look, run `python hub/guide-screenshots.py hub` (see MAINTAINING.md, section 6).

### Where this came from

This project merges the separate repositories that were under the `GC-BCSA` GitHub account (December 2026):

| Original repo | Now |
|---|---|
| `kbc_tool_hub` | Replaced by this hub (`index.html` + `tools.js`); its links moved into the FORA Guide (section 10) |
| `zip_map` | `tools/zip_map/` |
| `choropleth_map` | `tools/choropleth_map/` |
| `gantt` | `tools/gantt/` |
| `raci_matrix` | `tools/raci_matrix/` |
| `risk_register` | `tools/risk_register/` |
| `sankey` | `tools/sankey/` |
| `waterfall` | `tools/waterfall/` |
| `business_intelligence_manager_dashboard` | Removed (December 2026). The original repository is still on GitHub |
| `gantt_chart_template` | Not copied (an alternative Gantt viewer; the original repository is still on GitHub) |

Changes made to the tools during the merge: every tool was restyled to the shared glass look with the KBC logo, labels moved to sentence case, the sample data now loads on open, and the Waterfall chart's handling of starting totals was fixed. Since then they gained the shared PNG export window, click-to-style text, axis options (Gantt, Waterfall), up to 6 Sankey levels and the visual Help guides. Their calculations are otherwise unchanged, and each tool still works on its own.
