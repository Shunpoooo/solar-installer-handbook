/* The Solar Installer's Handbook — core app: router, book reader, search, glossary, progress, theme.
   Defines window.SH before the tool modules (calculators, refresher, keystone, estimator) load. */
(function () {
  'use strict';
  var DATA = window.SH_CONTENT || { parts: [], chapters: [], reference: [], glossary: {}, search: [] };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var SH = window.SH = {
    widgets: {}, pages: {}, data: DATA,
    store: {
      get: function (k, d) { try { var v = localStorage.getItem('sh:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
      set: function (k, v) { try { localStorage.setItem('sh:' + k, JSON.stringify(v)); } catch (e) { } }
    },
    go: function (h) { if (location.hash === h) route(); else location.hash = h; },
    el: function (html) { var t = document.createElement('template'); t.innerHTML = String(html).trim(); return t.content.firstElementChild; },
    esc: esc
  };

  var app = $('#app');
  var chapters = DATA.chapters;
  var byId = {}; chapters.forEach(function (c) { byId[c.id] = c; });
  var refById = {}; DATA.reference.forEach(function (r) { refById[r.id] = r; });

  /* ---------------- progress ---------------- */
  function done() { return SH.store.get('done', []); }
  function setDone(id, on) { var d = done().filter(function (x) { return x !== id; }); if (on) d.push(id); SH.store.set('done', d); }
  function isDone(id) { return done().indexOf(id) >= 0; }

  /* ---------------- router ---------------- */
  var cleanup = [];
  function route() {
    cleanup.forEach(function (f) { try { f(); } catch (e) { } }); cleanup = [];
    document.body.classList.remove('nav-open');
    hideTip();
    var h = location.hash.replace(/^#\/?/, '');
    var seg = h.split('/').filter(Boolean).map(decodeURIComponent);
    var tab = seg[0] || '';
    $$('#tabs a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-tab') === (tab === '' ? '-' : tab)); });
    $('#progress').style.width = '0';
    var prevPage = app.getAttribute('data-page');
    if (tab === 'ch') renderChapter(seg[1], seg[2]);
    else if (tab === 'reference') renderReference(seg[1], seg[2]);
    else if (SH.pages[tab]) {
      if (prevPage !== tab) { app.innerHTML = ''; }
      app.setAttribute('data-page', tab);
      document.title = (SH.pages[tab].title || tab) + ' · The Solar Installer\'s Handbook';
      try { SH.pages[tab].render(app, seg.slice(1)); } catch (e) { console.error(e); app.innerHTML = '<div class="page"><div class="callout danger"><div class="ic">!</div><div><span class="t">This tool failed to load</span>' + esc(e.message) + '</div></div></div>'; }
      if (prevPage !== tab) window.scrollTo(0, 0);
      hydrate(app);
      return;
    }
    else if (tab && ['keystone', 'refresher', 'sun'].indexOf(tab) >= 0) { app.setAttribute('data-page', tab); app.innerHTML = '<div class="page"><p class="ui">This tool is still loading. Check that its script file exists.</p></div>'; }
    else renderHome();
  }
  window.addEventListener('hashchange', route);

  /* ---------------- home ---------------- */
  function renderHome() {
    app.setAttribute('data-page', 'home');
    document.title = 'The Solar Installer\'s Handbook';
    var tot = function (k) { return chapters.reduce(function (s, c) { return s + (c.stats[k] || 0); }, 0); };
    var first = chapters[0] ? chapters[0].id : 'ch01';
    var d = done();
    var resume = chapters.filter(function (c) { return d.indexOf(c.id) < 0; })[0];
    var parts = DATA.parts.map(function (p) {
      var cs = chapters.filter(function (c) { return c.part === p.n; });
      var nd = cs.filter(function (c) { return d.indexOf(c.id) >= 0; }).length;
      return '<div class="pcard"><div class="pl">Part ' + ['I', 'II', 'III', 'IV'][p.n - 1] + '</div><h3>' + esc(p.title) + '</h3><ol start="' + (cs[0] ? cs[0].number : 1) + '">' +
        cs.map(function (c) { return '<li class="' + (d.indexOf(c.id) >= 0 ? 'done' : '') + '"><a href="#/ch/' + c.id + '">' + esc(c.title) + '</a></li>'; }).join('') +
        '</ol><div class="bar"><i style="width:' + (cs.length ? Math.round(nd / cs.length * 100) : 0) + '%"></i></div></div>';
    }).join('');
    app.innerHTML =
      '<div class="cover">' +
      '<div class="hero"><div>' +
      '<div class="eyebrow">A field guide · Beginner → Professional</div>' +
      '<h1>The Solar Installer\'s Handbook</h1>' +
      '<p>Everything a new installer needs, from the first day on a roof to the NABCEP exam: safety, DC and AC electrical theory, NEC Articles 690 and 705, string sizing, the keystone install steps, practice problems, and a sun-and-energy estimator.</p>' +
      '<div class="cta"><a class="btn p" href="#/ch/' + (resume ? resume.id : first) + '">' + (d.length && resume ? 'Continue: Ch. ' + resume.number + ' →' : 'Start reading → Ch. 1') + '</a><a class="btn s" href="#/reference/training">Training &amp; certification roadmap</a></div>' +
      '<div class="stats"><div><b>' + chapters.length + '</b>chapters</div><div><b>' + tot('figures') + '</b>diagrams</div><div><b>' + tot('widgets') + '</b>calculators</div><div><b>' + tot('quizzes') + '</b>quiz questions</div><div><b>' + Object.keys(DATA.glossary).length + '</b>glossary terms</div></div>' +
      '</div>' + heroArt() + '</div>' +
      '<div class="parts">' + parts + '</div>' +
      '<h2 style="margin-top:54px">Tools for practice and planning</h2>' +
      '<div class="tools">' +
      '<a class="tool" href="#/keystone"><span class="tag s">◆ Keystone Steps</span><b>The 10 steps of every install</b><span>A step-by-step job checklist with stop-and-verify gates and an illustrated guide for each step.</span></a>' +
      '<a class="tool" href="#/refresher"><span class="tag s">✎ Refresher</span><b>Unlimited practice problems</b><span>Ohm\'s law to the 120% rule, with new numbers every time and a 5-step worked solution.</span></a>' +
      '<a class="tool" href="#/sun"><span class="tag s">☀ Sun &amp; Energy</span><b>Estimate solar production</b><span>Sun angle, light on the panels, heat losses and kWh, with every formula shown.</span></a>' +
      '</div>' +
      '<div style="margin-top:54px"><h2 style="margin-top:0">Your path to "professional"</h2><div class="road">' +
      stop(1, 'OSHA 10/30', 'Construction safety card. OSHA 10 is required for NABCEP PVIP') +
      stop(2, 'Entry training', 'SEI PV101, a community college, or GRID Alternatives') +
      stop(3, 'NABCEP PV Associate', 'Entry credential: age 18+, via the education or experience route') +
      stop(4, 'Field experience', 'Log your installs and complete 58 hrs of advanced training') +
      stop(5, 'NABCEP PVIP + license', 'Board certification plus your state\'s electrical license') +
      '</div></div>' +
      '<p class="ui" style="margin-top:50px;font-size:13px;color:var(--ink2)">This handbook supplements hands-on training under qualified supervision. It does not replace it. Always follow the code edition your AHJ has adopted, manufacturer instructions and your employer\'s safety program. Your progress is saved in this browser only.</p>' +
      '</div>';
    window.scrollTo(0, 0);
    function stop(n, b, s) { return '<div class="stop"><div class="dot">' + n + '</div><b>' + b + '</b><small>' + s + '</small></div>'; }
  }
  function heroArt() {
    return '<svg viewBox="0 0 460 360" style="width:100%" role="img" aria-label="House with rooftop solar array wired to an inverter"><defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf0d2"/><stop offset="1" stop-color="#fbf8f1"/></linearGradient><linearGradient id="hcell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c4a78"/><stop offset="1" stop-color="#1d3557"/></linearGradient></defs>' +
      '<rect width="460" height="360" rx="20" fill="url(#hsky)"/><circle cx="370" cy="78" r="34" fill="#e09a10"/><g stroke="#e09a10" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M370 24v12M370 120v12M316 78h12M412 78h12M332 40l8 8M400 108l8 8M408 40l-8 8M340 108l-8 8"/></g>' +
      '<polygon points="40,250 210,120 380,250" fill="#8a5a3b"/><polygon points="60,250 210,135 360,250" fill="#a8714c"/>' +
      '<g transform="translate(120 168) skewX(-30) scale(1,.62)"><g fill="url(#hcell)" stroke="#9fb3d1" stroke-width="1.2"><rect x="60" y="0" width="56" height="86"/><rect x="120" y="0" width="56" height="86"/><rect x="180" y="0" width="56" height="86"/><rect x="60" y="90" width="56" height="86"/><rect x="120" y="90" width="56" height="86"/><rect x="180" y="90" width="56" height="86"/></g></g>' +
      '<rect x="60" y="250" width="300" height="90" fill="#efe6d4"/><rect x="180" y="280" width="50" height="60" fill="#8a5a3b"/><rect x="380" y="270" width="34" height="46" rx="4" fill="#fff" stroke="#1d3557" stroke-width="2"/><text x="397" y="298" font-family="Inter,sans-serif" font-size="10" text-anchor="middle" fill="#1d3557" font-weight="700">INV</text><path d="M330 232 C360 240, 380 250, 395 270" stroke="#e09a10" stroke-width="3" fill="none" stroke-dasharray="6 5"/></svg>';
  }

  /* ---------------- book reader (chapters + reference pages) ---------------- */
  function tocHtml(cur) {
    var d = done();
    var h = DATA.parts.map(function (p) {
      return '<h4>Part ' + ['I', 'II', 'III', 'IV'][p.n - 1] + ' · ' + esc(p.title) + '</h4>' + chapters.filter(function (c) { return c.part === p.n; }).map(function (c) {
        var isCur = cur && cur.id === c.id, dn = d.indexOf(c.id) >= 0;
        var s = '<a href="#/ch/' + c.id + '" class="' + (isCur ? 'cur ' : '') + (dn ? 'done' : '') + '"><span class="n">' + (dn ? '✓' : c.number) + '</span><span>' + esc(c.title) + '</span></a>';
        if (isCur && c.headings.length) s += '<div class="sub">' + c.headings.filter(function (x) { return x.level === 2; }).map(function (x) { return '<a href="#/ch/' + c.id + '/' + x.id + '" data-h="' + x.id + '">' + esc(x.text) + '</a>'; }).join('') + '</div>';
        return s;
      }).join('');
    }).join('');
    h += '<h4>Reference</h4>' + refNav(cur);
    return h;
  }
  function refNav(cur) {
    var items = DATA.reference.map(function (r) { return [r.id, r.title]; });
    items.splice(0, 0, ['glossary', 'Glossary']);
    return items.map(function (it) { return '<a href="#/reference/' + it[0] + '" class="' + (cur && cur.id === it[0] && cur.kind !== 'chapter' ? 'cur' : '') + '"><span class="n">◆</span><span>' + esc(it[1]) + '</span></a>'; }).join('');
  }

  function renderChapter(id, slug) {
    var c = byId[id] || chapters[0];
    if (!c) { app.innerHTML = '<div class="page"><h1>No chapters yet</h1><p class="ui">Run <code>node tools/build.js</code>.</p></div>'; return; }
    var same = app.getAttribute('data-page') === 'ch:' + c.id;
    if (!same) {
      app.setAttribute('data-page', 'ch:' + c.id);
      document.title = c.number + '. ' + c.title + ' · The Solar Installer\'s Handbook';
      var i = chapters.indexOf(c), prev = chapters[i - 1], next = chapters[i + 1];
      var part = DATA.parts.filter(function (p) { return p.n === c.part; })[0];
      app.innerHTML = '<div class="shell"><nav class="toc" aria-label="Chapters">' + tocHtml(c) + '</nav>' +
        '<main class="read" id="main">' +
        '<div class="crumb"><a href="#/">Home</a> › Part ' + ['I', 'II', 'III', 'IV'][c.part - 1] + (part ? ' · ' + esc(part.title) : '') + ' › Chapter ' + c.number + '</div>' +
        '<div class="eyebrow">Chapter ' + c.number + '</div><h1>' + esc(c.title) + '</h1>' + (c.lede ? '<p class="lede">' + esc(c.lede) + '</p>' : '') +
        '<div class="meta"><span>⏱ ' + c.minutes + ' min read</span>' + (c.stats.figures ? '<span>▣ ' + c.stats.figures + ' diagrams</span>' : '') + (c.stats.quizzes ? '<span>✎ ' + c.stats.quizzes + ' quiz questions</span>' : '') + (c.stats.widgets ? '<span>⚡ ' + c.stats.widgets + ' calculator' + (c.stats.widgets > 1 ? 's' : '') + '</span>' : '') + (c.nec ? '<span>NEC ' + esc(c.nec) + '</span>' : '') + '</div>' +
        '<article class="body">' + c.html + '</article>' +
        '<div class="markdone"><button class="btn ' + (isDone(c.id) ? 's' : 'p') + '" id="doneBtn">' + (isDone(c.id) ? '✓ Completed' : 'Mark chapter complete') + '</button><span>' + (isDone(c.id) ? 'Nice work. Click again to undo.' : 'Track your progress through the book.') + '</span></div>' +
        '<div class="pager">' + (prev ? '<a href="#/ch/' + prev.id + '"><small>← Previous</small>' + prev.number + ' · ' + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a class="next" href="#/ch/' + next.id + '"><small>Next →</small>' + next.number + ' · ' + esc(next.title) + '</a>' : '') + '</div>' +
        '</main>' + railHtml(c) + '</div>';
      $('#doneBtn').addEventListener('click', function () { setDone(c.id, !isDone(c.id)); app.removeAttribute('data-page'); var y = window.scrollY; renderChapter(c.id); window.scrollTo(0, y); });
      hydrate(app);
      setupReading(c);
    }
    scrollToSlug(slug);
  }

  function railHtml(p) {
    var hs = p.headings.filter(function (x) { return x.level === 2; });
    var base = p.kind === 'chapter' ? '#/ch/' + p.id + '/' : '#/reference/' + p.id + '/';
    var src = p.sources && p.sources.length ? '<div class="src"><h5>Sources for this ' + (p.kind === 'chapter' ? 'chapter' : 'page') + '</h5>' + p.sources.map(function (s) {
      return '<div>' + (s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '&nbsp;↗</a>' : esc(s.title)) + (s.note ? '<small>' + esc(s.note) + '</small>' : '') + '</div>';
    }).join('') + '</div>' : '';
    return '<aside class="rail"><div class="box">' + (hs.length ? '<h5>On this page</h5>' + hs.map(function (x) { return '<a href="' + base + x.id + '" data-h="' + x.id + '">' + esc(x.text) + '</a>'; }).join('') : '') + src + '</div></aside>';
  }

  function scrollToSlug(slug) {
    if (slug) { var t = document.getElementById(slug); if (t) { t.scrollIntoView({ block: 'start' }); return; } }
    window.scrollTo(0, 0);
  }

  function setupReading(p) {
    var main = $('#main'); if (!main) return;
    var heads = $$('article.body h2[id]', main);
    function onScroll() {
      var r = main.getBoundingClientRect(), total = main.offsetHeight - window.innerHeight;
      var pct = total > 0 ? Math.min(100, Math.max(0, -r.top / total * 100)) : 100;
      $('#progress').style.width = pct + '%';
      var cur = null;
      heads.forEach(function (h) { if (h.getBoundingClientRect().top < 120) cur = h.id; });
      $$('[data-h]').forEach(function (a) { a.classList.toggle('cur', a.getAttribute('data-h') === cur); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanup.push(function () { window.removeEventListener('scroll', onScroll); });
    onScroll();
  }

  /* ---------------- reference ---------------- */
  function renderReference(id, slug) {
    var key = 'ref:' + (id || 'index');
    var same = app.getAttribute('data-page') === key;
    if (same) { scrollToSlug(slug); return; }
    app.setAttribute('data-page', key);
    var body, title, lede = '', page = { id: id || 'index', kind: 'reference', headings: [], sources: [] };
    if (!id) {
      title = 'Reference';
      lede = 'Quick-lookup pages: glossary, formula sheet, NEC sections, training directory and sources.';
      var cards = [['glossary', 'Glossary', Object.keys(DATA.glossary).length + ' plain-English definitions of PV terms']].concat(DATA.reference.map(function (r) { return [r.id, r.title, r.lede]; }));
      body = '<div class="tools" style="grid-template-columns:repeat(2,1fr)">' + cards.map(function (c) { return '<a class="tool" href="#/reference/' + c[0] + '"><b>' + esc(c[1]) + '</b><span>' + esc(c[2] || '') + '</span></a>'; }).join('') + '</div>';
    } else if (id === 'glossary') {
      title = 'Glossary'; lede = 'Every term you\'ll hear on a solar job, explained in plain English. Dotted-underlined terms in the chapters show these definitions when you hover over or tap them.';
      var keys = Object.keys(DATA.glossary).sort(function (a, b) { return a.toLowerCase().localeCompare(b.toLowerCase()); });
      var letters = []; keys.forEach(function (k) { var L = /[a-z]/i.test(k[0]) ? k[0].toUpperCase() : '#'; if (letters.indexOf(L) < 0) letters.push(L); });
      body = '<div class="field" style="max-width:420px"><div class="inp"><input id="gfilter" placeholder="Filter terms…" aria-label="Filter glossary"></div></div>' +
        '<div class="chips" style="margin:10px 0 20px">' + letters.map(function (L) { return '<a href="#/reference/glossary/g-' + L + '">' + L + '</a>'; }).join('') + '</div><div id="glist">' +
        letters.map(function (L) {
          return '<h3 id="g-' + L + '">' + L + '</h3>' + keys.filter(function (k) { return (/[a-z]/i.test(k[0]) ? k[0].toUpperCase() : '#') === L; }).map(function (k) {
            return '<div class="gitem" data-k="' + esc(k.toLowerCase()) + '" style="padding:8px 0;border-bottom:1px solid var(--rule)"><b class="ui" style="color:var(--heading)">' + esc(k) + '</b><div style="font-size:16px">' + esc(DATA.glossary[k]) + '</div></div>';
          }).join('');
        }).join('') + '</div>';
    } else if (refById[id]) {
      page = refById[id]; title = page.title; lede = page.lede; body = page.html;
    } else { title = 'Not found'; body = '<p>That reference page does not exist.</p>'; }
    document.title = title + ' · The Solar Installer\'s Handbook';
    app.innerHTML = '<div class="shell"><nav class="toc">' + tocHtml(page) + '</nav><main class="read" id="main">' +
      '<div class="crumb"><a href="#/">Home</a> › <a href="#/reference">Reference</a>' + (id ? ' › ' + esc(title) : '') + '</div><div class="eyebrow">Reference</div><h1>' + esc(title) + '</h1>' + (lede ? '<p class="lede">' + esc(lede) + '</p>' : '') +
      '<article class="body">' + body + '</article></main>' + railHtml(page) + '</div>';
    var gf = $('#gfilter');
    if (gf) gf.addEventListener('input', function () { var q = gf.value.trim().toLowerCase(); $$('.gitem').forEach(function (g) { g.style.display = !q || g.getAttribute('data-k').indexOf(q) >= 0 || g.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none'; }); $$('#glist h3').forEach(function (h) { h.style.display = q ? 'none' : ''; }); });
    hydrate(app); setupReading(page); scrollToSlug(slug);
  }

  /* ---------------- hydrate: quizzes, widgets, figures, terms ---------------- */
  function hydrate(root) {
    $$('.quiz:not([data-ready])', root).forEach(function (q) {
      q.setAttribute('data-ready', '1');
      var correct = +q.getAttribute('data-correct');
      $$('.opt', q).forEach(function (b) {
        b.addEventListener('click', function () {
          if (q.classList.contains('answered')) return;
          var i = +b.getAttribute('data-i');
          q.classList.add('answered');
          $$('.opt', q).forEach(function (o) { o.disabled = true; var oi = +o.getAttribute('data-i'); if (oi === correct) o.classList.add('right'); else if (oi === i) o.classList.add('wrong'); });
          var ex = $('.explain', q);
          ex.insertAdjacentHTML('afterbegin', i === correct ? '<b class="ok">Correct.</b> ' : '<b class="no">Not quite.</b> ');
          var rt = SH.store.get('quiz', {}); rt[location.hash + '|' + $('.q', q).textContent.slice(0, 50)] = i === correct; SH.store.set('quiz', rt);
        });
      });
    });
    $$('.widget[data-widget]:not([data-ready])', root).forEach(function (w) {
      w.setAttribute('data-ready', '1');
      var name = w.getAttribute('data-widget'), opts = {};
      try { opts = JSON.parse(w.getAttribute('data-opts') || '{}'); } catch (e) { }
      if (SH.widgets[name]) { try { SH.widgets[name](w, opts); } catch (e) { console.error(e); w.innerHTML = '<header>⚡ ' + esc(name) + '</header><div style="padding:16px">This calculator failed to load: ' + esc(e.message) + '</div>'; } }
      else w.innerHTML = '<header>⚡ Calculator</header><div style="padding:16px;color:var(--ink2)">The "' + esc(name) + '" calculator is not available.</div>';
    });
    $$('figure.zoomable img:not([data-ready])', root).forEach(function (img) {
      img.setAttribute('data-ready', '1');
      img.addEventListener('click', function () {
        var lb = SH.el('<div class="lightbox" role="dialog" aria-label="Enlarged figure"><img alt=""></div>');
        lb.querySelector('img').src = img.src; lb.querySelector('img').alt = img.alt;
        lb.addEventListener('click', function () { lb.remove(); });
        document.body.appendChild(lb);
      });
    });
  }

  /* glossary tooltip (delegated) */
  var tip = null;
  function hideTip() { if (tip) { tip.remove(); tip = null; } }
  function showTip(t) {
    hideTip();
    var k = t.getAttribute('data-term'), def = DATA.glossary[k];
    if (!def) { var kk = Object.keys(DATA.glossary).filter(function (g) { return g.toLowerCase() === String(k).toLowerCase(); })[0]; def = kk && DATA.glossary[kk]; }
    if (!def) return;
    tip = SH.el('<div class="gtip" role="tooltip"><b>' + esc(k) + '</b>' + esc(def) + '</div>');
    document.body.appendChild(tip);
    var r = t.getBoundingClientRect(), w = tip.offsetWidth;
    var left = Math.min(Math.max(8, r.left + window.scrollX + r.width / 2 - w / 2), document.documentElement.clientWidth - w - 8);
    var top = r.bottom + window.scrollY + 8;
    if (r.bottom + tip.offsetHeight + 16 > window.innerHeight) top = r.top + window.scrollY - tip.offsetHeight - 8;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  document.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('.term'); if (t) showTip(t); });
  document.addEventListener('mouseout', function (e) { var t = e.target.closest && e.target.closest('.term'); if (t) hideTip(); });
  document.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('term')) showTip(e.target); });
  document.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('term')) hideTip(); });
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('.term'); if (t) { e.preventDefault(); showTip(t); } else if (tip) hideTip(); });

  /* ---------------- search ---------------- */
  var TOOLS = [
    { title: 'Keystone Steps: the 10-step install sequence', h: 'Checklists, gates and image guides', href: '#/keystone', x: 'keystone steps install sequence checklist gate site survey permit fall protection attachments flashing racking bonding modules dc verification inverter labels rapid shutdown inspection pto' },
    { title: 'Refresher: practice problems', h: 'Unlimited problems with worked solutions', href: '#/refresher', x: 'refresher practice problems quiz exam drill ohms law power series parallel voc ampacity voltage drop 120% busbar kwh troubleshooting' },
    { title: 'Sun & Energy Estimator', h: 'Sun angle, irradiance, heat and kWh', href: '#/sun', x: 'sun energy estimator solar angle elevation azimuth declination hour angle incidence irradiance poa noct cell temperature heat kwh production tilt' },
    { title: 'Show the math: solar energy formulas', h: 'Step-by-step formula walkthrough', href: '#/sun/math', x: 'formula declination hour angle elevation air mass dni dhi incidence poa noct power energy' }
  ];
  function openSearch() {
    if ($('.search-dlg')) return;
    var dlg = SH.el('<div class="search-dlg" role="dialog" aria-label="Search"><div class="search-box"><input type="search" placeholder="Search chapters, terms, NEC sections, tools…" aria-label="Search"><div class="search-res"></div></div></div>');
    document.body.appendChild(dlg);
    var inp = $('input', dlg), res = $('.search-res', dlg), sel = 0;
    function close() { dlg.remove(); }
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    function hl(s, words) { var out = esc(s); words.forEach(function (w) { if (w.length > 1) out = out.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return out; }
    function run() {
      var q = inp.value.trim().toLowerCase(); sel = 0;
      if (!q) { res.innerHTML = '<div class="empty">Try "rapid shutdown", "690.8", "MC4", "120% rule" or "fall protection".</div>'; return; }
      var words = q.split(/\s+/);
      var hits = [];
      DATA.search.forEach(function (s) {
        var hay = (s.title + ' ' + s.h + ' ' + s.x).toLowerCase(), score = 0;
        for (var i = 0; i < words.length; i++) { var w = words[i]; if (hay.indexOf(w) < 0) return; score += (s.h.toLowerCase().indexOf(w) >= 0 ? 6 : 0) + (s.title.toLowerCase().indexOf(w) >= 0 ? 4 : 0) + Math.min(5, hay.split(w).length - 1); }
        var pos = s.x.toLowerCase().indexOf(words[0]), snip = s.x.slice(Math.max(0, pos - 60), pos + 120);
        hits.push({ score: score, href: (s.t === 'ch' ? '#/ch/' : '#/reference/') + s.id + (s.slug ? '/' + s.slug : ''), title: (s.t === 'ch' ? s.n + '. ' : '') + s.title + (s.h ? ' › ' + s.h : ''), snip: (pos > 60 ? '…' : '') + snip + '…' });
      });
      Object.keys(DATA.glossary).forEach(function (k) {
        var hay = (k + ' ' + DATA.glossary[k]).toLowerCase();
        if (words.every(function (w) { return hay.indexOf(w) >= 0; })) hits.push({ score: k.toLowerCase() === q ? 30 : (k.toLowerCase().indexOf(q) >= 0 ? 12 : 3), href: '#/reference/glossary/g-' + (/[a-z]/i.test(k[0]) ? k[0].toUpperCase() : '#'), title: 'Glossary › ' + k, snip: DATA.glossary[k] });
      });
      TOOLS.forEach(function (t) { var hay = (t.title + ' ' + t.x).toLowerCase(); if (words.every(function (w) { return hay.indexOf(w) >= 0; })) hits.push({ score: 8, href: t.href, title: t.title, snip: t.h }); });
      hits.sort(function (a, b) { return b.score - a.score; });
      res.innerHTML = hits.length ? hits.slice(0, 25).map(function (h, i) { return '<a href="' + h.href + '" class="' + (i === 0 ? 'sel' : '') + '">' + hl(h.title, words) + '<small>' + hl(h.snip, words) + '</small></a>'; }).join('') : '<div class="empty">No results for "' + esc(q) + '".</div>';
      $$('a', res).forEach(function (a) { a.addEventListener('click', close); });
    }
    inp.addEventListener('input', run);
    inp.addEventListener('keydown', function (e) {
      var as = $$('a', res);
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!as.length) return; as[sel].classList.remove('sel'); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length; as[sel].classList.add('sel'); as[sel].scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter' && as[sel]) { location.hash = as[sel].getAttribute('href'); close(); }
    });
    run(); inp.focus();
  }
  $('#searchBtn').addEventListener('click', openSearch);
  document.addEventListener('keydown', function (e) {
    var typing = /input|textarea|select/i.test(document.activeElement && document.activeElement.tagName) || (document.activeElement && document.activeElement.isContentEditable);
    if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') { var lb = $('.lightbox'); if (lb) lb.remove(); document.body.classList.remove('nav-open'); }
  });

  /* ---------------- theme, font size, mobile menu ---------------- */
  $('#themeBtn').addEventListener('click', function () {
    var t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t; SH.store.set('theme', t);
    window.dispatchEvent(new Event('sh:theme'));
  });
  $('#fontBtn').addEventListener('click', function () {
    var sizes = [16, 18, 20, 22], cur = SH.store.get('fs', 18), n = sizes[(sizes.indexOf(cur) + 1) % sizes.length];
    document.documentElement.style.setProperty('--fs', n + 'px'); SH.store.set('fs', n);
  });
  $('#menuBtn').addEventListener('click', function () { document.body.classList.toggle('nav-open'); });

  // tab "Handbook" goes to the last-read chapter
  $('#tabs a[data-tab="ch"]').addEventListener('click', function (e) { var last = SH.store.get('last'); if (last && byId[last]) { e.preventDefault(); SH.go('#/ch/' + last); } });
  window.addEventListener('hashchange', function () { var m = location.hash.match(/^#\/ch\/(ch\d\d)/); if (m) SH.store.set('last', m[1]); });

  document.addEventListener('DOMContentLoaded', route);
})();
