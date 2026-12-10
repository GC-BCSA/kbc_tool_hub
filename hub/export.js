/* ==========================================================================
   KBC TOOLS: SHARED PNG EXPORT
   --------------------------------------------------------------------------
   Used by every tool with an "Export PNG" button. Load it after tool.js:
       <script src="../../hub/export.js"></script>
   and call it from the tool's exportPNG():

       KBCExport.open({
         svg: document.getElementById('chart-svg'),  // the drawing to export
         name: 'sankey',                              // start of the file name
         crop: true,          // true: trim empty space around the chart
                              // false: keep the whole view (maps)
         background: '#1c2733',                       // solid background color
         prepare: function (clone, transparent) {}    // optional: adjust the copy
       });

   It opens a dialog where the user picks:
     - an aspect ratio: 1:1, 2:3, 3:2, 4:5, 5:4 or 16:9
     - a solid or transparent background
     - where the chart sits in the image (drag it; "Center" resets)
   and downloads a PNG whose short side is 2000 px. The chart is exported as
   it looks on screen (including zoom and pan). Nothing is stored.
   ========================================================================== */
(function () {
  var SHORT_SIDE = 2000;  // output: pixels on the image's short side
  var FIT = 0.9;          // the chart fills 90% of the image, leaving room to move it
  var SUPERSAMPLE = 4;    // the chart is rasterised at 4x for a sharp result
  var RATIOS = ['1:1', '2:3', '3:2', '4:5', '5:4', '16:9'];

  var st = null;          // state of the open dialog
  var dlg = null;         // dialog element (built on first use)

  function el(id) { return document.getElementById(id); }

  function build() {
    dlg = document.createElement('div');
    dlg.className = 'xp-backdrop';
    dlg.setAttribute('role', 'dialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-label', 'Export PNG');
    dlg.innerHTML =
      '<div class="xp-panel">' +
        '<div class="xp-head"><h3>Export PNG</h3><span class="val-badge" id="xpSize"></span></div>' +
        '<div class="xp-row"><span class="label">Aspect ratio</span><div class="view-tabs" id="xpRatios">' +
          RATIOS.map(function (r, i) { return '<button class="view-tab' + (i ? '' : ' active') + '" type="button" data-r="' + r + '">' + r + '</button>'; }).join('') +
        '</div></div>' +
        '<div class="xp-row"><span class="label">Background</span><div class="view-tabs" id="xpBg">' +
          '<button class="view-tab active" type="button" data-bg="solid">Solid</button>' +
          '<button class="view-tab" type="button" data-bg="none">Transparent</button>' +
        '</div></div>' +
        '<div class="xp-stage"><canvas id="xpCanvas"></canvas></div>' +
        '<div class="xp-hint">Drag the chart to move it within the image.</div>' +
        '<div class="xp-foot">' +
          '<button class="hbtn ghost" type="button" id="xpCenter">Center</button>' +
          '<button class="hbtn ghost" type="button" id="xpCancel">Cancel</button>' +
          '<button class="hbtn green" type="button" id="xpSave">Download PNG</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(dlg);

    el('xpRatios').addEventListener('click', function (e) {
      var b = e.target.closest('[data-r]'); if (!b || !st) return;
      tabs('#xpRatios', b);
      var p = b.getAttribute('data-r').split(':');
      st.rw = +p[0]; st.rh = +p[1]; st.dx = 0; st.dy = 0;
      draw();
    });
    el('xpBg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-bg]'); if (!b || !st) return;
      tabs('#xpBg', b);
      st.transparent = b.getAttribute('data-bg') === 'none';
      rasterise(draw);   // the drawing itself may change (e.g. map water)
    });
    el('xpCenter').addEventListener('click', function () { if (st) { st.dx = 0; st.dy = 0; draw(); } });
    el('xpCancel').addEventListener('click', close);
    el('xpSave').addEventListener('click', save);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && st) close(); });

    // Drag the chart around inside the image.
    var cv = el('xpCanvas'), drag = null;
    cv.addEventListener('pointerdown', function (e) {
      if (!st) return;
      drag = { x: e.clientX, y: e.clientY, dx: st.dx, dy: st.dy };
      cv.setPointerCapture(e.pointerId); cv.classList.add('dragging');
    });
    cv.addEventListener('pointermove', function (e) {
      if (!drag || !st) return;
      var r = cv.getBoundingClientRect();
      st.dx = drag.dx + (e.clientX - drag.x) / r.width;
      st.dy = drag.dy + (e.clientY - drag.y) / r.height;
      draw();
    });
    function end() { drag = null; cv.classList.remove('dragging'); }
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
  }

  function tabs(sel, active) {
    var all = dlg.querySelectorAll(sel + ' .view-tab');
    for (var i = 0; i < all.length; i++) all[i].classList.toggle('active', all[i] === active);
  }

  // Work out which part of the drawing to export, in SVG units.
  function region(svg, crop) {
    var vb = svg.viewBox && svg.viewBox.baseVal;
    var sr = svg.getBoundingClientRect();
    var vw = vb && vb.width ? vb.width : sr.width, vh = vb && vb.height ? vb.height : sr.height;
    var vx = vb && vb.width ? vb.x : 0, vy = vb && vb.width ? vb.y : 0;
    if (!crop) return { x: vx, y: vy, w: vw, h: vh };
    var sx = vw / sr.width, sy = vh / sr.height, m = 12;
    // Bounding box of everything drawn, limited to what is visible on screen.
    var l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    var kids = svg.children;
    for (var i = 0; i < kids.length; i++) {
      if (/^(defs|style|title)$/i.test(kids[i].tagName)) continue;
      var k = kids[i].getBoundingClientRect();
      if (!k.width && !k.height) continue;
      l = Math.min(l, k.left); t = Math.min(t, k.top); r = Math.max(r, k.right); b = Math.max(b, k.bottom);
    }
    if (l === Infinity) return { x: vx, y: vy, w: vw, h: vh };
    l = Math.max(l, sr.left); t = Math.max(t, sr.top); r = Math.min(r, sr.right); b = Math.min(b, sr.bottom);
    return {
      x: vx + (l - sr.left) * sx - m, y: vy + (t - sr.top) * sy - m,
      w: (r - l) * sx + 2 * m, h: (b - t) * sy + 2 * m
    };
  }

  // Copy the SVG into an image (st.img), applying the current background choice.
  function rasterise(done) {
    var src = st.svg, reg = st.reg;
    var clone = src.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    // Text styled with CSS variables or stylesheet rules loses its look inside an
    // image, so copy the computed font and color onto each text element.
    var a = src.querySelectorAll('text'), b = clone.querySelectorAll('text');
    for (var i = 0; i < a.length && i < b.length; i++) {
      var cs = getComputedStyle(a[i]);
      b[i].setAttribute('font-family', cs.fontFamily);
      b[i].setAttribute('font-size', cs.fontSize);
      b[i].setAttribute('font-weight', cs.fontWeight);
      b[i].setAttribute('font-style', cs.fontStyle);
      if (cs.textDecorationLine && cs.textDecorationLine !== 'none') b[i].setAttribute('text-decoration', cs.textDecorationLine);
      if (!b[i].getAttribute('fill')) b[i].setAttribute('fill', cs.fill);
    }
    if (st.prepare) st.prepare(clone, st.transparent);
    clone.setAttribute('width', reg.w * SUPERSAMPLE);
    clone.setAttribute('height', reg.h * SUPERSAMPLE);
    clone.setAttribute('viewBox', reg.x + ' ' + reg.y + ' ' + reg.w + ' ' + reg.h);
    var url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml;charset=utf-8' }));
    var img = new Image();
    img.onload = function () { URL.revokeObjectURL(url); if (st) { st.img = img; done(); } };
    img.onerror = function () { URL.revokeObjectURL(url); alert('Sorry, the image could not be created.'); };
    img.src = url;
  }

  function outSize() {
    var r = st.rw / st.rh;
    return r >= 1 ? { w: Math.round(SHORT_SIDE * r), h: SHORT_SIDE } : { w: SHORT_SIDE, h: Math.round(SHORT_SIDE / r) };
  }

  function paint(canvas, w, h) {
    canvas.width = w; canvas.height = h;
    var ctx = canvas.getContext('2d');
    if (!st.transparent && st.background) { ctx.fillStyle = st.background; ctx.fillRect(0, 0, w, h); }
    if (!st.img) return;
    var s = FIT * Math.min(w / st.reg.w, h / st.reg.h);
    var cw = st.reg.w * s, ch = st.reg.h * s;
    ctx.drawImage(st.img, (w - cw) / 2 + st.dx * w, (h - ch) / 2 + st.dy * h, cw, ch);
  }

  function draw() {
    if (!st) return;
    var out = outSize();
    var stage = dlg.querySelector('.xp-stage');
    var sc = Math.min((stage.clientWidth - 24) / out.w, (stage.clientHeight - 24) / out.h);
    var cv = el('xpCanvas');
    cv.classList.toggle('transparent', st.transparent || !st.background);
    paint(cv, Math.max(1, Math.round(out.w * sc)), Math.max(1, Math.round(out.h * sc)));
    el('xpSize').textContent = out.w + ' × ' + out.h + ' px';
  }

  function save() {
    if (!st || !st.img) return;
    var out = outSize();
    var canvas = document.createElement('canvas');
    paint(canvas, out.w, out.h);
    var name = (st.name || 'chart') + '_' + st.rw + 'x' + st.rh + (st.transparent ? '_transparent' : '') + '_' + Date.now() + '.png';
    canvas.toBlob(function (blob) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      close();
    }, 'image/png');
  }

  function close() {
    if (dlg) dlg.classList.remove('open');
    st = null;   // drop the image: nothing is kept
  }

  window.KBCExport = {
    open: function (opts) {
      if (!opts || !opts.svg) return;
      if (!dlg) build();
      st = {
        svg: opts.svg, name: opts.name, prepare: opts.prepare,
        background: opts.background === undefined ? '#1c2733' : opts.background,
        reg: region(opts.svg, opts.crop !== false),
        rw: 1, rh: 1, dx: 0, dy: 0, transparent: false, img: null
      };
      tabs('#xpRatios', dlg.querySelector('#xpRatios [data-r="1:1"]'));
      tabs('#xpBg', dlg.querySelector('#xpBg [data-bg="solid"]'));
      dlg.classList.add('open');
      rasterise(draw);
    }
  };
})();
