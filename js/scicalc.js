/* Floating scientific calculator, available on every page.
   - Floating button (bottom-right) opens a panel; drag it by its header on wide screens,
     docked as a bottom sheet on phones.
   - Safe parser (no eval): + − × ÷ ^ ( ) ! % √, implicit multiplication (2π, 3(4+1)),
     sin cos tan asin acos atan (DEG/RAD), ln log, abs, π, e, Ans, scientific E notation.
   - "Insert" puts the result into the answer box you last tapped (Refresher, calculators). */
(function () {
  'use strict';
  var SH = window.SH || {};
  var store = SH.store || { get: function (k, d) { return d; }, set: function () {} };
  var st = store.get('calc', null) || {};
  var state = {
    hist: Array.isArray(st.hist) ? st.hist.slice(0, 30) : [],
    ans: typeof st.ans === 'number' ? st.ans : 0,
    deg: st.deg !== false,
    pos: st.pos || null,
    expr: ''
  };
  function save() { store.set('calc', { hist: state.hist, ans: state.ans, deg: state.deg, pos: state.pos }); }

  /* ---------------- Parser ---------------- */
  var FUNCS = {
    sin: function (x) { return Math.sin(toRad(x)); },
    cos: function (x) { return Math.cos(toRad(x)); },
    tan: function (x) {
      if (state.deg && Math.abs(((x % 180) + 180) % 180 - 90) < 1e-12) throw new Error('Undefined');
      return Math.tan(toRad(x));
    },
    asin: function (x) { if (x < -1 || x > 1) throw new Error('Out of range'); return fromRad(Math.asin(x)); },
    acos: function (x) { if (x < -1 || x > 1) throw new Error('Out of range'); return fromRad(Math.acos(x)); },
    atan: function (x) { return fromRad(Math.atan(x)); },
    ln: function (x) { if (x <= 0) throw new Error('Domain'); return Math.log(x); },
    log: function (x) { if (x <= 0) throw new Error('Domain'); return Math.log10(x); },
    sqrt: function (x) { if (x < 0) throw new Error('Domain'); return Math.sqrt(x); },
    abs: Math.abs
  };
  function toRad(x) { return state.deg ? x * Math.PI / 180 : x; }
  function fromRad(x) { return state.deg ? x * 180 / Math.PI : x; }

  function tokenize(src) {
    var s = src.replace(/×/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/,/g, '');
    var out = [], i = 0, m;
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if ((m = /^(\d+\.?\d*|\.\d+)(E[+-]?\d+)?/i.exec(s.slice(i)))) {
        out.push({ t: 'num', v: parseFloat(m[0]) }); i += m[0].length; continue;
      }
      if ((m = /^[a-z]+/i.exec(s.slice(i)))) {
        var w = m[0].toLowerCase(), j = 0;
        // split runs like "pie" or "2pisin" into known words
        while (j < w.length) {
          var hit = ['asin', 'acos', 'atan', 'sqrt', 'sin', 'cos', 'tan', 'abs', 'ans', 'log', 'ln', 'pi', 'e'].filter(function (k) { return w.substr(j, k.length) === k; })[0];
          if (!hit) throw new Error('Unknown “' + w.slice(j) + '”');
          out.push(FUNCS[hit] ? { t: 'fn', v: hit } : { t: 'id', v: hit });
          j += hit.length;
        }
        i += w.length; continue;
      }
      if ('+-*/^()!%'.indexOf(c) >= 0) { out.push({ t: 'op', v: c }); i++; continue; }
      throw new Error('Unexpected “' + c + '”');
    }
    return out;
  }

  function evaluate(src) {
    var toks = tokenize(src), p = 0;
    if (!toks.length) return null;
    // auto-close missing parentheses
    var depth = 0; toks.forEach(function (t) { if (t.v === '(') depth++; if (t.v === ')') depth--; });
    while (depth-- > 0) toks.push({ t: 'op', v: ')' });
    function peek() { return toks[p]; }
    function isOp(v) { var t = toks[p]; return t && t.t === 'op' && t.v === v; }
    function startsPrimary() { var t = toks[p]; return t && (t.t === 'num' || t.t === 'id' || t.t === 'fn' || (t.t === 'op' && t.v === '(')); }
    function expr() {
      var v = term();
      while (isOp('+') || isOp('-')) { var o = toks[p++].v, r = term(); v = o === '+' ? v + r : v - r; }
      return v;
    }
    function term() {
      var v = unary();
      for (;;) {
        if (isOp('*')) { p++; v *= unary(); }
        else if (isOp('/')) { p++; var d = unary(); if (d === 0) throw new Error('Divide by 0'); v /= d; }
        else if (startsPrimary()) { v *= unary(); } // implicit multiplication
        else return v;
      }
    }
    function unary() {
      if (isOp('-')) { p++; return -unary(); }
      if (isOp('+')) { p++; return unary(); }
      return power();
    }
    function power() {
      var b = postfix();
      if (isOp('^')) { p++; var e = unary(); var r = Math.pow(b, e); if (isNaN(r)) throw new Error('Domain'); return r; }
      return b;
    }
    function postfix() {
      var v = primary();
      for (;;) {
        if (isOp('!')) { p++; v = fact(v); }
        else if (isOp('%')) { p++; v = v / 100; }
        else return v;
      }
    }
    function primary() {
      var t = toks[p++];
      if (!t) throw new Error('Incomplete');
      if (t.t === 'num') return t.v;
      if (t.t === 'id') return t.v === 'pi' ? Math.PI : t.v === 'e' ? Math.E : state.ans;
      if (t.t === 'fn') {
        var arg = (isOp('(')) ? primary() : power();
        return FUNCS[t.v](arg);
      }
      if (t.v === '(') { var v = expr(); if (!isOp(')')) throw new Error('Missing )'); p++; return v; }
      throw new Error('Unexpected “' + t.v + '”');
    }
    function fact(n) {
      if (n < 0 || n !== Math.floor(n)) throw new Error('n! needs a whole number');
      if (n > 170) throw new Error('Too large');
      var r = 1; for (var i = 2; i <= n; i++) r *= i; return r;
    }
    var v = expr();
    if (p < toks.length) throw new Error('Unexpected “' + toks[p].v + '”');
    if (!isFinite(v)) throw new Error('Overflow');
    return v;
  }

  function fmt(v) {
    if (v === 0) return '0';
    var a = Math.abs(v);
    if (a >= 1e12 || a < 1e-7) return v.toExponential(6).replace(/\.?0+e/, 'e').replace('e+', 'E').replace('e', 'E');
    var s = parseFloat(v.toPrecision(12)).toString();
    return s;
  }

  /* ---------------- UI ---------------- */
  var KEYS = [
    ['sin', 'fn', 'sin('], ['cos', 'fn', 'cos('], ['tan', 'fn', 'tan('], ['π', 'fn', 'π'], ['e', 'fn', 'e'],
    ['sin⁻¹', 'fn', 'asin('], ['cos⁻¹', 'fn', 'acos('], ['tan⁻¹', 'fn', 'atan('], ['ln', 'fn', 'ln('], ['log', 'fn', 'log('],
    ['x²', 'fn', '^2'], ['xʸ', 'fn', '^'], ['√', 'fn', '√('], ['(', 'fn', '('], [')', 'fn', ')'],
    ['1/x', 'fn', '1/x'], ['|x|', 'fn', 'abs('], ['n!', 'fn', '!'], ['%', 'fn', '%'], ['EXP', 'fn', 'E'],
    ['7', 'n'], ['8', 'n'], ['9', 'n'], ['÷', 'op'], ['AC', 'clr'],
    ['4', 'n'], ['5', 'n'], ['6', 'n'], ['×', 'op'], ['⌫', 'del'],
    ['1', 'n'], ['2', 'n'], ['3', 'n'], ['−', 'op'], ['Ans', 'fn', 'Ans'],
    ['0', 'n'], ['.', 'n'], ['(−)', 'op', '−'], ['+', 'op'], ['=', 'eq']
  ];
  var LABELS = { '⌫': 'Backspace', 'AC': 'Clear all', '(−)': 'Negative', 'xʸ': 'Power', 'x²': 'Square', '√': 'Square root', 'EXP': 'Times ten to the power' };

  var fab, panel, inp, prev, histEl, insertBtn, degBtn, lastTarget = null, lastResult = null;

  function build() {
    fab = document.createElement('button');
    fab.className = 'calc-fab';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'Open scientific calculator');
    fab.title = 'Scientific calculator';
    fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="7" y="5.5" width="10" height="4" rx="1" fill="currentColor"/><g fill="currentColor"><circle cx="8.5" cy="13" r="1.2"/><circle cx="12" cy="13" r="1.2"/><circle cx="15.5" cy="13" r="1.2"/><circle cx="8.5" cy="17" r="1.2"/><circle cx="12" cy="17" r="1.2"/><circle cx="15.5" cy="17" r="1.2"/></g></svg>';
    fab.addEventListener('click', function () { toggle(true); });

    panel = document.createElement('section');
    panel.className = 'calc';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Scientific calculator');
    panel.hidden = true;
    var touch = matchMedia('(pointer: coarse)').matches;
    panel.innerHTML =
      '<header class="calc-h">' +
        '<span class="calc-grip" aria-hidden="true">⠿</span><b>Calculator</b>' +
        '<button type="button" class="calc-deg" title="Angle unit for sin/cos/tan"></button>' +
        '<button type="button" class="calc-min" aria-label="Minimize calculator" title="Minimize">▾</button>' +
        '<button type="button" class="calc-x" aria-label="Close calculator">✕</button>' +
      '</header>' +
      '<div class="calc-hist" aria-label="History"></div>' +
      '<div class="calc-screen">' +
        '<input class="calc-in" aria-label="Expression" autocomplete="off" spellcheck="false"' + (touch ? ' inputmode="none"' : '') + ' placeholder="0">' +
        '<div class="calc-prev" aria-live="polite"></div>' +
      '</div>' +
      '<button type="button" class="calc-insert" hidden></button>' +
      '<div class="calc-keys">' + KEYS.map(function (k, i) {
        return '<button type="button" data-i="' + i + '" class="k k-' + k[1] + (k[0] === '=' ? ' k-eqk' : '') + '"' +
          (LABELS[k[0]] ? ' aria-label="' + LABELS[k[0]] + '"' : '') + '>' + k[0] + '</button>';
      }).join('') + '</div>';
    document.body.appendChild(fab);
    document.body.appendChild(panel);

    inp = panel.querySelector('.calc-in');
    prev = panel.querySelector('.calc-prev');
    histEl = panel.querySelector('.calc-hist');
    insertBtn = panel.querySelector('.calc-insert');
    degBtn = panel.querySelector('.calc-deg');

    panel.querySelector('.calc-x').addEventListener('click', function () { toggle(false); });
    var minBtn = panel.querySelector('.calc-min');
    function setMin(on) {
      panel.classList.toggle('mini', on);
      minBtn.textContent = on ? '▴' : '▾';
      minBtn.setAttribute('aria-label', on ? 'Expand calculator' : 'Minimize calculator');
      document.body.classList.toggle('calc-open', !panel.hidden && isSheet() && !on);
      place();
    }
    minBtn.addEventListener('click', function () { setMin(!panel.classList.contains('mini')); });
    panel.querySelector('.calc-screen').addEventListener('click', function () { if (panel.classList.contains('mini')) setMin(false); });
    degBtn.addEventListener('click', function () { state.deg = !state.deg; save(); renderDeg(); preview(); });
    panel.querySelector('.calc-keys').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      press(KEYS[+b.dataset.i]);
    });
    // keep the on-screen keyboard closed on phones while tapping keys
    panel.querySelector('.calc-keys').addEventListener('mousedown', function (e) { e.preventDefault(); });
    inp.addEventListener('input', function () { state.expr = inp.value; preview(); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); equals(); }
      else if (e.key === 'Escape') { e.preventDefault(); toggle(false); }
    });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
    histEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-v]'); if (!b) return;
      insert(b.dataset.v);
    });
    insertBtn.addEventListener('click', insertIntoTarget);
    drag();
    renderDeg(); renderHist();

    // remember the last answer box the reader used
    document.addEventListener('focusin', function (e) {
      var t = e.target;
      if (panel.contains(t)) return;
      if (t.matches && t.matches('input[data-ans], input[inputmode="decimal"], input[inputmode="numeric"], input[type="number"]') && !t.readOnly && !t.disabled) {
        lastTarget = t; renderInsert();
      }
    });
    window.addEventListener('hashchange', function () { lastTarget = null; renderInsert(); });
    window.addEventListener('resize', place);
  }

  function renderDeg() { degBtn.textContent = state.deg ? 'DEG' : 'RAD'; degBtn.setAttribute('aria-label', 'Angle unit: ' + (state.deg ? 'degrees' : 'radians') + '. Tap to switch.'); }

  function renderHist() {
    histEl.innerHTML = state.hist.slice(0, 12).reverse().map(function (h) {
      return '<div class="calc-hr"><button type="button" class="calc-he" data-v="' + esc(h.e) + '" title="Reuse expression">' + esc(h.e) + '</button>' +
        '<button type="button" class="calc-hv" data-v="' + esc(h.r) + '" title="Insert result">= ' + esc(h.r) + '</button></div>';
    }).join('');
    histEl.scrollTop = histEl.scrollHeight;
  }

  function renderInsert() {
    if (!insertBtn) return;
    var ok = lastTarget && document.body.contains(lastTarget);
    var val = currentValue();
    insertBtn.hidden = !ok;
    insertBtn.disabled = val === null;
    insertBtn.textContent = '↳ Insert ' + (val === null ? 'result' : fmt(val)) + ' into answer box';
  }

  function currentValue() {
    try { var v = evaluate(inp.value); return v === null ? lastResult : v; } catch (e) { return null; }
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function insert(text) {
    var s = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
    var e = inp.selectionEnd != null ? inp.selectionEnd : inp.value.length;
    // after "=", typing a number starts fresh; typing an operator continues from Ans
    if (inp.dataset.done) {
      delete inp.dataset.done;
      if (/^[\d.(√πeAsclta]/.test(text) && text !== 'E') { inp.value = ''; s = e = 0; }
      else { s = e = inp.value.length; }
    }
    if (text === '1/x') { var cur = inp.value; inp.value = '1/(' + (cur || '0') + ')'; s = e = inp.value.length; text = ''; }
    inp.value = inp.value.slice(0, s) + text + inp.value.slice(e);
    var c = s + text.length;
    try { inp.setSelectionRange(c, c); } catch (x) {}
    state.expr = inp.value; preview();
  }

  function press(k) {
    var label = k[0], kind = k[1];
    if (kind === 'clr') { inp.value = ''; delete inp.dataset.done; preview(); return; }
    if (kind === 'del') {
      delete inp.dataset.done;
      var s = inp.selectionStart, e = inp.selectionEnd;
      if (s !== e) inp.value = inp.value.slice(0, s) + inp.value.slice(e);
      else if (s > 0) {
        // delete whole function names like "sin(" at once
        var before = inp.value.slice(0, s), m = /(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|abs\(|log\(|ln\(|√\(|Ans)$/.exec(before);
        var n = m ? m[0].length : 1;
        inp.value = before.slice(0, -n) + inp.value.slice(s); s -= n;
      }
      try { inp.setSelectionRange(s, s); } catch (x) {}
      preview(); return;
    }
    if (kind === 'eq') { equals(); return; }
    insert(k[2] != null ? k[2] : label);
  }

  function preview() {
    var v = null, err = null;
    try { v = evaluate(inp.value); } catch (e) { err = e.message; }
    prev.classList.toggle('err', false);
    if (v === null && !err) prev.textContent = '';
    else if (err) prev.textContent = '';
    else prev.textContent = '= ' + fmt(v);
    renderInsert();
  }

  function equals() {
    var src = inp.value.trim();
    if (!src) return;
    try {
      var v = evaluate(src);
      if (v === null) return;
      var r = fmt(v);
      state.ans = v; lastResult = v;
      state.hist.unshift({ e: src, r: r });
      state.hist = state.hist.slice(0, 30);
      save(); renderHist();
      inp.value = r; inp.dataset.done = '1';
      prev.textContent = '';
      try { inp.setSelectionRange(r.length, r.length); } catch (x) {}
      renderInsert();
    } catch (e) {
      prev.textContent = e.message;
      prev.classList.add('err');
    }
  }

  function insertIntoTarget() {
    var v = currentValue();
    if (v === null || !lastTarget || !document.body.contains(lastTarget)) return;
    var out = parseFloat(v.toPrecision(10)).toString();
    var setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(lastTarget, out);
    lastTarget.dispatchEvent(new Event('input', { bubbles: true }));
    lastTarget.dispatchEvent(new Event('change', { bubbles: true }));
    lastTarget.classList.add('calc-flash');
    setTimeout(function () { lastTarget && lastTarget.classList.remove('calc-flash'); }, 700);
    if (isSheet()) toggle(false);
  }

  function isSheet() { return window.innerWidth < 640; }

  function toggle(open) {
    panel.hidden = !open;
    fab.hidden = open;
    document.body.classList.toggle('calc-open', open && isSheet() && !panel.classList.contains('mini'));
    if (open) {
      place(); renderInsert();
      if (!matchMedia('(pointer: coarse)').matches) inp.focus();
    } else {
      fab.focus({ preventScroll: true });
    }
  }

  function place() {
    if (!panel || panel.hidden) return;
    if (isSheet()) { panel.style.left = panel.style.top = ''; return; }
    var w = panel.offsetWidth, h = panel.offsetHeight;
    var x = state.pos ? state.pos.x : window.innerWidth - w - 24;
    var y = state.pos ? state.pos.y : window.innerHeight - h - 24;
    x = Math.max(8, Math.min(x, window.innerWidth - w - 8));
    y = Math.max(64, Math.min(y, window.innerHeight - h - 8));
    panel.style.left = x + 'px'; panel.style.top = y + 'px';
  }

  function drag() {
    var h = panel.querySelector('.calc-h'), sx, sy, ox, oy, on = false;
    h.addEventListener('pointerdown', function (e) {
      if (isSheet() || e.target.closest('button')) return;
      on = true; sx = e.clientX; sy = e.clientY; ox = panel.offsetLeft; oy = panel.offsetTop;
      h.setPointerCapture(e.pointerId);
    });
    h.addEventListener('pointermove', function (e) {
      if (!on) return;
      state.pos = { x: ox + e.clientX - sx, y: oy + e.clientY - sy };
      place();
    });
    h.addEventListener('pointerup', function () { if (on) { on = false; save(); } });
  }

  // expose for testing and for other pages
  SH.calc = { evaluate: evaluate, format: fmt, open: function () { toggle(true); } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
