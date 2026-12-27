#!/usr/bin/env node
/* Bundles content/ (Markdown chapters, reference pages, glossary JSON) into js/content.js.
   Usage: node tools/build.js            (from the project root)
   Errors stop the build; warnings are printed but the build still succeeds. */
'use strict';
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

const ROOT = path.resolve(__dirname, '..');
const C = p => path.join(ROOT, p);
const errors = [], warnings = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warnings.push(`${f}: ${m}`);

const WIDGETS = ['ohms-law', 'series-parallel', 'string-sizing', 'ampacity', 'voltage-drop', 'busbar-120', 'sun-angle'];
const CALLOUTS = { danger: '!', warning: '!', code: '§', tip: '✓', note: 'i', field: '☀' };
const CALLOUT_LABEL = { danger: 'Danger', warning: 'Warning', code: 'Code reference', tip: 'Pro tip', note: 'Note', field: 'In the field' };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = s => String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const strip = html => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();

/* ---------- glossary ---------- */
const glossary = {};
const gdir = C('content/glossary');
for (const f of (fs.existsSync(gdir) ? fs.readdirSync(gdir) : []).filter(f => f.endsWith('.json')).sort()) {
  try {
    const obj = JSON.parse(fs.readFileSync(path.join(gdir, f), 'utf8'));
    for (const [k, v] of Object.entries(obj)) {
      const key = k.trim();
      if (!Object.keys(glossary).some(g => g.toLowerCase() === key.toLowerCase())) glossary[key] = String(v);
    }
  } catch (e) { err('content/glossary/' + f, 'invalid JSON: ' + e.message); }
}
const gLookup = t => Object.keys(glossary).find(g => g.toLowerCase() === t.trim().toLowerCase());

/* ---------- front matter ---------- */
function frontMatter(src, file) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) { err(file, 'missing front matter'); return { fm: {}, body: src }; }
  const fm = {}; let curList = null;
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const li = line.match(/^\s+-\s+(.*)$/);
    if (li && curList) { fm[curList].push(li[1].trim()); continue; }
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv) {
      const [, k, v] = kv;
      if (v === '') { fm[k] = []; curList = k; } else { fm[k] = v.replace(/^["']|["']$/g, ''); curList = null; }
    } else warn(file, 'unparsed front matter line: ' + line);
  }
  return { fm, body: src.slice(m[0].length) };
}

/* ---------- markdown with extras ---------- */
function render(body, file, ctx) {
  const blocks = [];
  const token = html => { blocks.push(html); return `\n\nSHBLOCK${blocks.length - 1}SHBLOCK\n\n`; };
  let src = body.replace(/\r\n/g, '\n');

  // quiz blocks
  src = src.replace(/^```quiz\s*\n([\s\S]*?)^```\s*$/gm, (_, inner) => token(renderQuiz(inner, file, ctx)));

  // callouts (non-nested)
  src = src.replace(/^:::(\w+)[ \t]*(.*)\n([\s\S]*?)^:::\s*$/gm, (_, type, title, inner) => {
    if (!CALLOUTS[type]) { err(file, `unknown callout type ":::${type}"`); type = 'note'; }
    const label = title.trim() ? `${CALLOUT_LABEL[type]} · ${title.trim()}` : CALLOUT_LABEL[type];
    ctx.callouts++;
    return token(`<div class="callout ${type}"><div class="ic" aria-hidden="true">${CALLOUTS[type]}</div><div><span class="t">${inlineMd(label)}</span>${md(glossaryTerms(inner, file, ctx))}</div></div>`);
  });

  // widgets
  src = src.replace(/^\{\{widget:([\w-]+)([^}]*)\}\}\s*$/gm, (_, name, args) => {
    if (!WIDGETS.includes(name)) err(file, `unknown widget "${name}"`);
    const opts = {};
    (args.match(/[\w-]+=("[^"]*"|\S+)/g) || []).forEach(a => { const i = a.indexOf('='); opts[a.slice(0, i)] = a.slice(i + 1).replace(/^"|"$/g, ''); });
    ctx.widgets++;
    return token(`<div class="widget" data-widget="${name}" data-opts="${esc(JSON.stringify(opts))}"></div>`);
  });

  // figures: an image alone on its line
  src = src.replace(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/gm, (_, alt, href, title) => {
    if (!/^https?:/.test(href)) {
      if (!fs.existsSync(C(href))) err(file, `missing image ${href}`);
      else if (href.endsWith('.svg')) {
        const svg = fs.readFileSync(C(href), 'utf8');
        if (!/<svg[\s>]/.test(svg) || !/<\/svg>\s*$/.test(svg.trim())) err(href, 'not a complete SVG');
      }
    }
    if (!alt.trim()) warn(file, `figure ${href} has no alt text`);
    ctx.figures++;
    let cap = '';
    if (title) {
      const i = title.indexOf(' · ');
      cap = i > 0 ? `<b>${inlineMd(title.slice(0, i))}</b> ${inlineMd(title.slice(i + 3))}` : inlineMd(title);
    }
    return token(`<figure class="zoomable"><img src="${esc(href)}" alt="${esc(alt)}" loading="lazy">${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`);
  });

  src = glossaryTerms(src, file, ctx);
  let html = md(src);
  html = html.replace(/<p>\s*SHBLOCK(\d+)SHBLOCK\s*<\/p>/g, (_, i) => blocks[+i]).replace(/SHBLOCK(\d+)SHBLOCK/g, (_, i) => blocks[+i]);
  return html;
}

function glossaryTerms(src, file, ctx) {
  // skip fenced code
  return src.split(/(^```[\s\S]*?^```)/m).map((part, i) => i % 2 ? part : part.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, term, disp) => {
    const key = gLookup(term);
    if (!key) warn(file, `glossary term not defined: [[${term}]]`);
    ctx.terms++;
    return `<span class="term" data-term="${esc(key || term.trim())}" tabindex="0">${esc(disp || term)}</span>`;
  })).join('');
}

