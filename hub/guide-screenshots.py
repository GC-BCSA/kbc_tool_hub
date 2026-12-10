"""
KBC TOOLS: RETAKE THE SCREENSHOTS IN THE HELP GUIDES
-------------------------------------------------------------------------------
Each tool's Help button opens tools/<folder>/guide.html. The pictures in those
guides live in tools/<folder>/guide/ and are taken by this script, so that
after a tool changes you can refresh them in one go instead of by hand.

You only need this if you change how a tool looks. The guide text itself is
plain HTML: edit tools/<folder>/guide.html directly.

Requirements (one-time):
    pip install playwright
    python -m playwright install chromium
Run from anywhere:
    python hub/guide-screenshots.py            (all tools)
    python hub/guide-screenshots.py gantt      (one tool, by folder name)
    python hub/guide-screenshots.py hub        (the hub pictures in the main README)

The ZIP Series Plotter screenshots need an internet connection (it looks up
ZIP code locations online).
"""
import sys, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = ROOT.as_uri() + '/tools/'

# Numbered markers drawn on the "screen at a glance" picture.
BADGE_JS = r"""
(items) => {
  const find = (spec) => {
    if (spec.startsWith('text=')) {
      const want = spec.slice(5);
      return [...document.querySelectorAll('button, a, label, .view-tabs')]
        .find(e => e.offsetParent !== null && e.innerText.trim().replace(/\s+/g,' ') === want);
    }
    return [...document.querySelectorAll(spec)].find(e => e.getClientRects().length);
  };
  for (const it of items) {
    const el = find(it.sel); if (!el) { console.warn('badge: not found', it.sel); continue; }
    const r = el.getBoundingClientRect();
    const pos = { tl: [r.left - 10, r.top - 10], tr: [r.right - 18, r.top - 10],
                  l: [r.left - 14, r.top + r.height/2 - 14], c: [r.left + r.width/2 - 14, r.top + r.height/2 - 14],
                  tc: [r.left + r.width/2 - 14, r.top + 8], bl: [r.left - 10, r.bottom - 18] }[it.at || 'tl'];
    const b = document.createElement('div');
    b.className = 'guide-badge'; b.textContent = it.n;
    b.style.cssText = `position:fixed;left:${Math.max(2,pos[0])}px;top:${Math.max(2,pos[1])}px;z-index:99999;width:28px;height:28px;border-radius:50%;
      display:grid;place-items:center;background:#6cc9f2;color:#062233;font:700 14px Arial,sans-serif;
      box-shadow:0 0 0 3px rgba(6,34,51,.9),0 6px 14px rgba(0,0,0,.55);pointer-events:none`;
    document.body.appendChild(b);
  }
}
"""

def union_clip(page, sels, pad=10, top=40):
    boxes = []
    for s in sels:
        loc = page.locator(s).first
        bb = loc.bounding_box()
        if bb: boxes.append(bb)
    if not boxes: raise RuntimeError(f'nothing to crop for {sels}')
    x0 = min(b['x'] for b in boxes) - pad; y0 = min(b['y'] for b in boxes) - top   # room for the label above
    x1 = max(b['x'] + b['width'] for b in boxes) + pad; y1 = max(b['y'] + b['height'] for b in boxes) + pad
    return {'x': max(0, x0), 'y': max(0, y0), 'width': x1 - max(0, x0), 'height': y1 - max(0, y0)}

# ── Setting up each tool with example data before the pictures ──────────────
def setup_zip(page):
    page.click('text=+ Add series'); page.wait_for_timeout(300)   # the map starts with one series; add a second
    zips = ['10001, 02108, 19103, 20001, 30303, 33101, 60614, 48201, 44113, 15222',
            '94103, 90012, 98101, 97204, 85004, 80202, 75201, 77002, 78701, 84101']
    for i, z in enumerate(zips):
        ta = page.locator('.series-card .zip-input').nth(i)
        ta.fill(z); ta.dispatch_event('change'); ta.dispatch_event('input')
    page.locator('.series-card .state-input').nth(0).fill('PA, NY'); page.locator('.series-card .state-input').nth(0).dispatch_event('change')
    page.click('text=Plot ZIPs'); page.wait_for_timeout(6000)
    page.evaluate("()=>document.querySelectorAll('.sidebar *').forEach(e=>{ if (e.scrollTop) e.scrollTop = 0; })")

