# Maintaining the Tools Hub

A practical guide for whoever looks after this next. No prior knowledge of the project needed. Basic comfort editing a text file is enough for most tasks.

**Golden rule:** almost every change is an edit to **[`tools.js`](tools.js)**. You rarely need to touch `index.html` or the `hub/` folder.

After any change, open `index.html` in a browser (or refresh it) to check.

---

## Contents

1. [Add a new tool](#1-add-a-new-tool)
2. [Remove or hide a tool](#2-remove-or-hide-a-tool)
3. [Rename, re-describe or re-order a tool](#3-rename-re-describe-or-re-order-a-tool)
4. [Add, edit or remove a helpful link](#4-add-edit-or-remove-a-helpful-link)
5. [Add or rename a category](#5-add-or-rename-a-category)
6. [Change a tool itself](#6-change-a-tool-itself)
7. [Change the hub's look](#7-change-the-hubs-look)
8. [Publish / host it](#8-publish--host-it)
9. [Outside services the tools depend on](#9-outside-services-the-tools-depend-on)
10. [Known issues](#10-known-issues)
11. [Testing checklist](#11-testing-checklist)
12. [How the hub works (for developers)](#12-how-the-hub-works-for-developers)

---

## 1. Add a new tool

1. **Create a folder** `tools/my_new_tool/` and put the tool's page in it as `index.html` (plus any files it needs). Use relative paths inside the tool (`data.js`, not `C:\...`).
2. **Register it** in `tools.js`: copy an existing entry in the `tools: [ ... ]` list, paste it where you want it to appear, and edit the fields:

   ```js
   {
     id: 'my-new-tool',                       // unique, no spaces; becomes index.html#/my-new-tool
     name: 'My New Tool',
     subtitle: 'What Kind Of Tool',
     category: 'charts',                      // must match a category id
     path: 'tools/my_new_tool/index.html',
     docs: 'tools/my_new_tool/guide.html',    // optional: what the Help button opens
     icon: 'chart',                           // see list below
     accent: '#21409A',
     description: 'One or two sentences for the home page card.',
     tags: ['Keyword', 'Another'],
     status: 'live'                           // or 'beta'
   },
   ```

   Watch the commas: each entry ends with `},` except the last one in the list.

3. **Give it the shared look.** The quickest way is to **copy an existing tool folder** (e.g. `tools/waterfall/`) and change it. Otherwise, put these lines in the tool's `<head>`:

   ```html
   <link rel="icon" type="image/png" href="../../hub/img/favicon.png">
   <link rel="stylesheet" href="../../hub/theme.css">  <!-- colors, fonts, buttons, inputs -->
   <link rel="stylesheet" href="../../hub/tool.css">   <!-- shared tool layout -->
   <script src="../../hub/tool.js"></script>            <!-- light/dark mode -->
   <script src="../../hub/export.js"></script>          <!-- only if the tool exports a PNG -->
   <script src="../../hub/textstyle.js"></script>       <!-- click-to-style text; also add data-kbc-text-edit to the chart <svg> -->
   ```

   and lay the page out the same way as the existing tools: a `<header>` (logo block on the left, buttons on the right), then `<div class="main">` holding a `<div class="sidebar">` and a `<div class="chart-area">` (dark stage for drawings) or `<div class="content-area">` (glass panel for tables). Use the existing button classes (`hbtn primary`, `hbtn ghost`, `hbtn green` for export, `sbtn`). The logo block is:

   ```html
   <div class="tool-brand" data-kbc-hide-embedded>
     <span class="tool-logo"><img src="../../hub/img/kbc-logo.png" alt="KBC"></span>
     <div class="logo">My New Tool<span>· Tools Hub</span></div>
     <button class="icon-btn" type="button" data-kbc-theme-toggle></button>
   </div>
   ```

   `data-kbc-hide-embedded` hides it inside the hub (the hub shows its own title); `data-kbc-theme-toggle` turns the button into a light/dark switch.

4. Add a short `README.md` in the tool folder (copy `tools/waterfall/README.md` as a template) and a row in the table in the main `README.md`.
5. Optional: add a visual guide (see **Help guides** in section 6). Until then, point `docs` at the README.

**Icons available:** `pin`, `map`, `gantt`, `grid`, `alert`, `flow`, `bars`, `dashboard`, `table`, `chart`, `link`, `tool`. To add more, add an entry to `ICONS` near the top of `hub/hub.js` (any 24×24 SVG path, e.g. from [feathericons.com](https://feathericons.com)).

**Linking to a tool hosted elsewhere:** set `path` to the full `https://…` address. It shows in the hub but opens in a new browser tab. Most outside websites refuse to be shown inside another page.

## 2. Remove or hide a tool

- **Hide (keep files):** add `hidden: true` to its entry in `tools.js`.
- **Remove:** delete its entry from `tools.js`, then delete its folder under `tools/`.

## 3. Rename, re-describe or re-order a tool

Edit its entry in `tools.js`. The order of entries is the order shown on the home page and in the sidebar. Changing `id` changes the tool's link (`index.html#/<id>`), so any bookmarks to the old id will land on the home page.

## 4. Add, edit or remove a helpful link

**FORA filing databases (Exchange Regulators):** these are listed only in the FORA Guide. Edit the `REGULATORS` list near the bottom of `tools/fora/index.html`. Each link is one line:

```js
{ title: 'SEC EDGAR', url: 'https://www.sec.gov/cgi-bin/browse-edgar', desc: 'The benchmark; free HTML/XBRL', tags: ['USA', 'Americas'] },
```

**General links on the hub home page:** `linkGroups` in `tools.js` is empty for now. To add a group: `{ name: 'Group name', collapsed: false, links: [ … ] }`, with links in the format above. `category: '<category id>'` puts the group inside that section; without it, it shows under a "Helpful links" heading.

If a description contains an apostrophe, wrap it in double quotes: `desc: "BaFin's database"`.

## 5. Add or rename a category

Categories are the `categories` list at the top of `tools.js`. Each tool's `category` must match a category's `id`. Categories with no tools are hidden automatically. Their order in the list is their order on screen.

## 6. Change a tool itself

Each tool lives in its folder's `index.html`:

- **Look:** shared by all tools. Colors, fonts, buttons and inputs are in `hub/theme.css`; the tool layout (top bar, glass sidebar, dark chart stage, tables, map cards) is in `hub/tool.css`. Change those to restyle **every** tool at once. Each tool also has a small `<style>` block at the top for things only it uses (e.g. the RACI badges).
- **Page layout** in the `<body>`. The sidebar holds the inputs, the header holds the buttons.
- **Logic** in the `<script>` at the bottom: `parseCSV` reads the pasted data, `render…` draws it, `exportPNG` / `exportCSVOut` save it, `TEMPLATE` is the downloadable starter CSV.
- **Sample data** is the `placeholder` text of the CSV box. Because the box has `data-kbc-prefill`, the sample is loaded into it when the tool opens, so it starts with a working example.
- **Chart and map colors** are set in each tool's JavaScript (they are drawn on a dark background, `--stage-bg` in `hub/tool.css`, and PNG exports use the same `#1c2733`).


Test a tool both on its own (open its `index.html`) and inside the hub.

### Help guides

The **Help** button opens `tools/<folder>/guide.html`: a step-by-step page with numbered screenshots, a quick start, troubleshooting and a reference table. It uses the shared look in `hub/guide.css`.

- **Change the words:** edit `guide.html` directly. It is plain HTML; each section is a `<section class="g-sec">`, and each step with a picture is a `<div class="g-step">`.
- **Retake the screenshots** after changing a tool's layout: install Playwright once (`pip install playwright`, then `playwright install chromium`), then run `python hub/guide-screenshots.py` (all tools) or `python hub/guide-screenshots.py sankey` (one tool). It opens each tool, loads its sample data, adds the numbered badges and writes the pictures to `tools/<folder>/guide/`. The numbers and what they point at are listed per tool in the `TOOLS` table in that script; keep them in step with the numbered list in `guide.html`.
- **New tool:** copy an existing tool's `guide.html` (e.g. `tools/waterfall/guide.html`), add an entry for the tool in `hub/guide-screenshots.py`, run it, and set `docs` in `tools.js`.

## 7. Change the look (hub and tools)

- **Style:** the hub and every tool use a *frosted glass* look: semi-transparent, blurred panels (`.glass`) floating over a soft color backdrop (`.scene`), with pill-shaped buttons and the Outfit font.
- **Colors / fonts / sizes / roundness / blur:** the variables at the top of `hub/theme.css` (shared by the hub and all tools). `:root` = dark mode (the default), `:root[data-theme="light"]` = light mode.
- **Accent color (currently light blue):** change `--accent-rgb`, `--accent`, `--accent-hi` (accent used for text) and `--on-accent` (text on accent buttons) in **both** blocks. Keep `--on-accent` dark if the accent is a light color, so button text stays readable.
- **Backdrop colors:** the `--scene` gradients in both blocks.
- **Glass strength:** `--glass` / `--glass-strong` (transparency) and `--blur`.
- **Layouts:** `hub/hub.css` = the hub page, `hub/tool.css` = the tools.
- **Logo:** `hub/img/kbc-logo.png` (dark blue, used in light mode) and `hub/img/kbc-logo-white.png` (white, used in dark mode). The browser-tab icon is `hub/img/favicon.png` (`favicon-white.png` when the browser is in dark mode) (and `apple-touch-icon.png` for phones). To change the logo, replace those files and keep the names.
- **Title and sidebar footer text:** `title` and `owner` at the top of `tools.js`.
- **Home page headline, intro sentence and "How it works" steps:** in `index.html`, inside `<div class="hero">`.
- **Source-code button:** set `repoUrl` in `tools.js` to the GitHub repo address. This also makes a **Help** button whose `docs` is a `.md` file open the formatted README on GitHub. `.html` guides always open as pages.

## 8. Publish / host it

The whole folder is static files, so any of these work:

- **GitHub Pages:** push this folder to a GitHub repository, then *Settings → Pages → Deploy from branch → `main` / root*. The hub will be at `https://<account>.github.io/<repo>/`. The `.nojekyll` file is there so GitHub serves every file as-is.
- **Shared drive / SharePoint / Teams:** copy the folder; people open `index.html`. (Some SharePoint configurations download `.html` files instead of displaying them. If so, use GitHub Pages or an internal web server.)
- **Locally:** double-click `index.html`. Everything works from a file, except that the maps need internet access (see next section).

The old per-tool GitHub Pages sites (`gc-bcsa.github.io/zip_map/` etc.) still work independently. Once the hub is live, consider adding a link to the hub in those old repos' READMEs, or archiving them.

## 9. Outside services the tools depend on

The tools need internet access for these. If one ever disappears, this is where to look.

| Used by | What | Address |
|---|---|---|
| All chart & map tools | D3.js charting library | `cdn.jsdelivr.net/npm/d3@7` |
| Sankey | d3-sankey plugin | `cdn.jsdelivr.net/npm/d3-sankey@0.12.3` |
| Both maps | TopoJSON library + U.S./world map shapes | `cdn.jsdelivr.net/npm/topojson-client@3`, `us-atlas@3`, `world-atlas@2` |
| ZIP map | ZIP code → latitude/longitude | First tries `cdn.jsdelivr.net/npm/us-zips/index.json`, then falls back to the free API `api.zippopotam.us` (one request per ZIP code) |
| Hub & tools | Fonts: Outfit and JetBrains Mono (loaded by `hub/theme.css`). Optional, falls back to system fonts | `fonts.googleapis.com` |

The ZIP map is the only tool that sends user data (the ZIP codes) to an outside service. All other data stays in the browser.

To remove the dependency on the CDN, download the files and change the `<script src="https://cdn.jsdelivr.net/...">` lines to local copies.

## 10. Known issues

These were already present in the original tools:

- **ZIP map:** the primary ZIP database URL (`us-zips/index.json`) returns 404, so every lookup goes through the zippopotam.us fallback. It works but is slower for large lists, and appears as a red 404 in the browser console. Fix: host a ZIP → lat/lon JSON file in `tools/zip_map/` and point `loadZipDB()` at it.
- **Gantt / Sankey / Waterfall / RACI / Risk:** the CSV readers split on plain commas, so values can't contain commas (even in quotes).

Fixed during the merge (December 2026): the builders no longer open with "No data" (the sample now loads automatically), and the Waterfall chart now uses the value of a `total` row as a starting balance instead of ignoring it.

## 11. Testing checklist

After a change, open `index.html` and check:

- [ ] Home page shows every tool card and the links; search filters them.
- [ ] Each tool opens from the sidebar and from its card.
- [ ] The light/dark button changes the hub **and** the open tool.
- [ ] Open a tool on its own (`tools/<folder>/index.html`): it has the logo, its own light/dark button, and works.
- [ ] Switch between two tools and back: the first starts fresh with its sample data (nothing is kept).
- [ ] *Help* opens the tool's guide and *New Tab* opens the tool.
- [ ] Press F12 → Console: no red errors except the known ZIP-map 404.

## 12. How the hub works (for developers)

- `index.html` loads `tools.js` (sets `window.KBC_HUB`) and `hub/hub.js`, which builds the sidebar, cards and links from it.
- Routing uses the URL hash: `#/` is home, `#/<tool id>` is a tool, `#/links` scrolls to the links.
- The open tool runs in a single `<iframe>`. Switching tools or going home removes it, so every tool starts fresh. *Reload* re-creates the tool's page.
- **PNG export** is shared: `hub/export.js` builds the export dialog (aspect ratios 1:1, 2:3, 3:2, 4:5, 5:4, 16:9; solid or transparent background; drag to position; 2000 px on the short side). A tool's `exportPNG()` just calls `KBCExport.open({ svg, name, crop, background, prepare })`; the options are explained at the top of `export.js`. Change the ratios or size there and every tool follows.
- **Text styling** is shared too: `hub/textstyle.js` lets users click any text in an `<svg data-kbc-text-edit>` and change its font (12 choices, listed in `FONTS` at the top of the file), size, color, bold, italic and underline, or copy one text's style to all text in the chart ("Apply to all text" / "Reset all"). Styles are re-applied after every redraw and appear in PNG exports. They are kept only in memory while the page is open.
- **No data is ever stored or cached** by the hub or the tools: no `localStorage`, `sessionStorage`, cookies, IndexedDB or service workers. Keep it that way. `hub/tool.js` also turns off browser autofill, always reloads the example data, and reloads a page that the browser restores from its back/forward cache.
- The theme is not saved: every visit starts dark, and a light/dark change lasts only until the page is closed. The hub passes it to a tool as `?theme=dark` on first load and via `postMessage({kbc:'theme', theme})` on change. `hub/tool.js` (inside the tool) applies it as `<html data-theme="…">`, adds class `kbc-embedded` (which hides `[data-kbc-hide-embedded]` elements and makes the tool's background transparent) and fires a `kbc-theme` window event. Opened on its own, `tool.js` starts dark and wires up `[data-kbc-theme-toggle]` buttons.
- Styles load in layers: `hub/theme.css` (tokens, buttons, inputs; shared) → `hub/hub.css` (hub page) or `hub/tool.css` (tools) → the tool's own small `<style>`. `tool.css` also maps the tools' older variable names (`--text-dim`, `--border`, `--font-mono`, ...) onto the theme, because some tool JavaScript still uses them.
- Careful when editing CSS comments: never write `*/` inside a comment (for example a path like `tools/*/`). It ends the comment early and silently breaks the rules after it.
- Everything uses plain `<script>` tags (no `fetch` of local files), so the hub works from `file://` as well as from a web server.
