/* ==========================================================================
   KBC TOOLS HUB: REGISTRY
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to add, remove, rename, reorder or
   re-categorize a tool or a helpful link. The hub page (index.html) builds
   its sidebar, home page cards and search from what is listed here.

   Order matters: tools and links appear in the same order as below.

   To add a tool:
     1. Put its files in  tools/<folder>/index.html
     2. Add one entry to `tools` below (copy an existing one).
     3. In the tool's <head>, add the shared look and theme support:
          <link rel="stylesheet" href="../../hub/theme.css">
          <link rel="stylesheet" href="../../hub/tool.css">
          <script src="../../hub/tool.js"></script>
          <script src="../../hub/export.js"></script>   (only if it exports a PNG)
        Easiest: copy an existing tool folder and change it. See MAINTAINING.md.

   Field reference for a tool:
     id          Short unique id, used in the URL (index.html#/<id>). No spaces.
     name        Display name.
     subtitle    Small caption under the name.
     category    Must match an `id` in `categories`.
     path        Path to the tool's page, relative to index.html.
                 May also be a full https:// URL (it opens in a new tab).
     icon        One of: pin, map, gantt, grid, alert, flow, bars, dashboard, doc,
                 table, chart, link, tool. (Defined in hub/hub.js -> ICONS.)
     accent      Tint for the round icon on the tool's home-page card (hex).
     description One or two sentences for the home page card.
     tags        Short keywords; also used by search.
     docs        (Optional) Path to the tool's README, shown as a "Help" button.
     status      'live' or 'beta'. 'beta' shows an amber badge.
     hidden      (Optional) true to keep the tool in the repo but hide it.
   ========================================================================== */

window.KBC_HUB = {

  title: 'Tools Hub',

  // Shown in the footer. Update when ownership changes.
  owner: 'Maintained by the KBC team',

  // Optional: link to this project's GitHub repo. When set, a "Source" link
  // appears in the sidebar. Leave '' to hide.
  repoUrl: '',

  /* ── CATEGORIES (sidebar sections, in display order) ─────────────────── */
  categories: [
    { id: 'mapping',  name: 'Mapping' },
    { id: 'fora',     name: 'FORA' },
    { id: 'project',  name: 'Project Management' },
    { id: 'charts',   name: 'Charts & Diagrams' }
  ],

  /* ── TOOLS ───────────────────────────────────────────────────────────── */
  tools: [
    {
      id: 'zip-map',
      name: 'ZIP Series Plotter',
      subtitle: 'Mapping & Visualization',
      category: 'mapping',
      path: 'tools/zip_map/index.html',
      docs: 'tools/zip_map/guide.html',
      icon: 'pin',
      accent: '#21409A',
      description: 'Plot up to 10 series of U.S. ZIP codes on an interactive map. Control pin color, shape and size per series. Export high-resolution PNG.',
      tags: ['D3.js', 'ZIP Codes', 'PNG Export', 'Projections'],
      status: 'live'
    },
    {
      id: 'choropleth',
      name: 'Choropleth Map',
      subtitle: 'Mapping & Visualization',
      category: 'mapping',
      path: 'tools/choropleth_map/index.html',
      docs: 'tools/choropleth_map/guide.html',
      icon: 'map',
      accent: '#21409A',
      description: 'Shade U.S. states or counties by value across up to 6 data layers, with color schemes, scale types and custom ranges. Export high-resolution PNG.',
      tags: ['D3.js', 'Choropleth', 'State / County', 'PNG Export'],
      status: 'live'
    },
    {
      id: 'fora',
      name: 'FORA Guide',
      subtitle: 'Financial and Other Risk Assessment',
      category: 'fora',
      path: 'tools/fora/index.html',
      docs: 'tools/fora/guide.html',
      icon: 'doc',
      accent: '#2b579a',
      description: 'Step-by-step instructions for completing a FORA: what goes in each field, where to look, and what to say. Download the March 2026 Word template.',
      tags: ['FORA', 'Word Template', 'Due Diligence'],
      status: 'live'
    },
    {
      id: 'gantt',
      name: 'Gantt Chart Builder',
      subtitle: 'Project Planning',
      category: 'project',
      path: 'tools/gantt/index.html',
      docs: 'tools/gantt/guide.html',
      icon: 'gantt',
      accent: '#0F6636',
      description: 'Paste a task list as CSV and get a Gantt chart. Color by group, owner or % complete, with a today line. Export PNG.',
      tags: ['D3.js', 'Gantt', 'Timeline', 'PNG Export'],
      status: 'live'
    },
    {
      id: 'raci',
      name: 'RACI Matrix',
      subtitle: 'Responsibility Mapping',
      category: 'project',
      path: 'tools/raci_matrix/index.html',
      docs: 'tools/raci_matrix/guide.html',
      icon: 'grid',
      accent: '#00A9E0',
      description: 'Lay out who is Responsible, Accountable, Consulted and Informed for each task. Export CSV.',
      tags: ['RACI', 'Roles', 'Stakeholders', 'CSV Export'],
      status: 'live'
    },
    {
      id: 'risk-register',
      name: 'Risk Register',
      subtitle: 'Risk Management',
      category: 'project',
      path: 'tools/risk_register/index.html',
      docs: 'tools/risk_register/guide.html',
      icon: 'alert',
      accent: '#c0392b',
      description: 'Score risks by probability and impact on a heat map. Track owners, mitigation and status. Export CSV.',
      tags: ['Risk', 'Heat Map', 'Mitigation', 'CSV Export'],
      status: 'live'
    },
    {
      id: 'sankey',
      name: 'Sankey Diagram',
      subtitle: 'Flow Visualization',
      category: 'charts',
      path: 'tools/sankey/index.html',
      docs: 'tools/sankey/guide.html',
      icon: 'flow',
      accent: '#E37222',
      description: 'Show how amounts flow through up to 6 levels of categories. Export PNG.',
      tags: ['D3.js', 'Sankey', 'Flow', 'PNG Export'],
      status: 'live'
    },
    {
      id: 'waterfall',
      name: 'Waterfall Chart',
      subtitle: 'Financial Visualization',
      category: 'charts',
      path: 'tools/waterfall/index.html',
      docs: 'tools/waterfall/guide.html',
      icon: 'bars',
      accent: '#21409A',
      description: 'Build waterfall charts with positive, negative, subtotal and total bars. Totals are calculated for you. Export PNG.',
      tags: ['D3.js', 'Waterfall', 'Financial', 'PNG Export'],
      status: 'live'
    }
  ],

  /* ── HELPFUL LINKS (optional, shown on the home page) ──────────────────
     Groups of outside links: { name: 'Group', collapsed: false, links: [
       { title: 'Site', url: 'https://…', desc: 'What it is', tags: ['Tag'] } ] }
     Empty for now. (The Exchange Regulators list lives in the FORA Guide:
     tools/fora/index.html.)                                              */
  linkGroups: []
};