CHORO_DATA = """California, 88
Texas, 72
Florida, 64
New York, 81
Pennsylvania, 55
Ohio, 47
Illinois, 60
Georgia, 52
Washington, 77
Colorado, 69
Arizona, 50
Michigan, 45
West Virginia, 31
Kentucky, 36
Oregon, 71
Nevada, 42
Utah, 58
Virginia, 66
North Carolina, 57
Massachusetts, 84
Minnesota, 63
Wisconsin, 49
Missouri, 41
Tennessee, 39
Alabama, 33
Louisiana, 35
Iowa, 44
Kansas, 40
Nebraska, 43
New Mexico, 46"""

def setup_choro(page):
    ta = page.locator('.series-card .data-input').first
    ta.fill(CHORO_DATA); ta.dispatch_event('change')
    page.click('text=Plot data'); page.wait_for_timeout(2500)

def click_text(page, sel='#chart-svg text'):
    i = page.evaluate("(s)=>[...document.querySelectorAll(s)].findIndex(e=>e.textContent.trim().length>3&&e.getBoundingClientRect().width>20)", sel)
    page.locator(sel).nth(i).click(); page.wait_for_timeout(300)

# ── What to photograph, per tool ────────────────────────────────────────────
CHART_TOUR = lambda opt: [
    {'sel': '#csvInput', 'n': 1, 'at': 'tr'},
    {'sel': opt, 'n': 2, 'at': 'tr'},
    {'sel': '.sidebar-footer .sbtn.primary', 'n': 3, 'at': 'tl'},
    {'sel': 'text=CSV template', 'n': 4, 'at': 'tr'},
    {'sel': '.chart-area', 'n': 5, 'at': 'bl'},
    {'sel': 'text=Reset view', 'n': 6, 'at': 'tl'},
    {'sel': 'text=Export PNG', 'n': 7, 'at': 'tl'},
    {'sel': '[data-kbc-theme-toggle]', 'n': 8, 'at': 'tr'},
    {'sel': '#chartStatus', 'n': 9, 'at': 'l'},
]

