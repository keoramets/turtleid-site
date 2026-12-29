// =============================================================
// help.js - "Ask a question" panel on every page.
//
// How it works:
//   1. The first time the panel opens, it reads this site's own pages.
//   2. It splits them into short passages (a heading and its text).
//   3. A question is compared with every passage, and the best
//      passage is shown word for word with a link to its page.
// Nothing is sent to a server, and no text is generated. When the
// site has no answer, the panel says so.
// =============================================================

(function () {
  if (!window.fetch || !window.DOMParser || !window.URL) { return; }

  var PAGES = ['index', 'turtle', 'research', 'app', 'docs', 'publications', 'about', 'contribute'];
  var STARTERS = [
    'How do I install the app?',
    'Does it work without internet?',
    'What AI model does it use?',
    'How do I record a turtle?'
  ];

  // ---------- 1. Words ----------
  var STOP = {};
  ('a an and are as at be been but by can could did do does for from had has have how i if in into is it its ' +
   'me my of on or our should so some such tell than that the their them then there these they this to us was ' +
   'we were what when where which who why will with would you your about any get please thing turtleid use using ' +
   'work happen mean find found say said know explain').split(' ').forEach(function (w) { STOP[w] = true; });

  // Each line is a group of words that mean nearly the same thing here.
  var GROUPS = [
    'install download apk setup',
    'phone smartphone android tablet device samsung iphone ios ipad',
    'internet offline online wifi network connection signal',
    'photo photograph picture image pic camera',
    'gps location coordinate place where',
    'accurate accuracy correct rank performance result reliable',
    'match compare comparison identify identification recognize recognise',
    'export csv excel spreadsheet',
    'team people mentor advisor person behind made created',
    'sponsor fund funding fellow program',
    'cite citation reference',
    'paper publication article journal source literature',
    'share contribute dataset submit donate offer',
    'private privacy protect protection secure safe',
    'size mb storage big large',
    'model ai dinov3 algorithm method neural',
    'error problem issue troubleshoot fix bug crash wrong',
    'contact email reach',
    'license licence open source code',
    'shell carapace scute pattern marking',
    'live lifespan long-lived age old year',
    'version release latest current newest update',
    'uninstall delete remove',
    'new register unknown unrecorded'
  ];

  function stem(w) {
    if (w.length > 4) {
      w = w.replace(/ies$/, 'y').replace(/(ss|sh|ch|x)es$/, '$1').replace(/([^su])s$/, '$1');
      if (w.length > 5) { w = w.replace(/(ation|ing|ed|er|ly)$/, ''); }
      w = w.replace(/e$/, '');
    }
    return w;
  }
  function words(text) {
    return (text.toLowerCase().replace(/wi-fi/g, 'wifi').replace(/[\u2019']s\b/g, '').match(/[a-z0-9.]+/g) || [])
      .map(function (w) { return w.replace(/^\.+|\.+$/g, ''); })
      .filter(function (w) { return w && !STOP[w]; })
      .map(stem);
  }
  var SAME = {};
  GROUPS.forEach(function (line) {
    var group = line.split(' ').map(stem);
    group.forEach(function (w) {
      SAME[w] = (SAME[w] || []).concat(group.filter(function (x) { return x !== w; }));
    });
  });

  // Common questions. Each line says where the answer is on the site:
  // [words to look for, page, heading, only the lines that match (optional)].
  // The text itself still comes from the page, so it stays up to date.
  // A line whose heading no longer exists is skipped.
  var COMMON = [
    [/\b(uninstall|delete the app|lose my data)\b/, 'docs', /^Exporting data/, /Uninstalling/],
    [/\b(iphone|ipad|ios|apple)\b/, 'app', /^Download the app/, /^Platform|^TurtleID can be installed/],
    [/\b(full|lite)\b.*\b(full|lite)\b|\bhow (big|large)\b.*\b(app|download|apk|file)\b|\bfile size\b/, 'app', /^Download the app/, /^TurtleID can be|version:/],
    [/\b(latest|newest|current|new|which|what) (app )?version\b|\blast update/, 'app', /^Download the app/, /^Current release|^Released/],
    [/\b(install|download|get)\b.*\b(app|apk|turtleid|it)\b/, 'app', /^Download the app/, /^TurtleID can be|version:/],
    [/\b(bug|crash\w*|not working|report an? (issue|problem|error))\b/, 'contribute', /^Software issues/],
    [/\b(change|edit|rename|correct)\b.*\b(name|details?|label|id|code|sex)\b/, 'app', /^Individual encounter history/, /Edit/],
    [/\bdatabase\b/, 'app', /^Functions and components/, /^Database/],
    [/\bhow many (turtles|photos|photographs|individuals|pictures)\b/, 'research', /^Current dataset/, /^\d+ (photo|individual|repeat)/],
    [/\bwhen\b.*\b(publish\w*|results?|finish\w*|done|complete\w*|paper)\b/, 'publications', /^Planned outputs/],
    [/\b(poach\w*|illegal|stolen|steal)\b/, 'research', /^Photographs from a regional/, /Precise locations/],
    [/\b(internet|offline|online|wi-?fi|signal|network coverage|reception)\b/, 'app', /^Functions and components/, /network|Offline/],
    [/\b(accura\w*|how good|how reliable|how well|success rate|error rate)\b/, 'research', /^Current dataset/, /ranked first|top five|preliminary/],
    [/\b(accura\w*|how good|how reliable|how well|success rate|error rate)\b/, 'research', /^Interpretation of scores/],
    [/\b(record|photograph|add|start|take)\b.*\b(turtle|encounter|observation|photo|picture)\b/, 'docs', /^Recording an/],
    [/\bwho\b.*\b(made|make|makes|built|build|created|develop\w*|runs?|behind|is julius)\b/, 'about', /^Julius Choga/],
    [/\bwhere\b.*\b(turtles?|study|site|photos?|location)\b|\bstudy (site|area)\b/, 'about', /^Central Indiana/],
    [/\b(what|which)\b.*\b(ai|model|algorithm)\b/, 'app', /^Functions and components/, /^AI matching/],
    [/\b(endangered|threatened|protected|vulnerable|conservation status|extinct)\b/, 'index', /^Low reproductive rate/],
    [/\b(share|send|contribute|donate|give|offer|submit)\b.*\b(photos?|pictures?|data|datasets?|images?)\b/, 'contribute', /^Conditions for sharing/],
    [/\b(share|send|contribute|donate|give|offer|submit)\b.*\b(photos?|pictures?|data|datasets?|images?)\b/, 'contribute', /^Research and collaboration/],
    [/\b(private|privacy|stored|where is my data|my data safe|secure)\b/, 'docs', /^Exporting data/, /stored on the device/],
    [/\bhow\b.*\b(match\w*|identif\w*|recogni\w*|tell .* apart|work)\b/, 'research', /^Comparing two shell/],
    [/\b(other|different|sea|painted|snapping|another) (species|turtles?|animals?)\b/, 'research', /^Generalizability/],
    [/\b(contact|email|reach|get in touch)\b/, 'contribute', /^Research and collaboration/]
  ];

  // ---------- 2. Read the pages and split them into passages ----------
  function clean(el) {
    var copy = el.cloneNode(true);
    copy.querySelectorAll('.todo, .empty, .credit, .pill, .tag, svg, script, .num, .code').forEach(function (x) { x.remove(); });
    copy.querySelectorAll('b, span, div, p, h3, h4').forEach(function (x) { x.appendChild(document.createTextNode(' ')); });
    return copy.textContent.replace(/\s+/g, ' ').replace(/ ([.,;:)])/g, '$1').trim();
  }
  function passagesOf(page, doc) {
    var main = doc.querySelector('main');
    var list = [], now = null, title = '';
    if (!main) { return list; }
    function begin(head, el) {
      var box = el.closest('[id]');
      now = { page: page, head: head, under: title === head ? '' : title, parts: [], steps: [],
              id: box && box.id !== 'main' ? box.id : '' };
      list.push(now);
    }
    main.querySelectorAll('h1, h2, h3, h4, p, li, tr, .facts > div, #cite pre').forEach(function (el) {
      if (el.closest('.empty, .todo, .copy, .docs-nav, .docs-toc, svg, .screen-tabs')) { return; }
      // Table headings are skipped, except one that holds a value, such as the version number.
      if (el.closest('thead') && !/\d/.test(el.textContent)) { return; }
      if (/^H\d$/.test(el.tagName)) {
        var head = clean(el);
        if (!head) { return; }
        if (el.tagName === 'H1' || el.tagName === 'H2') { title = head; }
        begin(head === 'Steps' ? title : head, el);
        var person = el.closest('.member');
        if (person) {
          person.querySelectorAll('.role, .title').forEach(function (x) { now.parts.push(clean(x)); });
        }
        return;
      }
      // Take the innermost block once: skip a block that sits inside, or contains, another one.
      if (el.parentElement.closest('li, tr') || el.querySelector('h3, h4, tr')) { return; }
      var text = el.tagName === 'TR'
        ? Array.prototype.map.call(el.children, clean).join(': ')
        : el.matches('.facts > div') ? Array.prototype.map.call(el.children, clean).join(' ') : clean(el);
      if (text.length < 4) { return; }
      if (!now) { begin(title, el); }
      // Research sources: one passage each, so a question finds the right one.
      if (el.closest('.refs')) { begin(now.under || now.head, el); }
      now.parts.push(text);
      if (el.tagName === 'LI' && el.parentElement.tagName === 'OL') { now.steps.push(text); }
    });
    return list.filter(function (p) { return p.parts.length; });
  }

  var index = null;
  function load() {
    if (index) { return index; }
    index = Promise.all(PAGES.map(function (page) {
      return fetch(page + '.html').then(function (r) {
        if (!r.ok) { throw new Error(page); }
        return r.text();
      }).then(function (html) {
        return passagesOf(page, new DOMParser().parseFromString(html, 'text/html'));
      });
    })).then(function (sets) {
      var all = [].concat.apply([], sets), df = {}, total = 0;
      all.forEach(function (p) {
        p.count = {};
        p.size = 0;
        words(p.parts.join(' ')).forEach(function (w) { p.count[w] = (p.count[w] || 0) + 1; p.size++; });
        var head = words(p.head);
        // A short heading says more about its text than a long one.
        head.forEach(function (w) { p.count[w] = (p.count[w] || 0) + 3 * Math.min(1, 4 / head.length); });
        words(p.under).forEach(function (w) { p.count[w] = (p.count[w] || 0) + 1.5; });
        Object.keys(p.count).forEach(function (w) { df[w] = (df[w] || 0) + 1; });
        total += p.size;
      });
      return { all: all, df: df, mean: total / all.length };
    });
    index.catch(function () { index = null; });
    return index;
  }

  // ---------- 3. Find the best passages (BM25 ranking) ----------
  function search(data, question) {
    var hits = rank(data, question), low = question.toLowerCase();
    for (var i = 0; i < COMMON.length; i++) {
      var c = COMMON[i];
      if (!c[0].test(low)) { continue; }
      var wanted = function (t) { return !c[3] || c[3].test(t); };
      var p = data.all.filter(function (x) { return x.page === c[1] && c[2].test(x.head) && x.parts.some(wanted); })[0];
      if (p) {
        var parts = p.parts.filter(wanted);
        if (!c[3] && p.steps.length) { parts = p.steps; }
        return [{ p: p, score: hits[0] ? hits[0].score : 1, cover: 1, parts: parts }]
          .concat(hits.filter(function (h) { return h.p !== p; }));
      }
    }
    return hits;
  }
  function rank(data, question) {
    var asked = words(question).filter(function (w, i, a) { return a.indexOf(w) === i; });
    if (!asked.length) { return []; }
    var n = data.all.length;
    function weight(w) { return Math.log(1 + (n - (data.df[w] || 0) + 0.5) / ((data.df[w] || 0) + 0.5)); }
    function part(p, w) {
      var f = p.count[w] || 0;
      return f ? weight(w) * f * 2.2 / (f + 1.2 * (0.4 + 0.6 * p.size / data.mean)) : 0;
    }
    return data.all.map(function (p) {
      var score = 0, found = 0, need = 0;
      asked.forEach(function (w) {
        var best = part(p, w);
        (SAME[w] || []).forEach(function (s) { best = Math.max(best, 0.6 * part(p, s)); });
        var worth = data.df[w] || SAME[w] ? weight(w) : 6;
        need += worth;
        if (best) { found += worth; score += best; }
      });
      return { p: p, score: score * (found / need), cover: found / need };
    }).filter(function (r) { return r.cover >= 0.5 && r.score > 1.6; })
      .sort(function (a, b) { return b.score - a.score; });
  }

  // Keep the lines that answer the question, in their original order.
  function excerpt(p, question) {
    if (p.steps.length) { return p.steps; }
    if (p.parts.length < 4) { return p.parts; }
    var asked = {};
    words(question).forEach(function (w) { asked[w] = 2; (SAME[w] || []).forEach(function (s) { asked[s] = asked[s] || 1; }); });
    return p.parts.map(function (t, i) {
      return { t: t, i: i, s: words(t).reduce(function (sum, w) { return sum + (asked[w] || 0); }, 0) / Math.sqrt(8 + t.length / 20) };
    }).sort(function (a, b) { return b.s - a.s || a.i - b.i; }).slice(0, 3)
      .sort(function (a, b) { return a.i - b.i; }).map(function (x) { return x.t; });
  }

  // For tests in the browser console: TurtleHelp('question')
  window.TurtleHelp = function (q) {
    return load().then(function (d) {
      return search(d, q).slice(0, 3).map(function (r) {
        return { page: r.p.page, id: r.p.id, head: r.p.head, score: +r.score.toFixed(2), cover: +r.cover.toFixed(2), text: r.parts || excerpt(r.p, q) };
      });
    });
  };

  // ---------- 4. The panel ----------
  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (text) { el.textContent = text; }
    return el;
  }
  var NAMES = { index: 'Home', turtle: 'Species', research: 'Research', app: 'App', docs: 'Docs', publications: 'Publications', about: 'About', contribute: 'Contribute' };

  var button = make('button', 'help-open', 'Ask a question');
  button.type = 'button';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', 'helpPanel');

  var panel = make('section', 'help-panel');
  panel.id = 'helpPanel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Ask a question about TurtleID');

  var top = make('div', 'help-top');
  top.appendChild(make('b', '', 'Questions about TurtleID'));
  var close = make('button', 'help-close', 'Close');
  close.type = 'button';
  top.appendChild(close);

  var log = make('div', 'help-log');
  log.setAttribute('aria-live', 'polite');
  log.tabIndex = 0;
  log.appendChild(make('p', 'help-note', 'Answers are quoted from this website. Questions stay in your browser.'));
  var starters = make('div', 'help-starters');
  STARTERS.forEach(function (q) {
    var b = make('button', '', q);
    b.type = 'button';
    b.addEventListener('click', function () { ask(q); });
    starters.appendChild(b);
  });
  log.appendChild(starters);

  var form = make('form', 'help-form');
  var input = make('input');
  input.type = 'text';
  input.maxLength = 200;
  input.autocomplete = 'off';
  input.placeholder = 'Type a question';
  input.setAttribute('aria-label', 'Your question');
  var send = make('button', 'btn btn-primary', 'Ask');
  send.type = 'submit';
  form.appendChild(input);
  form.appendChild(send);

  panel.appendChild(top);
  panel.appendChild(log);
  panel.appendChild(form);
  document.body.appendChild(panel);
  document.body.appendChild(button);

  function show(open) {
    panel.hidden = !open;
    button.hidden = open;
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { load().catch(function () {}); (window.matchMedia('(pointer: coarse)').matches ? close : input).focus(); } else { button.focus(); }
  }
  button.addEventListener('click', function () { show(true); });
  close.addEventListener('click', function () { show(false); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { show(false); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });

  function link(p) {
    var a = make('a', '', NAMES[p.page] + ': ' + p.head);
    a.href = p.page + '.html' + (p.id ? '#' + p.id : '');
    return a;
  }

  function ask(question) {
    question = question.replace(/\s+/g, ' ').trim();
    if (!question) { return; }
    input.value = '';
    var q = make('p', 'help-q', question);
    log.appendChild(q);
    var box = make('div', 'help-a');
    box.appendChild(make('p', '', 'Searching the website.'));
    log.appendChild(box);
    load().then(function (data) {
      var hits = search(data, question);
      box.textContent = '';
      if (!hits.length) {
        box.appendChild(make('p', '', 'This website does not appear to answer that question. Try other words, or contact the project.'));
        var c = make('a', '', 'Contact the project');
        c.href = 'contribute.html#contact';
        box.appendChild(c);
      } else {
        var best = hits[0].p, parts = hits[0].parts || excerpt(best, question);
        var steps = best.steps.length > 1 && parts.length === best.steps.length;
        if (steps || parts.length > 1) {
          var list = make(steps ? 'ol' : 'ul');
          parts.forEach(function (t) { list.appendChild(make('li', '', t)); });
          box.appendChild(make('b', '', best.head));
          box.appendChild(list);
        } else {
          box.appendChild(make('p', '', parts[0]));
        }
        var from = make('p', 'help-from', 'From ');
        from.appendChild(link(best));
        box.appendChild(from);
        var others = hits.slice(1).filter(function (h) { return h.score > hits[0].score * 0.55 && h.p.head !== best.head; }).slice(0, 2);
        if (others.length) {
          var more = make('p', 'help-from', 'See also ');
          others.forEach(function (h, i) {
            if (i) { more.appendChild(document.createTextNode(', ')); }
            more.appendChild(link(h.p));
          });
          box.appendChild(more);
        }
      }
      log.scrollTop = q.offsetTop - 12;
    }, function () {
      box.textContent = '';
      box.appendChild(make('p', '', 'The website pages could not be read. Check the connection and try again.'));
    });
    log.scrollTop = log.scrollHeight;
  }
})();
