// =============================================================
// app.js  -  draws the guide from window.GUIDE_STEPS (steps.js).
// Plain old JavaScript (var, function, for loops) so it runs
// straight from your disk with no build step and no server.
// =============================================================
(function () {
  var steps = window.GUIDE_STEPS || [];
  var STORE_KEY = 'turtleid-guide';

  // The boxes in the "What we are building" diagram, left to right.
  var DIAGRAM = [
    { name: 'Screens', role: 'what you see and tap on the tablet' },
    { name: 'React Navigation', role: 'moves between the five screens' },
    { name: 'Helpers', role: 'camera, GPS, matching and CSV export' },
    { name: 'database.js', role: 'every SQL query in one file' },
    { name: 'SQLite', role: 'turtleid.db, stored on the tablet' }
  ];

  var KIND_LABELS = { file: 'Create a file', command: 'Run commands', read: 'Read and understand' };

  // ---------- saved progress (wrapped in try/catch: storage can be blocked) ----------
  var state = { current: 0, done: {}, theme: '' };
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (saved) {
      state.current = saved.current || 0;
      state.done = saved.done || {};
      state.theme = saved.theme || '';
    }
  } catch (e) { /* no storage: start fresh */ }
  if (state.current >= steps.length) { state.current = 0; }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  // ---------- small helpers ----------
  function el(id) { return document.getElementById(id); }

  function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function applyTheme() {
    if (state.theme) {
      document.documentElement.setAttribute('data-theme', state.theme);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function isDarkNow() {
    if (state.theme) { return state.theme === 'dark'; }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  // ---------- sidebar ----------
  function renderSidebar() {
    var html = '';
    var lastStage = null;
    for (var i = 0; i < steps.length; i++) {
      var s = steps[i];
      if (s.stage !== lastStage) {
        html += '<div class="stage">' + escapeHtml(s.stage) + '</div>';
        lastStage = s.stage;
      }
      var classes = 'side-item';
      if (i === state.current) { classes += ' active'; }
      if (state.done[i]) { classes += ' done'; }
      var mark = state.done[i] ? '&#10003;' : String(i + 1);
      html += '<button type="button" class="' + classes + '" data-index="' + i + '">' +
        '<span class="num">' + mark + '</span><span class="side-title">' + escapeHtml(s.title) + '</span></button>';
    }
    var sidebar = el('sidebar');
    sidebar.innerHTML = html;

    var active = sidebar.querySelector('.side-item.active');
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ block: 'nearest' });
    }
  }

  // ---------- one code box ----------
  function codeBox(title, code, lang) {
    var lines = code.replace(/\n$/, '').split('\n').length;
    var long = lines > 40;
    var langClass = lang ? 'language-' + lang : 'nohighlight';
    var html = '<div class="code-box' + (long ? ' collapsed' : '') + '">' +
      '<div class="code-head"><span class="dots"><i></i><i></i><i></i></span>' +
      '<span class="code-title">' + escapeHtml(title) + '</span>' +
      '<button type="button" class="copy-btn">Copy</button></div>' +
      '<pre><code class="' + langClass + '">' + escapeHtml(code) + '</code></pre>';
    if (long) {
      html += '<button type="button" class="expand-btn">Show all ' + lines + ' lines &darr;</button>';
    }
    return html + '</div>';
  }

  function card(title, dotClass, body) {
    return '<section class="card"><h2><span class="dot ' + dotClass + '"></span>' + title + '</h2>' + body + '</section>';
  }

  function diagramHtml() {
    var html = '<div class="diagram">';
    for (var i = 0; i < DIAGRAM.length; i++) {
      if (i > 0) { html += '<div class="arrow" aria-hidden="true">&rarr;</div>'; }
      html += '<div class="box box-' + i + '"><b>' + escapeHtml(DIAGRAM[i].name) + '</b><small>' + escapeHtml(DIAGRAM[i].role) + '</small></div>';
    }
    return html + '</div>';
  }

  // ---------- the current step ----------
  function renderStep() {
    var s = steps[state.current];
    if (!s) { el('step').innerHTML = '<p>No steps found. Check that steps.js is next to index.html.</p>'; return; }

    var html = '<div class="chips">' +
      '<span class="chip">Step ' + (state.current + 1) + ' of ' + steps.length + '</span>' +
      '<span class="chip chip-stage">' + escapeHtml(s.stage) + '</span>' +
      '<span class="chip chip-' + s.kind + '">' + KIND_LABELS[s.kind] + '</span></div>';
    html += '<h1>' + escapeHtml(s.title) + '</h1>';
    html += '<p class="intro">' + s.intro + '</p>';

    if (s.diagram) { html += diagramHtml(); }
    if (s.commands) { html += codeBox('Terminal', s.commands, 'bash'); }
    if (s.code) { html += codeBox(s.file, s.code, s.lang); }

    html += card('What it does', 'dot-what', '<div>' + s.what + '</div>');
    html += card('Why we write it', 'dot-why', '<div>' + s.why + '</div>');

    if (s.walkthrough && s.walkthrough.length) {
      var items = '';
      for (var i = 0; i < s.walkthrough.length; i++) { items += '<li>' + s.walkthrough[i] + '</li>'; }
      html += card('Key ideas in this code', 'dot-key', '<ul class="key-list">' + items + '</ul>');
    }

    if (s.links && s.links.length) {
      var links = '';
      for (var j = 0; j < s.links.length; j++) {
        links += '<a class="link-card" target="_blank" rel="noopener" href="' + escapeHtml(s.links[j].url) + '">' +
          '<span>' + escapeHtml(s.links[j].title) + '</span><span class="ext">&#8599;</span></a>';
      }
      html += card('Learn more', 'dot-link', '<div class="links">' + links + '</div>');
    }

    var stepEl = el('step');
    stepEl.innerHTML = html;

    // Colour the code if highlight.js loaded (it is optional).
    if (window.hljs) {
      var blocks = stepEl.querySelectorAll('pre code:not(.nohighlight)');
      for (var b = 0; b < blocks.length; b++) {
        try { window.hljs.highlightElement(blocks[b]); } catch (e) { /* leave plain */ }
      }
    }

    el('prevBtn').disabled = state.current === 0;
    el('nextBtn').innerHTML = state.current === steps.length - 1 ? 'Finish &#10003;' : 'Next &rarr;';
    el('doneBox').checked = !!state.done[state.current];
  }

  function renderProgress() {
    var count = 0;
    for (var i = 0; i < steps.length; i++) { if (state.done[i]) { count++; } }
    el('progressText').textContent = count + ' / ' + steps.length;
    el('progressFill').style.width = (steps.length ? (count / steps.length) * 100 : 0) + '%';
  }

  function renderAll() {
    renderStep();
    renderSidebar();
    renderProgress();
  }

  function goTo(index) {
    if (index < 0 || index >= steps.length) { return; }
    state.current = index;
    save();
    renderAll();
    closeMenu();
    window.scrollTo(0, 0);
  }

  // ---------- mobile drawer ----------
  function closeMenu() { document.body.classList.remove('menu-open'); }

  // ---------- events ----------
  el('sidebar').addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('.side-item') : null;
    if (button) { goTo(parseInt(button.getAttribute('data-index'), 10)); }
  });

  el('prevBtn').addEventListener('click', function () { goTo(state.current - 1); });

  el('nextBtn').addEventListener('click', function () {
    state.done[state.current] = true; // "Next" marks this step as finished
    save();
    if (state.current < steps.length - 1) {
      goTo(state.current + 1);
    } else {
      renderAll();
    }
  });

  el('doneBox').addEventListener('change', function () {
    if (el('doneBox').checked) { state.done[state.current] = true; } else { delete state.done[state.current]; }
    save();
    renderSidebar();
    renderProgress();
  });

  el('themeBtn').addEventListener('click', function () {
    state.theme = isDarkNow() ? 'light' : 'dark';
    applyTheme();
    save();
  });

  el('menuBtn').addEventListener('click', function () { document.body.classList.toggle('menu-open'); });
  el('backdrop').addEventListener('click', closeMenu);

  // Copy and expand buttons inside code boxes (one listener for all of them).
  el('step').addEventListener('click', function (event) {
    var target = event.target;
    if (target.classList.contains('copy-btn')) {
      var code = target.parentNode.parentNode.querySelector('code').textContent;
      copyText(code, function () {
        target.textContent = 'Copied!';
        setTimeout(function () { target.textContent = 'Copy'; }, 1500);
      });
    } else if (target.classList.contains('expand-btn')) {
      target.parentNode.classList.remove('collapsed');
      target.parentNode.removeChild(target);
    }
  });

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  // Older browsers, or pages opened from disk where the clipboard API is blocked.
  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(area);
  }

  // Left and right arrow keys, except while typing.
  document.addEventListener('keydown', function (event) {
    var tag = (event.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || event.target.isContentEditable) { return; }
    if (event.key === 'ArrowLeft') { goTo(state.current - 1); }
    if (event.key === 'ArrowRight') { goTo(state.current + 1); }
  });

  applyTheme();
  renderAll();
})();