function renderQuiz(inner, file, ctx) {
  const qs = inner.split(/\n\s*\n(?=Q:)/).map(s => s.trim()).filter(Boolean);
  return qs.map((q, qi) => {
    const lines = q.split('\n');
    let question = '', opts = [], expl = [], correct = -1;
    for (const l of lines) {
      if (/^Q:/.test(l)) question = l.replace(/^Q:\s*/, '');
      else if (/^\*\s+/.test(l)) { correct = opts.length; opts.push(l.replace(/^\*\s+/, '')); }
      else if (/^-\s+/.test(l)) opts.push(l.replace(/^-\s+/, ''));
      else if (/^>\s?/.test(l)) expl.push(l.replace(/^>\s?/, ''));
      else if (l.trim() && !opts.length) question += ' ' + l.trim();
      else if (l.trim()) expl.push(l);
    }
    if (!question) err(file, `quiz question ${qi + 1} has no "Q:" line`);
    if (opts.length < 2) err(file, `quiz "${question.slice(0, 40)}" needs at least 2 options`);
    if (correct < 0) err(file, `quiz "${question.slice(0, 40)}" has no correct (*) option`);
    if (lines.filter(l => /^\*\s+/.test(l)).length > 1) err(file, `quiz "${question.slice(0, 40)}" has more than one * option`);
    ctx.quizzes++;
    const letters = 'ABCDEFGH';
    return `<div class="quiz" data-correct="${correct}"><div class="qh">Check your understanding</div><div class="q">${inlineMd(question)}</div>` +
      opts.map((o, i) => `<button class="opt" type="button" data-i="${i}"><span class="l">${letters[i]}</span><span>${inlineMd(o)}</span></button>`).join('') +
      `<div class="explain">${md(expl.join('\n'))}</div></div>`;
  }).join('\n');
}

/* marked config: heading ids, wrapped tables, external links in new tab */
let headingSink = null;
const renderer = new marked.Renderer();
renderer.heading = function (text, level, raw) {
  const id = slugify(raw);
  if (headingSink && (level === 2 || level === 3)) headingSink.push({ level, id, text: strip(text) });
  return `<h${level} id="${id}">${text}</h${level}>\n`;
};
const baseTable = renderer.table.bind(renderer);
renderer.table = function (...a) { return `<div class="tablewrap">${baseTable(...a)}</div>`; };
renderer.link = function (href, title, text) {
  const ext = /^https?:\/\//.test(href);
  return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
};
marked.use({ renderer, gfm: true, mangle: false, headerIds: false });
const md = s => marked.parse(s);
const inlineMd = s => marked.parseInline(String(s));