TOOLS = {
  'gantt': {
    'hero': '.chart-area', 'tour': CHART_TOUR('#colorBy'),
    'crops': {'data': ['#csvInput', '.sidebar .info-note'],
              'options': ['#colorBy', '#taskLabels'],
              'axis': ['#xTitle', '#xAngle', '#dateFmt']},
    'export': True, 'textstyle': True,
  },
  'sankey': {
    'hero': '.chart-area', 'tour': CHART_TOUR('#alignSelect'),
    'crops': {'data': ['#csvInput', '.sidebar .info-note'],
              'options': ['#alignSelect', '#labelRot', '#colorScheme']},
    'export': True, 'textstyle': True,
  },
  'waterfall': {
    'hero': '.chart-area', 'tour': CHART_TOUR('#fmtSelect'),
    'crops': {'data': ['#csvInput', '.sidebar .info-note'],
              'options': ['#fmtSelect', '#lblSelect', '.legend-row'],
              'axis': ['#xTitle', '#xAngle']},
    'export': True, 'textstyle': True,
  },
  'raci_matrix': {
    'hero': '.content-area',
    'tour': [{'sel': '#csvInput', 'n': 1, 'at': 'tr'}, {'sel': '.sidebar .info-note', 'n': 2, 'at': 'tr'},
             {'sel': '.sidebar-footer .sbtn.primary', 'n': 3}, {'sel': 'text=CSV template', 'n': 4, 'at': 'tr'},
             {'sel': '.content-area table', 'n': 5, 'at': 'tl'},
             {'sel': 'text=Export CSV', 'n': 6}, {'sel': '[data-kbc-theme-toggle]', 'n': 7, 'at': 'tr'}],
    'crops': {'data': ['#csvInput', '.sidebar .info-note'], 'check': ['.validation-panel']},
  },
  'risk_register': {
    'hero': '.content-area',
    'tour': [{'sel': '#csvInput', 'n': 1, 'at': 'tr'}, {'sel': '#sortBy', 'n': 2, 'at': 'tr'}, {'sel': '#filterStatus', 'n': 3, 'at': 'tr'},
             {'sel': '.sidebar-footer .sbtn.primary', 'n': 4}, {'sel': '.heatmap-wrap', 'n': 5, 'at': 'tl'},
             {'sel': '.risk-table', 'n': 6, 'at': 'tl'}, {'sel': 'text=Export CSV', 'n': 7}, {'sel': '[data-kbc-theme-toggle]', 'n': 8, 'at': 'tr'}],
    'crops': {'data': ['#csvInput', '.sidebar .info-note'], 'options': ['#sortBy', '#filterStatus'], 'heat': ['.heatmap-wrap']},
  },
  'zip_map': {
    'setup': setup_zip, 'hero': '.map-area',
    'tour': [{'sel': '.view-tabs', 'n': 1, 'at': 'tl'}, {'sel': 'text=Plot ZIPs', 'n': 2}, {'sel': 'text=Water', 'n': 3},
             {'sel': 'text=Legend', 'n': 4, 'at': 'tl'}, {'sel': 'text=Reset view', 'n': 5, 'at': 'tr'}, {'sel': 'text=Export PNG', 'n': 6, 'at': 'tr'},
             {'sel': '.series-card', 'n': 7, 'at': 'tr'}, {'sel': 'text=+ Add series', 'n': 8}, {'sel': '#terrToggles', 'n': 9, 'at': 'tr'},
             {'sel': '.legend-overlay', 'n': 10, 'at': 'tr'}, {'sel': '.map-area', 'n': 11, 'at': 'tc'}],
    'crops': {'card': ['.series-card'], 'bottom': ['#terrWrap', 'text=+ Add series']},
    'export': True,
  },
  'choropleth_map': {
    'setup': setup_choro, 'hero': '.map-area',
    'tour': [{'sel': '.view-tabs', 'n': 1, 'at': 'tl'}, {'sel': 'text=Plot data', 'n': 2}, {'sel': 'text=Water', 'n': 3},
             {'sel': 'text=Legend', 'n': 4, 'at': 'tl'}, {'sel': 'text=Reset view', 'n': 5, 'at': 'tr'}, {'sel': 'text=Export PNG', 'n': 6, 'at': 'tr'},
             {'sel': '.series-card', 'n': 7, 'at': 'tr'}, {'sel': 'text=+ Add layer', 'n': 8},
             {'sel': '.legend-overlay', 'n': 9, 'at': 'tr'}, {'sel': '.map-area', 'n': 10, 'at': 'tc'}],
    'crops': {'card': ['.series-card']},
    'export': True,
  },
  'fora': {
    'hero': '.content-area',
    'tour': [{'sel': 'header a.hbtn.primary', 'n': 1, 'at': 'tl'}, {'sel': '#toc', 'n': 2, 'at': 'tr'}, {'sel': '.dl', 'n': 3, 'at': 'tr'},
             {'sel': '.hero-actions .btn:not(.primary)', 'n': 4, 'at': 'tr'}, {'sel': '[data-kbc-theme-toggle]', 'n': 5, 'at': 'tr'}],
    'crops': {},
  },
}

