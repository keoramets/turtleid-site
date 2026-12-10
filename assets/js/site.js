// =============================================================
// site.js - small helpers shared by every page.
// 1. Phone menu button   2. Light/dark switch
// 3. Copy buttons on code blocks   4. Docs: highlight the section you are reading
// The site works without this file; it only adds conveniences.
// =============================================================

(function () {
  // ---------- 1. Phone menu ----------
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('siteNav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // ---------- 2. Light / dark switch ----------
  // With no choice saved, the site follows the computer's setting.
  var root = document.documentElement;
  function savedTheme() {
    try { return localStorage.getItem('turtleid-theme'); } catch (e) { return null; }
  }
  function saveTheme(value) {
    try { localStorage.setItem('turtleid-theme', value); } catch (e) { /* storage blocked: ignore */ }
  }
  var start = savedTheme();
  if (start === 'light' || start === 'dark') { root.setAttribute('data-theme', start); }

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      if (!current) {
        current = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      saveTheme(next);
    });
  }

  // ---------- 3. Copy buttons ----------
  var blocks = document.querySelectorAll('.code');
  blocks.forEach(function (block) {
    var pre = block.querySelector('pre');
    if (!pre) { return; }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      var text = pre.innerText;
      function done(label) {
        btn.textContent = label;
        setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
      }
      function selectText() {
        var range = document.createRange();
        range.selectNodeContents(pre);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        done('Selected');
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done('Copied'); }, selectText);
      } else {
        selectText();
      }
    });
    block.appendChild(btn);
  });

  // ---------- 4. Docs: highlight the current section ----------
  var links = document.querySelectorAll('.docs-nav a[href^="#"], .docs-toc a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var sections = document.querySelectorAll('.article > section[id]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var id = entry.target.id;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(function (s) { observer.observe(s); });
  }
})();

// =============================================================
// 5. Photo slots: if a photo file is not there yet, show the
//    labelled placeholder instead of a broken image.
// =============================================================
(function () {
  var holders = document.querySelectorAll('figure.photo, .photo-hero');
  holders.forEach(function (holder) {
    var img = holder.querySelector('img');
    if (!img) { holder.classList.add('missing'); return; }
    function missing() { holder.classList.add('missing'); }
    if (img.complete && img.naturalWidth === 0) { missing(); }
    img.addEventListener('error', missing);
    img.addEventListener('load', function () { holder.classList.remove('missing'); });
  });
})();

// =============================================================
// 6. Zoom figures
//    Each .zf-mark is a highlighted area (left/top/width/height in %).
//    The matching .zf-lens circle shows that area magnified, and
//    dotted lines join the two. Hovering a note highlights its area.
// =============================================================
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var figures = document.querySelectorAll('.zoomfig');

  function fillLens(fig) {
    var media = fig.querySelector('.zf-media');
    var source = media.querySelector('img, svg');
    var marks = media.querySelectorAll('.zf-mark');
    var lenses = fig.querySelectorAll('.zf-lens');
    var mw = media.clientWidth, mh = media.clientHeight;
    if (!mw || !mh) { return; }
    lenses.forEach(function (lens, i) {
      var mark = marks[i];
      if (!mark) { return; }
      var L = lens.clientWidth;
      var x = parseFloat(mark.style.left) / 100 * mw;
      var y = parseFloat(mark.style.top) / 100 * mh;
      var w = parseFloat(mark.style.width) / 100 * mw;
      var h = parseFloat(mark.style.height) / 100 * mh;
      var span = Math.min(Math.max(w, h) * 1.1, Math.max(Math.min(mw * 0.38, L * 0.75), h * 1.6));
      var scale = L / span;
      var copy = lens.querySelector('.zf-copy');
      if (!copy) {
        copy = source.cloneNode(true);
        copy.classList.add('zf-copy');
        copy.removeAttribute('id');
        copy.setAttribute('aria-hidden', 'true');
        copy.removeAttribute('role');
        lens.insertBefore(copy, lens.firstChild);
      }
      copy.style.width = (mw * scale) + 'px';
      copy.style.height = (mh * scale) + 'px';
      // Focus point: the middle of the area, or for wide areas a point
      // along it (data-fx: 0 = left part, 0.5 = middle).
      var fx = parseFloat(mark.getAttribute('data-fx') || '0');
      var focusX = span >= w ? x + w / 2 : x + span / 2 + (w - span) * fx;
      copy.style.left = (L / 2 - focusX * scale) + 'px';
      copy.style.top = (L / 2 - (y + h / 2) * scale) + 'px';
    });
  }

  function drawLines(fig) {
    var svg = fig.querySelector('.zf-lines');
    if (!svg) { return; }
    while (svg.firstChild) { svg.removeChild(svg.firstChild); }
    if (getComputedStyle(svg).display === 'none') { return; }
    var box = fig.getBoundingClientRect();
    var marks = fig.querySelectorAll('.zf-mark');
    var lenses = fig.querySelectorAll('.zf-lens');
    lenses.forEach(function (lens, i) {
      var mark = marks[i];
      if (!mark) { return; }
      var m = mark.getBoundingClientRect();
      var l = lens.getBoundingClientRect();
      var r = l.width / 2;
      var cx = l.left + r - box.left, cy = l.top + r - box.top;
      var pts;
      if (l.top > m.bottom) {
        // circle sits below the area: lines from its bottom corners to the circle's sides
        pts = [[m.left - box.left, m.bottom - box.top, cx - r, cy], [m.right - box.left, m.bottom - box.top, cx + r, cy]];
      } else {
        var right = l.left > m.right;
        var ex = right ? m.right - box.left : m.left - box.left;
        pts = [[ex, m.top - box.top, cx, cy - r], [ex, m.bottom - box.top, cx, cy + r]];
      }
      pts.forEach(function (p) {
        var line = document.createElementNS(NS, 'line');
        line.setAttribute('x1', p[0]); line.setAttribute('y1', p[1]);
        line.setAttribute('x2', p[2]); line.setAttribute('y2', p[3]);
        svg.appendChild(line);
      });
    });
  }

  function update() {
    figures.forEach(function (fig) { fillLens(fig); drawLines(fig); });
  }

  figures.forEach(function (fig) {
    var marks = fig.querySelectorAll('.zf-mark');
    fig.querySelectorAll('.zf-note').forEach(function (note, i) {
      function on() { note.classList.add('active'); if (marks[i]) { marks[i].classList.add('active'); } }
      function off() { note.classList.remove('active'); if (marks[i]) { marks[i].classList.remove('active'); } }
      note.addEventListener('mouseenter', on);
      note.addEventListener('mouseleave', off);
      note.addEventListener('focusin', on);
      note.addEventListener('focusout', off);
    });
    var img = fig.querySelector('.zf-media img');
    if (img && !img.complete) { img.addEventListener('load', update); }
  });

  update();
  window.addEventListener('load', update);
  window.addEventListener('resize', function () {
    clearTimeout(window.__zfTimer);
    window.__zfTimer = setTimeout(update, 80);
  });
})();