/* ---------- pages ---------- */
function buildDir(dir, kind) {
  const out = [];
  const full = C(dir);
  if (!fs.existsSync(full)) return out;
  for (const f of fs.readdirSync(full).filter(f => f.endsWith('.md')).sort()) {
    const file = `${dir}/${f}`;
    const src = fs.readFileSync(path.join(full, f), 'utf8');
    const { fm, body } = frontMatter(src, file);
    if (/^#\s/m.test(body.replace(/^```[\s\S]*?^```/gm, ''))) warn(file, 'body contains an H1 (#); the title comes from front matter');
    const ctx = { figures: 0, quizzes: 0, widgets: 0, callouts: 0, terms: 0 };
    const headings = []; headingSink = headings;
    let html = '';
    try { html = render(body, file, ctx); } catch (e) { err(file, 'render failed: ' + e.stack); }
    headingSink = null;
    const id = fm.id || f.replace(/\.md$/, '').replace(/^(ch\d\d).*/, '$1');
    if (kind === 'chapter') {
      for (const k of ['id', 'number', 'part', 'title']) if (!fm[k]) err(file, `front matter missing "${k}"`);
      if (fm.id && !f.startsWith(fm.id)) err(file, `id "${fm.id}" does not match filename`);
    } else if (!fm.title) err(file, 'front matter missing "title"');
    const sources = (Array.isArray(fm.sources) ? fm.sources : []).map(s => {
      const [title, note, url] = s.split('|').map(x => (x || '').trim());
      return { title, note, url: url || (/^https?:/.test(note) ? note : '') , n: /^https?:/.test(note) ? '' : note };
    }).map(s => ({ title: s.title, note: s.n, url: s.url }));
    const words = strip(html).split(' ').length;
    // search index: split by h2
    const sections = [];
    const parts = html.split(/(?=<h2 id=")/);
    for (const p of parts) {
      const hm = p.match(/^<h2 id="([^"]+)">([\s\S]*?)<\/h2>/);
      sections.push({ slug: hm ? hm[1] : '', heading: hm ? strip(hm[2]) : '', text: strip(p.replace(/<div class="quiz"[\s\S]*?<\/div><\/div>/g, '')).slice(0, 4000) });
    }
    out.push({
      id, kind, file,
      number: fm.number ? +fm.number : null, part: fm.part ? +fm.part : null,
      title: fm.title || id, lede: fm.lede || '', minutes: fm.minutes ? +fm.minutes : Math.max(3, Math.round(words / 220)),
      nec: fm.nec || '', sources, headings, html, words, stats: ctx, sections
    });
  }
  return out;
}

const chapters = buildDir('content/chapters', 'chapter').sort((a, b) => (a.number || 99) - (b.number || 99));
const reference = buildDir('content/reference', 'reference');

// link check for internal chapter links
const chapterIds = new Set(chapters.map(c => c.id));
for (const p of [...chapters, ...reference]) {
  for (const m of p.html.matchAll(/href="#\/ch\/(ch\d\d)(?:\/([\w-]+))?"/g)) {
    if (!chapterIds.has(m[1])) warn(p.file, `link to missing chapter ${m[1]}`);
    else if (m[2]) { const t = chapters.find(c => c.id === m[1]); if (!t.headings.some(h => h.id === m[2])) warn(p.file, `link to missing heading ${m[1]}/${m[2]}`); }
  }
}

const PARTS = [
  { n: 1, title: 'Foundations & Safety' },
  { n: 2, title: 'The Electrical Side' },
  { n: 3, title: 'In the Field & Career' }
];

const content = {
  built: new Date().toISOString(),
  parts: PARTS,
  chapters: chapters.map(({ file, sections, ...c }) => c),
  reference: reference.map(({ file, sections, ...r }) => r),
  glossary,
  search: [
    ...chapters.flatMap(c => c.sections.map(s => ({ t: 'ch', id: c.id, n: c.number, title: c.title, h: s.heading, slug: s.slug, x: s.text }))),
    ...reference.flatMap(r => r.sections.map(s => ({ t: 'ref', id: r.id, title: r.title, h: s.heading, slug: s.slug, x: s.text })))
  ]
};

if (warnings.length) { console.log(`\n${warnings.length} warning(s):`); warnings.forEach(w => console.log('  ⚠ ' + w)); }
const FORCE = process.argv.includes('--force');
if (errors.length) { console.error(`\n${errors.length} error(s):`); errors.forEach(e => console.error('  ✗ ' + e)); if (!FORCE) process.exit(1); console.error('  (--force: writing anyway)'); }
fs.writeFileSync(C('js/content.js'), '/* GENERATED by tools/build.js — do not edit. Edit content/ and run: node tools/build.js */\nwindow.SH_CONTENT = ' + JSON.stringify(content) + ';\n');
const tot = k => chapters.reduce((s, c) => s + c.stats[k], 0);
console.log(`\n✓ Built js/content.js: ${chapters.length} chapters, ${reference.length} reference pages, ${Object.keys(glossary).length} glossary terms, ${tot('figures')} figures, ${tot('quizzes')} quiz questions, ${tot('widgets')} widgets, ${chapters.reduce((s, c) => s + c.words, 0).toLocaleString()} words.`);

// ---- Offline app (PWA): regenerate the service worker's precache list ----
{
  const crypto = require('crypto');
  const walk = d => fs.existsSync(C(d)) ? fs.readdirSync(C(d)).flatMap(f => { const r = d + '/' + f; return fs.statSync(C(r)).isDirectory() ? walk(r) : [r]; }) : [];
  const files = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', ...walk('js'), ...walk('images'), ...walk('icons')];
  const h = crypto.createHash('sha1');
  files.filter(f => f !== './').forEach(f => h.update(f).update(fs.readFileSync(C(f))));
  const tpl = fs.readFileSync(C('tools/sw.template.js'), 'utf8');
  fs.writeFileSync(C('sw.js'), tpl.replace('__VERSION__', h.digest('hex').slice(0, 10)).replace('__FILES__', JSON.stringify(files, null, 1)));
  console.log(`✓ Wrote sw.js: ${files.length} files cached for offline use.`);
}
