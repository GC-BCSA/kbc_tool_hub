/* ==========================================================================
   KBC TOOLS: SHARED TOOL SCRIPT
   --------------------------------------------------------------------------
   Every tool loads this in its <head>, right after the shared stylesheets:
       <link rel="stylesheet" href="../../hub/theme.css">
       <link rel="stylesheet" href="../../hub/tool.css">
       <script src="../../hub/tool.js"></script>

   It handles light/dark mode for the tool:
     - Opened on its own: starts dark. Any element with the attribute
       data-kbc-theme-toggle  becomes a light/dark button.
     - Nothing is ever stored: no localStorage, cookies or caches. The theme
       choice and anything typed into a tool are gone when the page closes or
       reloads, and the browser is told not to restore or autofill fields.
     - Shown inside the hub: follows the hub's theme (sent as ?theme=... and
       by postMessage), adds class "kbc-embedded" to <html>, and hides any
       element marked  data-kbc-hide-embedded  (the tool's own logo and
       theme button, which the hub already shows).
   A window event "kbc-theme" (event.detail = 'light' | 'dark') fires on
   every change, in case a tool needs to redraw.

   Sample data: a <textarea data-kbc-prefill> that is empty when the page
   opens is filled with its own placeholder text (the example data), so the
   tool shows a working example straight away.
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var embedded;
  try { embedded = window.self !== window.top; } catch (e) { embedded = true; }

  var ICON_MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var ICON_SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

  function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  function paintButtons() {
    var btns = document.querySelectorAll('[data-kbc-theme-toggle]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].innerHTML = current() === 'dark' ? ICON_MOON : ICON_SUN;
      btns[i].title = 'Switch to ' + (current() === 'dark' ? 'light' : 'dark') + ' mode';
    }
  }

  function apply(theme) {
    if (theme !== 'dark' && theme !== 'light') return;
    root.setAttribute('data-theme', theme);
    paintButtons();
    try { window.dispatchEvent(new CustomEvent('kbc-theme', { detail: theme })); } catch (e) {}
  }

  // Global so a tool's own buttons can call it: onclick="kbcToggleTheme()"
  window.kbcToggleTheme = function () { apply(current() === 'dark' ? 'light' : 'dark'); };

  if (embedded) {
    root.classList.add('kbc-embedded');
    var m = /[?&]theme=(dark|light)/.exec(window.location.search);
    apply(m ? m[1] : 'dark');
    window.addEventListener('message', function (e) {
      if (e.source !== window.parent) return;
      var d = e.data;
      if (d && d.kbc === 'theme') apply(d.theme);
    });
  } else {
    apply('dark');
  }

  // Back/forward navigation can bring back a page from the browser's memory
  // with its old contents; reload it instead so it always starts clean.
  window.addEventListener('pageshow', function (e) { if (e.persisted) window.location.reload(); });

  document.addEventListener('DOMContentLoaded', function () {
    // No browser autofill or restoring of earlier entries.
    var fields = document.querySelectorAll('input, textarea, select, form');
    for (var k = 0; k < fields.length; k++) fields[k].setAttribute('autocomplete', 'off');
    // Always start from the example data, never from anything restored.
    var pre = document.querySelectorAll('textarea[data-kbc-prefill]');
    for (var j = 0; j < pre.length; j++) pre[j].value = pre[j].placeholder;
    paintButtons();
    var btns = document.querySelectorAll('[data-kbc-theme-toggle]');
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener('click', window.kbcToggleTheme);
  });
})();
