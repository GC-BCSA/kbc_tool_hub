/* ==========================================================================
   KBC TOOLS: CLICK-TO-STYLE TEXT
   --------------------------------------------------------------------------
   Lets the user click any piece of text in a chart and change its font,
   size, color, bold, italic and underline, one element at a time, or copy
   one element's style onto all the text in the chart ("Apply to all text").
   Changes show straight away and are included in "Export PNG".

   To use it in a tool, load it after tool.js:
       <script src="../../hub/textstyle.js"></script>
   and add the attribute  data-kbc-text-edit  to the chart's <svg>.

   Charts are redrawn often (options, resizing), so each text's style is
   remembered by its wording while the page is open and re-applied after
   every redraw. It is never saved: closing or reloading the page clears it.
   ========================================================================== */
(function () {
  // The fonts offered. Change this list to offer different ones.
  var FONTS = [
    { name: 'Arial',            css: "Arial, Helvetica, sans-serif" },
    { name: 'Times New Roman',  css: "'Times New Roman', Times, serif" },
    { name: 'Courier New',      css: "'Courier New', Courier, monospace" },
    { name: 'Calibri',          css: "Calibri, Carlito, sans-serif" },
    { name: 'Cambria',          css: "Cambria, Caladea, serif" },
    { name: 'Georgia',          css: "Georgia, serif" },
    { name: 'Verdana',          css: "Verdana, Geneva, sans-serif" },
    { name: 'Tahoma',           css: "Tahoma, Geneva, sans-serif" },
    { name: 'Trebuchet MS',     css: "'Trebuchet MS', sans-serif" },
    { name: 'Segoe UI',         css: "'Segoe UI', system-ui, sans-serif" },
    { name: 'Garamond',         css: "Garamond, 'EB Garamond', serif" },
    { name: 'Impact',           css: "Impact, 'Arial Black', sans-serif" }
  ];

  var styles = {};   // key -> { font, size, color, bold, italic, underline } (memory only)
  var allStyle = {}; // style set with "Apply to all text"; each element's own style goes on top

  function effective(key) {
    var e = {}, k, own = styles[key] || {};
    for (k in allStyle) e[k] = allStyle[k];
    for (k in own) e[k] = own[k];
    return e;
  }
  var pop = null, cur = null;   // popover element, text element being edited

  // A text's key is its wording plus which copy it is (if the same words appear twice).
  function keyOf(t) {
    var svg = t.ownerSVGElement, txt = t.textContent, n = 0;
    var all = svg.querySelectorAll('text');
    for (var i = 0; i < all.length && all[i] !== t; i++) if (all[i].textContent === txt) n++;
    return txt + '\u0000' + n;
  }

  function apply(t, s) {
    var st = t.style;
    st.fontFamily = s && s.font ? s.font : '';
    st.fontSize = s && s.size ? s.size + 'px' : '';
    st.fill = s && s.color ? s.color : '';
    st.fontWeight = s && s.bold != null ? (s.bold ? '700' : '400') : '';
    st.fontStyle = s && s.italic != null ? (s.italic ? 'italic' : 'normal') : '';
    st.textDecoration = s && s.underline ? 'underline' : '';
  }

  function reapply(svg) {
    var all = svg.querySelectorAll('text');
    for (var i = 0; i < all.length; i++) {
      var key = keyOf(all[i]);
      if (styles[key] || Object.keys(allStyle).length) apply(all[i], effective(key));
    }
  }

  function hex(c) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || '');
    if (!m) return /^#[0-9a-f]{6}$/i.test(c) ? c : '#ffffff';
    return '#' + [m[1], m[2], m[3]].map(function (v) { return ('0' + (+v).toString(16)).slice(-2); }).join('');
  }

  function build() {
    pop = document.createElement('div');
    pop.className = 'ts-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Text style');
    pop.innerHTML =
      '<div class="ts-head"><span class="ts-title">Text style</span><button type="button" class="ts-x" aria-label="Close">×</button></div>' +
      '<div class="ts-sample" id="tsSample"></div>' +
      '<label class="label" for="tsFont">Font</label>' +
      '<select id="tsFont"><option value="">Chart default</option>' +
        FONTS.map(function (f, i) { return '<option value="' + i + '" style="font-family:' + f.css.replace(/"/g, '&quot;') + '">' + f.name + '</option>'; }).join('') +
      '</select>' +
      '<div class="ts-row">' +
        '<div><label class="label" for="tsSize">Size</label><input type="number" id="tsSize" min="6" max="96" step="1"></div>' +
        '<div><label class="label" for="tsColor">Color</label><input type="color" id="tsColor"></div>' +
      '</div>' +
      '<div class="ts-toggles">' +
        '<button type="button" class="ts-t" data-k="bold" title="Bold"><b>B</b></button>' +
        '<button type="button" class="ts-t" data-k="italic" title="Italic"><i>I</i></button>' +
        '<button type="button" class="ts-t" data-k="underline" title="Underline"><u>U</u></button>' +
        '<button type="button" class="sbtn ts-reset" id="tsReset" title="Undo changes to this text">Reset</button>' +
      '</div>' +
      '<div class="ts-all">' +
        '<button type="button" class="sbtn primary" id="tsAll" title="Give every piece of text in this chart the style shown above">Apply to all text</button>' +
        '<button type="button" class="sbtn" id="tsResetAll" title="Undo all text changes in this chart">Reset all</button>' +
      '</div>';
    document.body.appendChild(pop);

    pop.querySelector('.ts-x').addEventListener('click', close);
    pop.querySelector('#tsFont').addEventListener('change', function () { set('font', this.value === '' ? null : FONTS[+this.value].css); });
    pop.querySelector('#tsSize').addEventListener('input', function () { set('size', this.value ? Math.max(6, Math.min(96, +this.value)) : null); });
    pop.querySelector('#tsColor').addEventListener('input', function () { set('color', this.value); });
    pop.querySelectorAll('.ts-t').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!cur) return;
        var k = b.getAttribute('data-k'), s = effective(keyOf(cur));
        var on = k === 'bold' ? (s.bold != null ? s.bold : +getComputedStyle(cur).fontWeight >= 600)
               : k === 'italic' ? (s.italic != null ? s.italic : getComputedStyle(cur).fontStyle === 'italic')
               : !!s.underline;
        set(k, !on);
      });
    });
    pop.querySelector('#tsReset').addEventListener('click', function () {
      if (!cur) return;
      delete styles[keyOf(cur)]; apply(cur, effective(keyOf(cur))); sync();
    });
    // Copy the selected text's look onto every text in the chart.
    pop.querySelector('#tsAll').addEventListener('click', function () {
      if (!cur) return;
      var cs = getComputedStyle(cur), e = effective(keyOf(cur));
      allStyle = {
        font: e.font || cs.fontFamily,
        size: e.size || Math.round(parseFloat(cs.fontSize)),
        color: e.color || hex(cs.fill),
        bold: e.bold != null ? e.bold : +cs.fontWeight >= 600,
        italic: e.italic != null ? e.italic : cs.fontStyle === 'italic',
        underline: !!e.underline
      };
      styles = {};
      reapply(cur.ownerSVGElement); sync();
    });
    pop.querySelector('#tsResetAll').addEventListener('click', function () {
      if (!cur) return;
      allStyle = {}; styles = {};
      var all = cur.ownerSVGElement.querySelectorAll('text');
      for (var i = 0; i < all.length; i++) apply(all[i], null);
      sync();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cur) close(); });
    document.addEventListener('pointerdown', function (e) {
      if (cur && !pop.contains(e.target) && !(e.target.closest && e.target.closest('svg[data-kbc-text-edit] text'))) close();
    }, true);
  }

  function set(k, v) {
    if (!cur) return;
    var key = keyOf(cur), s = styles[key] || (styles[key] = {});
    if (v === null) delete s[k]; else s[k] = v;
    apply(cur, effective(key)); sync();
  }

  // Show the selected text's current look in the popover controls.
  function sync() {
    var cs = getComputedStyle(cur), s = effective(keyOf(cur));
    var fi = -1;
    for (var i = 0; i < FONTS.length; i++) if (s.font === FONTS[i].css) fi = i;
    pop.querySelector('#tsFont').value = fi < 0 ? '' : String(fi);
    pop.querySelector('#tsSize').value = Math.round(parseFloat(cs.fontSize)) || '';
    pop.querySelector('#tsColor').value = hex(s.color || cs.fill);
    pop.querySelector('[data-k="bold"]').classList.toggle('on', +cs.fontWeight >= 600);
    pop.querySelector('[data-k="italic"]').classList.toggle('on', cs.fontStyle === 'italic');
    pop.querySelector('[data-k="underline"]').classList.toggle('on', !!s.underline);
    var sample = pop.querySelector('#tsSample');
    sample.textContent = cur.textContent;
    sample.style.fontFamily = cs.fontFamily; sample.style.fontWeight = cs.fontWeight;
    sample.style.fontStyle = cs.fontStyle; sample.style.textDecoration = s.underline ? 'underline' : 'none';
    sample.style.color = s.color || cs.fill;
  }

  function open(t, x, y) {
    if (!pop) build();
    if (cur) cur.classList.remove('ts-selected');
    cur = t; t.classList.add('ts-selected');
    pop.classList.add('open');
    sync();
    var w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = Math.max(8, Math.min(x + 12, window.innerWidth - w - 8)) + 'px';
    pop.style.top = Math.max(8, Math.min(y + 12, window.innerHeight - h - 8)) + 'px';
  }

  function close() {
    if (cur) cur.classList.remove('ts-selected');
    cur = null;
    if (pop) pop.classList.remove('open');
  }

  function attach(svg) {
    if (svg.__kbcText) return; svg.__kbcText = true;
    var down = null;
    // A click (not a drag/pan) on a text element opens the popover.
    svg.addEventListener('pointerdown', function (e) { down = { x: e.clientX, y: e.clientY }; }, true);
    svg.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('text');
      if (!t || !down || Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y) > 4) return;
      e.stopPropagation();
      open(t, e.clientX, e.clientY);
    }, true);
    // Re-apply styles whenever the chart is redrawn.
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () {
        pending = false;
        if (cur && !svg.contains(cur)) close();
        reapply(svg);
      });
    }).observe(svg, { childList: true, subtree: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var svgs = document.querySelectorAll('svg[data-kbc-text-edit]');
    for (var i = 0; i < svgs.length; i++) attach(svgs[i]);
  });
})();
