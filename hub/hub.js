/* ==========================================================================
   KBC TOOLS HUB: APP LOGIC
   --------------------------------------------------------------------------
   You normally do NOT need to edit this file. Tools and links are listed in
   tools.js. Edit here only to change how the hub itself behaves.

   How it works:
     - URL routing uses the hash:  index.html#/          -> home page
                                   index.html#/<tool id> -> that tool
     - The open tool runs in a single <iframe>. Switching tools removes it, so
       nothing a user enters is kept: every tool starts fresh each time.
     - Nothing is ever stored in the browser (no localStorage, cookies or
       caches). The light/dark choice lasts only until the page is closed or
       refreshed (dark is the default) and is passed to the tool in its URL
       (?theme=) and by postMessage.
   ========================================================================== */
(function () {
  'use strict';

  var CFG = window.KBC_HUB || { tools: [], categories: [], linkGroups: [] };
  var TOOLS = (CFG.tools || []).filter(function (t) { return !t.hidden; });

  /* ── Icons (24x24 stroke icons). Add a new one here to use it in tools.js ── */
  var ICONS = {
    home: '<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 13 15 13 15 22"/>',
    pin: '<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>',
    map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
    gantt: '<rect x="3" y="4" width="11" height="3" rx="1"/><rect x="7" y="10.5" width="12" height="3" rx="1"/><rect x="11" y="17" width="10" height="3" rx="1"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    flow: '<path d="M3 5h4c2 0 3 4 5 4s3-4 5-4h4"/><path d="M3 12h5c2 0 3 3 4 3s2-3 4-3h5"/><path d="M3 19h6c1 0 2 1 3 1s2-1 3-1h6"/>',
    bars: '<rect x="2" y="14" width="4" height="7" rx="1"/><rect x="7" y="9" width="4" height="12" rx="1"/><rect x="12" y="11" width="4" height="10" rx="1"/><rect x="17" y="5" width="4" height="16" rx="1"/>',
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="10" y1="10" x2="10" y2="20"/>',
    chart: '<line x1="4" y1="20" x2="20" y2="20"/><polyline points="4 16 9 11 13 14 20 6"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    chevron: '<polyline points="6 9 12 15 18 9"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    reload: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    collapse: '<polyline points="15 18 9 12 15 6"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.tool) + '</svg>';
  }

  /* ── Helpers ─────────────────────────────────────────────────────────── */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isExternal(path) { return /^https?:\/\//i.test(path || ''); }
  function findTool(id) { for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i]; return null; }
  function tagsHtml(tags) { return (tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join(''); }
  function docsUrl(tool) {
    if (!tool.docs) return '';
    if (isExternal(tool.docs)) return tool.docs;
    // HTML guides open as pages (locally or on GitHub Pages). A Markdown file opens
    // on GitHub when repoUrl is set, so it renders; otherwise the raw file opens.
    if (/\.html?$/i.test(tool.docs)) return tool.docs;
    return CFG.repoUrl ? CFG.repoUrl.replace(/\/$/, '') + '/blob/main/' + tool.docs : tool.docs;
  }

  /* ── Theme ───────────────────────────────────────────────────────────── */
  function getTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('themeBtn').innerHTML = icon(theme === 'dark' ? 'moon' : 'sun');
    $('themeBtn').title = 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode';
    var frames = document.querySelectorAll('#frames iframe');
    for (var i = 0; i < frames.length; i++) {
      try { frames[i].contentWindow.postMessage({ kbc: 'theme', theme: theme }, '*'); } catch (e) {}
    }
  }

  /* ── Sidebar ─────────────────────────────────────────────────────────── */
  function buildNav() {
    var html = '<a class="nav-item" href="#/" data-route="" title="Home"><span class="nav-ico">' + icon('home') + '</span><span class="nav-label">Home</span></a>';
    (CFG.categories || []).forEach(function (cat) {
      var items = TOOLS.filter(function (t) { return t.category === cat.id; });
      var groups = linkGroupsIn(cat.id);
      html += '<div class="nav-section">' + esc(cat.name) + '</div>';
      if (!items.length && !groups.length) html += '<div class="nav-empty">No tools yet</div>';
      items.forEach(function (t) {
        html += '<a class="nav-item" href="' + (isExternal(t.path) ? esc(t.path) + '" target="_blank" rel="noopener' : '#/' + esc(t.id)) +
          '" data-route="' + esc(t.id) + '" title="' + esc(t.name) + '">' +
          '<span class="nav-ico">' + icon(t.icon) + '</span><span class="nav-label">' + esc(t.name) + '</span></a>';
      });
      groups.forEach(function (g) { html += linkNavItem(g); });
    });
    var loose = linkGroupsIn('');
    if (loose.length) {
      html += '<div class="nav-section">Resources</div>';
      loose.forEach(function (g) { html += linkNavItem(g); });
    }
    $('nav').innerHTML = html;
    $('nav').addEventListener('click', function () { document.body.classList.remove('nav-open'); });
  }

  /* Link groups: a group with `category` lives inside that category's section */
  function linkGroupsIn(catId) {
    var known = (CFG.categories || []).map(function (c) { return c.id; });
    return (CFG.linkGroups || []).filter(function (g) {
      var c = known.indexOf(g.category) !== -1 ? g.category : '';
      return c === catId;
    });
  }
  function linkGroupId(g) { return 'links-' + (CFG.linkGroups || []).indexOf(g); }
  function linkNavItem(g) {
    var id = linkGroupId(g);
    return '<a class="nav-item" href="#/' + id + '" data-route="' + id + '" title="' + esc(g.name) + '"><span class="nav-ico">' + icon('link') +
      '</span><span class="nav-label">' + esc(g.name) + '</span></a>';
  }
  function linkGroupHtml(g) {
    var n = (g.links || []).length;
    var h = '<div class="link-group glass' + (g.collapsed ? ' collapsed' : '') + '" id="' + linkGroupId(g) + '"><button class="link-group-head" type="button">' +
      '<span class="chev">' + icon('chevron') + '</span><span class="lg-name">' + esc(g.name) +
      (g.subtitle ? '<em>' + esc(g.subtitle) + '</em>' : '') + '</span><small>' + n + ' link' + (n === 1 ? '' : 's') + '</small></button><div class="link-grid">';
    (g.links || []).forEach(function (l) {
      h += '<a class="link-card" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
        '<div class="link-title"><span>' + esc(l.title) + '</span><span>↗</span></div>' +
        '<div class="link-desc">' + esc(l.desc) + '</div><div class="tags">' + tagsHtml(l.tags) + '</div></a>';
    });
    return h + '</div></div>';
  }

  function markActive(route) {
    var items = document.querySelectorAll('#nav .nav-item');
    for (var i = 0; i < items.length; i++) items[i].classList.toggle('active', items[i].getAttribute('data-route') === route);
  }

  /* ── Home page ───────────────────────────────────────────────────────── */
  function buildHome() {
    var html = '';
    (CFG.categories || []).forEach(function (cat) {
      var items = TOOLS.filter(function (t) { return t.category === cat.id; });
      var groups = linkGroupsIn(cat.id);
      // A category with no tools still shows, with a placeholder, so new sections are visible.
      html += '<section class="tool-section' + (items.length || groups.length ? '' : ' is-empty') + '"><div class="section-head"><h2>' + esc(cat.name) + '</h2></div><div class="tool-grid">';
      if (!items.length && !groups.length) html += '<div class="card glass placeholder-card"><div class="card-desc">No tools in this section yet. To add one, give it <code>category: \'' + esc(cat.id) + '\'</code> in <code>tools.js</code>.</div></div>';
      items.forEach(function (t) {
        var ext = isExternal(t.path);
        var status = t.status === 'beta' ? 'beta' : 'live';
        html += '<a class="card glass" href="' + (ext ? esc(t.path) + '" target="_blank" rel="noopener' : '#/' + esc(t.id)) + '" style="--card-accent:' + esc(t.accent || '') + '">' +
          '<div class="card-head"><div class="card-icon">' + icon(t.icon) + '</div><div>' +
          '<div class="card-title">' + esc(t.name) + '</div><div class="card-sub">' + esc(t.subtitle) + '</div></div></div>' +
          '<div class="card-desc">' + esc(t.description) + '</div>' +
          '<div class="tags">' + tagsHtml(t.tags) + '</div>' +
          '<div class="card-foot"><span class="status ' + status + '"><i></i>' + (status === 'beta' ? 'Beta' : 'Live') + '</span>' +
          '<span class="btn sm launch">' + (ext ? 'Open ↗' : 'Open') + '</span></div></a>';
      });
      html += '</div>';
      groups.forEach(function (g) { html += linkGroupHtml(g); });
      html += '</section>';
    });
    $('toolSections').innerHTML = html;

    var lh = '';
    linkGroupsIn('').forEach(function (g) { lh += linkGroupHtml(g); });
    $('linkGroups').innerHTML = lh;
    $('linksSection').style.display = lh ? '' : 'none';
    $('homeView').addEventListener('click', function (e) {
      var head = e.target.closest('.link-group-head');
      if (head) head.parentNode.classList.toggle('collapsed');
    });
  }

  /* ── Search (tools + links) ──────────────────────────────────────────── */
  function filter(q) {
    q = q.trim().toLowerCase();
    var total = 0;
    var sections = document.querySelectorAll('#toolSections .tool-section');
    for (var s = 0; s < sections.length; s++) {
      var cards = sections[s].querySelectorAll('.card:not(.placeholder-card)'), vis = 0;
      for (var c = 0; c < cards.length; c++) {
        var hit = !q || cards[c].textContent.toLowerCase().indexOf(q) !== -1;
        cards[c].style.display = hit ? '' : 'none';
        if (hit) vis++;
      }
      total += vis;
    }
    var groups = document.querySelectorAll('#homeView .link-group'), linkTotal = 0;
    for (var g = 0; g < groups.length; g++) {
      var links = groups[g].querySelectorAll('.link-card'), lv = 0;
      for (var l = 0; l < links.length; l++) {
        var lhit = !q || links[l].textContent.toLowerCase().indexOf(q) !== -1;
        links[l].style.display = lhit ? '' : 'none';
        if (lhit) lv++;
      }
      groups[g].style.display = lv ? '' : 'none';
      if (q && lv) groups[g].classList.remove('collapsed');
      linkTotal += lv;
    }
    // A section stays visible if any of its tools or links match.
    for (var s2 = 0; s2 < sections.length; s2++) {
      var shown = sections[s2].querySelectorAll('.card:not(.placeholder-card):not([style*="none"]), .link-group:not([style*="none"])').length;
      sections[s2].style.display = (shown || (!q && sections[s2].classList.contains('is-empty'))) ? '' : 'none';
    }
    var loose = $('linkGroups').querySelectorAll('.link-group:not([style*="none"])').length;
    $('linksSection').style.display = loose ? '' : 'none';
    total += linkTotal;
    $('searchCount').textContent = q ? total + ' result' + (total === 1 ? '' : 's') : '';
    $('emptyMsg').style.display = q && !total ? 'block' : 'none';
  }

  /* ── Tool frames ─────────────────────────────────────────────────────── */
  var frame = null;  // the open tool's iframe; replaced when switching tools

  function frameSrc(tool) {
    return tool.path + (tool.path.indexOf('?') === -1 ? '?' : '&') + 'theme=' + getTheme();
  }

  function showTool(tool) {
    $('tbTitle').textContent = tool.name;
    $('tbSub').textContent = tool.subtitle || '';
    $('tbNewTab').href = tool.path;
    var d = docsUrl(tool);
    $('tbHelp').hidden = !d;
    if (d) $('tbHelp').href = d;
    document.title = tool.name + ' · ' + (CFG.title || 'Tools Hub');

    if (!frame || frame.getAttribute('data-tool') !== tool.id) {
      closeFrame();
      var f = document.createElement('iframe');
      f.title = tool.name;
      f.setAttribute('data-tool', tool.id);
      f.className = 'active';
      f.src = frameSrc(tool);
      // Re-send the theme after load in case it changed while loading.
      f.addEventListener('load', function () {
        try { f.contentWindow.postMessage({ kbc: 'theme', theme: getTheme() }, '*'); } catch (e) {}
      });
      $('frames').appendChild(f);
      frame = f;
    }
    showView('toolView');
  }

  // Remove the open tool completely, discarding anything entered in it.
  function closeFrame() {
    if (!frame) return;
    frame.src = 'about:blank';
    frame.parentNode.removeChild(frame);
    frame = null;
  }

  function reloadCurrent() {
    var tool = findTool(currentRoute());
    if (!tool || !frame) return;
    if (!confirm('Reload ' + tool.name + '? Anything you entered in it will be cleared.')) return;
    frame.src = frameSrc(tool);
  }

  // Top-bar status pill: "8 tools"
  function updateStatus() {
    $('statusText').textContent = TOOLS.length + ' tools';
  }

  /* ── Routing ─────────────────────────────────────────────────────────── */
  function currentRoute() { return decodeURIComponent((location.hash || '').replace(/^#\/?/, '')); }

  function showView(id) {
    var views = document.querySelectorAll('.view');
    for (var i = 0; i < views.length; i++) views[i].classList.toggle('active', views[i].id === id);
  }

  function route() {
    var r = currentRoute();
    var tool = findTool(r);
    if (tool && !isExternal(tool.path)) {
      showTool(tool);
      markActive(tool.id);
      return;
    }
    closeFrame();   // leaving a tool discards it
    showView('homeView');
    document.title = CFG.title || 'Tools Hub';
    // #/links-<n> jumps to that link group; #/links (old bookmarks) to the first one.
    var target = /^links/.test(r) ? (document.getElementById(r === 'links' ? 'links-0' : r)) : null;
    markActive(target ? target.id : '');
    document.body.classList.remove('nav-open');
    if (target) { target.classList.remove('collapsed'); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else $('homeView').scrollTop = 0;
  }

  /* ── Init ────────────────────────────────────────────────────────────── */
  function init() {
    var title = CFG.title || 'Tools Hub';
    document.title = title;
    $('homeTitle').textContent = title;
    $('brandTitle').textContent = title;
    $('footOwner').textContent = CFG.owner || '';

    // Static icons
    $('searchIcon').innerHTML = icon('search');
    $('tbHelp').innerHTML = icon('help') + '<span class="btn-text">Help</span>';
    $('tbNewTab').innerHTML = icon('external') + '<span class="btn-text">New tab</span>';
    $('tbReload').innerHTML = icon('reload') + '<span class="btn-text">Reload</span>';
    $('collapseBtn').innerHTML = icon('collapse');
    $('menuBtn').innerHTML = icon('menu');
    $('menuBtn').addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
    if (CFG.repoUrl) {
      $('repoBtn').href = CFG.repoUrl;
      $('repoBtn').innerHTML = icon('code') + 'Source';
      $('repoBtn').hidden = false;
    }

    buildNav();
    buildHome();

    setTheme('dark');   // always starts dark; the choice is not saved
    $('themeBtn').addEventListener('click', function () { setTheme(getTheme() === 'dark' ? 'light' : 'dark'); });

    $('collapseBtn').addEventListener('click', function () { document.body.classList.toggle('nav-collapsed'); });

    $('tbReload').addEventListener('click', reloadCurrent);
    $('search').addEventListener('input', function () {
      // Searching from inside a tool jumps back to the home page to show results.
      if (!$('homeView').classList.contains('active')) location.hash = '#/';
      filter(this.value);
    });

    // "/" focuses search; Esc clears it.
    document.addEventListener('keydown', function (e) {
      var inField = /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '');
      if (e.key === '/' && !inField) { e.preventDefault(); $('search').focus(); }
      if (e.key === 'Escape' && e.target === $('search')) { $('search').value = ''; filter(''); }
    });

    updateStatus();
    window.addEventListener('hashchange', route);
    route();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