def shoot(tool, spec, browser):
    out = ROOT / 'tools' / tool / 'guide'
    out.mkdir(exist_ok=True)
    for f in out.glob('*.png'): f.unlink()
    ctx = browser.new_context(viewport={'width': 1400, 'height': 900}, device_scale_factor=1.5, accept_downloads=True)
    page = ctx.new_page()
    page.goto(BASE + tool + '/index.html'); page.wait_for_timeout(3500 if 'map' in tool else 1500)
    if spec.get('setup'): spec['setup'](page)
    page.locator(spec['hero']).first.screenshot(path=str(out / 'hero.png'))
    page.evaluate(BADGE_JS, spec['tour']); page.wait_for_timeout(100)
    page.screenshot(path=str(out / 'tour.png'))
    page.evaluate("()=>document.querySelectorAll('.guide-badge').forEach(b=>b.remove())")
    # Panel crops need the whole sidebar visible: use a taller window.
    page.set_viewport_size({'width': 1400, 'height': 1500}); page.wait_for_timeout(600)
    for name, sels in spec['crops'].items():
        page.screenshot(path=str(out / f'{name}.png'), clip=union_clip(page, sels))
    page.set_viewport_size({'width': 1400, 'height': 900}); page.wait_for_timeout(600)
    if spec.get('export'):
        page.click('text=Export PNG'); page.wait_for_timeout(1500)
        page.click('#xpRatios [data-r="16:9"]'); page.wait_for_timeout(300)
        page.locator('.xp-panel').screenshot(path=str(out / 'export.png'))
        page.keyboard.press('Escape'); page.wait_for_timeout(200)
    if spec.get('textstyle'):
        click_text(page)
        page.select_option('#tsFont', label='Georgia'); page.click('.ts-t[data-k="bold"]'); page.wait_for_timeout(200)
        page.locator('.ts-pop').screenshot(path=str(out / 'textstyle.png'))
        page.click('#tsResetAll'); page.keyboard.press('Escape')
    ctx.close()
    print('ok', tool, sorted(p.name for p in out.glob('*.png')))

# ── The hub itself: pictures for the main README.md, saved in hub/guide/ ────
def shoot_hub(browser):
    out = ROOT / 'hub' / 'guide'
    out.mkdir(exist_ok=True)
    for f in out.glob('*.png'): f.unlink()
    ctx = browser.new_context(viewport={'width': 1400, 'height': 900}, device_scale_factor=1.5)
    page = ctx.new_page()
    page.goto(ROOT.as_uri() + '/index.html'); page.wait_for_timeout(1200)
    page.screenshot(path=str(out / 'home.png'))
    page.evaluate(BADGE_JS, [{'sel': '#nav', 'n': 1, 'at': 'tr'}, {'sel': '#search', 'n': 2, 'at': 'tl'},
                             {'sel': '#themeBtn', 'n': 3, 'at': 'tl'}, {'sel': '#toolSections .card, #toolSections a', 'n': 4, 'at': 'tl'},
                             {'sel': '#collapseBtn', 'n': 5, 'at': 'tr'}])
    page.wait_for_timeout(100); page.screenshot(path=str(out / 'home-tour.png'))
    page.evaluate("()=>document.querySelectorAll('.guide-badge').forEach(b=>b.remove())")
    page.click('#collapseBtn'); page.wait_for_timeout(400)          # more room for the tool
    page.goto(ROOT.as_uri() + '/index.html#/sankey'); page.wait_for_timeout(2500)
    page.evaluate(BADGE_JS, [{'sel': '#tbTitle', 'n': 1, 'at': 'tr'}, {'sel': '#tbHelp', 'n': 2, 'at': 'tl'},
                             {'sel': '#tbReload', 'n': 3, 'at': 'tl'}, {'sel': '#tbNewTab', 'n': 4, 'at': 'tl'},
                             {'sel': '#nav', 'n': 5, 'at': 'tr'}])
    page.wait_for_timeout(100); page.screenshot(path=str(out / 'tool-tour.png'))
    page.evaluate("()=>document.querySelectorAll('.guide-badge').forEach(b=>b.remove())")
    page.click('#collapseBtn'); page.click('#themeBtn')
    page.goto(ROOT.as_uri() + '/index.html#/'); page.wait_for_timeout(1000)
    page.screenshot(path=str(out / 'home-light.png'))
    ctx.close()
    print('ok hub', sorted(p.name for p in out.glob('*.png')))

if __name__ == '__main__':
    only = sys.argv[1:]
    with sync_playwright() as p:
        try: b = p.chromium.launch(channel='chrome')   # use installed Chrome if present
        except Exception: b = p.chromium.launch()
        if not only or 'hub' in only:
            shoot_hub(b)
        for tool, spec in TOOLS.items():
            if not only or tool in only:
                shoot(tool, spec, b)
        b.close()
