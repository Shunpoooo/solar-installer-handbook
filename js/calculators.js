/* The Solar Installer's Handbook: chapter calculator widgets.
   Registers SH.widgets['ohms-law' | 'series-parallel' | 'string-sizing' | 'ampacity' | 'voltage-drop' | 'busbar-120'].
   Plain ES2019, classic script (works from file://). Colors come only from css/app.css variables.
   Code references are to NFPA 70 (NEC) 2023 unless noted. Always check the edition your AHJ enforces. */
(function () {
  'use strict';
  var SH = window.SH = window.SH || {};
  SH.widgets = SH.widgets || {};

  /* ---------- shared data (verified against NEC 2023 tables) ---------- */
  // Table 310.16, copper, [75 °C, 90 °C] allowable ampacity
  var CU = [
    ['14', 20, 25], ['12', 25, 30], ['10', 35, 40], ['8', 50, 55], ['6', 65, 75], ['4', 85, 95],
    ['3', 100, 115], ['2', 115, 130], ['1', 130, 145], ['1/0', 150, 170], ['2/0', 175, 195]
  ];
  // 240.4(D) small-conductor OCPD limits, copper
  var SMALL = { '14': 15, '12': 20, '10': 30 };
  // Chapter 9 Table 8, DC resistance at 75 °C, uncoated copper, ohms per 1000 ft.
  // 14–8 AWG list solid and stranded values; 6 AWG and larger are stranded only.
  var R_SOLID = { '14': 3.07, '12': 1.93, '10': 1.21, '8': 0.764 };
  var R_STR = { '14': 3.14, '12': 1.98, '10': 1.24, '8': 0.778, '6': 0.491, '4': 0.308, '3': 0.245, '2': 0.194, '1': 0.154, '1/0': 0.122, '2/0': 0.0967 };
  var AWGS = ['14', '12', '10', '8', '6', '4', '3', '2', '1', '1/0', '2/0'];
  // Table 310.15(B)(1)(1) ambient correction, 90 °C conductor column, based on 30 °C: [max °C of range, factor]
  var TCORR90 = [[10, 1.15], [15, 1.12], [20, 1.08], [25, 1.04], [30, 1.00], [35, 0.96], [40, 0.91], [45, 0.87], [50, 0.82],
    [55, 0.76], [60, 0.71], [65, 0.65], [70, 0.58], [75, 0.50], [80, 0.41], [85, 0.29]];
  // 310.15(C)(1) adjustment for more than three current-carrying conductors: [max count, factor]
  var FILL = [[3, 1], [6, 0.8], [9, 0.7], [20, 0.5], [30, 0.45], [40, 0.4], [Infinity, 0.35]];
  // 240.6(A) standard ampere ratings (fuses and inverse-time breakers)
  var STD = [15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400, 450, 500,
    600, 700, 800, 1000, 1200, 1600, 2000, 2500, 3000, 4000, 5000, 6000];

  function tempFactor90(t) {
    var c = Math.ceil(t);
    for (var i = 0; i < TCORR90.length; i++) if (c <= TCORR90[i][0]) return { f: TCORR90[i][1], lo: i ? TCORR90[i - 1][0] + 1 : null, hi: TCORR90[i][0] };
    return null;
  }
  function fillFactor(n) {
    for (var i = 0; i < FILL.length; i++) if (n <= FILL[i][0]) return FILL[i][1];
    return 0.35;
  }
  function stdUp(a) { for (var i = 0; i < STD.length; i++) if (STD[i] >= a - 1e-9) return STD[i]; return null; }
  function stdDown(a) { var r = null; for (var i = 0; i < STD.length; i++) if (STD[i] <= a + 1e-9) r = STD[i]; return r; }

  /* expose tables for the Refresher (read-only use) */
  SH.solarData = { CU: CU, SMALL: SMALL, R_SOLID: R_SOLID, R_STR: R_STR, AWGS: AWGS, TCORR90: TCORR90, FILL: FILL, STD: STD,
    tempFactor90: tempFactor90, fillFactor: fillFactor, stdUp: stdUp, stdDown: stdDown };

  /* ---------- helpers ---------- */
  function num(s) {
    if (s === undefined || s === null) return NaN;
    s = String(s).trim().replace(/\u2212/g, '-').replace(/,/g, '');
    if (s === '') return NaN;
    return Number(s);
  }
  function ok(x) { return typeof x === 'number' && isFinite(x); }
  // format: up to d decimals, trailing zeros trimmed; minus sign shown as a true minus
  function f(x, d) {
    if (!ok(x)) return '—';
    if (d === undefined) d = 2;
    var s = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '\u2212');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function c(t) { return '<span class="c">// ' + t + '</span>'; }
  function badge(good, text) { return '<div class="' + (good ? 'ok-badge' : 'bad-badge') + '">' + (good ? '✓ ' : '✕ ') + text + '</div>'; }
  function warnBadge(text) { return '<div class="shw-warn">⚠ ' + text + '</div>'; }

  var cssDone = false;
  function injectCSS() {
    if (cssDone || document.getElementById('sh-calc-css')) { cssDone = true; return; }
    cssDone = true;
    var st = document.createElement('style');
    st.id = 'sh-calc-css';
    st.textContent = [
      '.widget.shw .win .shw-row{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}',
      '.widget.shw .lbl{font-size:12.5px;color:var(--ink2);margin-bottom:2px}',
      '.widget.shw .big{word-break:break-word}',
      '.widget.shw .shw-sub{font-size:13px;color:var(--ink2);margin-top:4px}',
      '.widget.shw .shw-res{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}',
      '.widget.shw .shw-res div{border:1px solid var(--rule);border-radius:10px;background:var(--card);padding:8px 10px}',
      '.widget.shw .shw-res small{display:block;font-size:11.5px;color:var(--ink2)}',
      '.widget.shw .shw-res b{font-size:20px;color:var(--heading);font-variant-numeric:tabular-nums}',
      '.widget.shw .shw-res b.solved{color:var(--sun-ink)}',
      '.widget.shw details{margin-top:6px;border-top:1px dashed var(--rule);padding-top:8px}',
      '.widget.shw summary{font-size:13px;color:var(--navy);cursor:pointer;font-weight:600;margin-bottom:8px}',
      '.widget.shw .shw-note{font-size:12.5px;color:var(--ink2);line-height:1.5;margin-top:10px}',
      '.widget.shw .shw-warn{display:inline-flex;gap:6px;align-items:center;font-size:13px;font-weight:600;color:var(--amber);background:var(--amber-soft);padding:4px 10px;border-radius:999px;margin-top:10px}',
      '.widget.shw .ok-badge,.widget.shw .bad-badge,.widget.shw .shw-warn{margin-right:6px;line-height:1.4}',
      '.widget.shw .steps b{font-weight:700}',
      '.widget.shw .inp input::placeholder{color:var(--ink2);opacity:.7}',
      '@media (max-width:520px){.widget.shw .win .shw-row{grid-template-columns:1fr}.widget.shw .shw-res b{font-size:17px}.widget.shw .big{font-size:32px}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* Build a widget shell.
     spec = {title, fields:[{k,label,unit,val,placeholder,options:[[v,label]],group:'adv',half:true}], advTitle, compute(v) -> html}
     opts: presets (strings) keyed by field k (or aliases in spec.alias). */
  function build(el, opts, spec) {
    injectCSS();
    opts = opts || {};
    el.classList.add('widget', 'shw');
    var alias = spec.alias || {};
    function preset(k) {
      if (opts[k] !== undefined) return opts[k];
      for (var a in alias) if (alias[a] === k && opts[a] !== undefined) return opts[a];
      return undefined;
    }
    function fieldHTML(fd) {
      var id = 'shw-' + Math.random().toString(36).slice(2, 8) + '-' + fd.k;
      var v = preset(fd.k);
      if (v === undefined) v = fd.val === undefined ? '' : fd.val;
      var ctl;
      if (fd.options) {
        ctl = '<select id="' + id + '" data-k="' + fd.k + '">' + fd.options.map(function (o) {
          return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
        }).join('') + '</select>';
      } else {
        ctl = '<input id="' + id + '" data-k="' + fd.k + '" inputmode="decimal" autocomplete="off" value="' + esc(String(v).replace('-', '\u2212')) + '"' +
          (fd.placeholder ? ' placeholder="' + esc(fd.placeholder) + '"' : '') + '>';
      }
      return '<div class="field"><label for="' + id + '">' + fd.label + '</label><div class="inp">' + ctl +
        (fd.unit ? '<span class="u">' + fd.unit + '</span>' : '') + '</div></div>';
    }
    function group(list) {
      var out = '', i = 0;
      while (i < list.length) {
        if (list[i].half && list[i + 1] && list[i + 1].half) { out += '<div class="shw-row">' + fieldHTML(list[i]) + fieldHTML(list[i + 1]) + '</div>'; i += 2; }
        else { out += fieldHTML(list[i]); i++; }
      }
      return out;
    }
    var main = spec.fields.filter(function (x) { return x.group !== 'adv'; });
    var adv = spec.fields.filter(function (x) { return x.group === 'adv'; });
    var advOpen = adv.some(function (x) { return preset(x.k) !== undefined; }) || spec.advOpen;
    el.innerHTML = '<header><span>⚡ ' + spec.title + '</span><small>Try it: change any value</small></header>' +
      '<div class="wbody"><div class="win">' + group(main) +
      (adv.length ? '<details' + (advOpen ? ' open' : '') + '><summary>' + (spec.advTitle || 'More options') + '</summary>' + group(adv) + '</details>' : '') +
      '</div><div class="wout" aria-live="polite"></div></div>';
    var out = el.querySelector('.wout');
    var order = [];
    function read() {
      var v = {};
      el.querySelectorAll('[data-k]').forEach(function (inp) {
        v[inp.getAttribute('data-k')] = inp.tagName === 'SELECT' ? inp.value : num(inp.value);
        v['_raw_' + inp.getAttribute('data-k')] = inp.value;
      });
      v._order = order;
      return v;
    }
    function run() {
      var html;
      try { html = spec.compute(read()); } catch (e) { html = '<div class="lbl">Check the inputs.</div>'; }
      out.innerHTML = html;
    }
    el.addEventListener('input', function (e) {
      var k = e.target && e.target.getAttribute && e.target.getAttribute('data-k');
      if (k) { order = order.filter(function (x) { return x !== k; }); order.push(k); }
      run();
    });
    el.addEventListener('change', run);
    run();
  }

  /* ======================= ohms-law ======================= */
  SH.widgets['ohms-law'] = function (el, opts) {
    var names = { V: ['Voltage', 'V'], I: ['Current', 'A'], R: ['Resistance', 'Ω'], P: ['Power', 'W'] };
    build(el, opts, {
      title: "Ohm's Law & Power",
      alias: { v: 'V', i: 'I', r: 'R', p: 'P' },
      fields: [
        { k: 'V', label: 'Voltage V', unit: 'V', val: '240', half: true },
        { k: 'I', label: 'Current I', unit: 'A', val: '20', half: true },
        { k: 'R', label: 'Resistance R', unit: 'Ω', val: '', placeholder: 'solve', half: true },
        { k: 'P', label: 'Power P', unit: 'W', val: '', placeholder: 'solve', half: true }
      ],
      compute: function (v) {
        var keys = ['V', 'I', 'R', 'P'];
        var filled = keys.filter(function (k) { return ok(v[k]); });
        if (filled.length < 2) return '<div class="lbl">Enter any two values</div><div class="big">—</div><div class="shw-note">Fill in any two of V, I, R and P and the other two are solved.</div>';
        // use the two most recently edited filled fields, else the first two filled
        var recent = v._order.filter(function (k) { return ok(v[k]); });
        var pair = recent.slice(-2);
        filled.forEach(function (k) { if (pair.length < 2 && pair.indexOf(k) < 0) pair.push(k); });
        var has = function (k) { return pair.indexOf(k) >= 0; };
        var V = has('V') ? v.V : NaN, I = has('I') ? v.I : NaN, R = has('R') ? v.R : NaN, P = has('P') ? v.P : NaN;
        var s = [];
        if (has('V') && has('I')) { R = V / I; P = V * I; s.push(c('R = V ÷ I'), 'R = ' + f(V) + ' ÷ ' + f(I) + ' = <b>' + f(R, 3) + ' Ω</b>', c('P = V × I'), 'P = ' + f(V) + ' × ' + f(I) + ' = <b>' + f(P) + ' W</b>'); }
        else if (has('V') && has('R')) { I = V / R; P = V * V / R; s.push(c('I = V ÷ R'), 'I = ' + f(V) + ' ÷ ' + f(R, 3) + ' = <b>' + f(I, 3) + ' A</b>', c('P = V² ÷ R'), 'P = ' + f(V) + '² ÷ ' + f(R, 3) + ' = <b>' + f(P) + ' W</b>'); }
        else if (has('V') && has('P')) { I = P / V; R = V * V / P; s.push(c('I = P ÷ V'), 'I = ' + f(P) + ' ÷ ' + f(V) + ' = <b>' + f(I, 3) + ' A</b>', c('R = V² ÷ P'), 'R = ' + f(V) + '² ÷ ' + f(P) + ' = <b>' + f(R, 3) + ' Ω</b>'); }
        else if (has('I') && has('R')) { V = I * R; P = I * I * R; s.push(c('V = I × R'), 'V = ' + f(I, 3) + ' × ' + f(R, 3) + ' = <b>' + f(V) + ' V</b>', c('P = I² × R'), 'P = ' + f(I, 3) + '² × ' + f(R, 3) + ' = <b>' + f(P) + ' W</b>'); }
        else if (has('I') && has('P')) { V = P / I; R = P / (I * I); s.push(c('V = P ÷ I'), 'V = ' + f(P) + ' ÷ ' + f(I, 3) + ' = <b>' + f(V) + ' V</b>', c('R = P ÷ I²'), 'R = ' + f(P) + ' ÷ ' + f(I, 3) + '² = <b>' + f(R, 3) + ' Ω</b>'); }
        else { V = Math.sqrt(P * R); I = Math.sqrt(P / R); s.push(c('V = √(P × R)'), 'V = √(' + f(P) + ' × ' + f(R, 3) + ') = <b>' + f(V) + ' V</b>', c('I = √(P ÷ R)'), 'I = √(' + f(P) + ' ÷ ' + f(R, 3) + ') = <b>' + f(I, 3) + ' A</b>'); }
        var vals = { V: V, I: I, R: R, P: P };
        if (!keys.every(function (k) { return ok(vals[k]); })) return '<div class="lbl">Check the inputs</div><div class="big">—</div><div class="shw-note">Values must be non-zero numbers (no dividing by zero, no square roots of negatives).</div>';
        var unused = filled.filter(function (k) { return !has(k); });
        var res = '<div class="shw-res">' + keys.map(function (k) {
          return '<div><small>' + names[k][0] + (has(k) ? ' (given)' : ' (solved)') + '</small><b' + (has(k) ? '' : ' class="solved"') + '>' + f(vals[k], k === 'R' || k === 'I' ? 3 : 2) + '</b> ' + names[k][1] + '</div>';
        }).join('') + '</div>';
        return '<div class="lbl">Solved from ' + names[pair[0]][0].toLowerCase() + ' and ' + names[pair[1]][0].toLowerCase() + '</div>' + res +
          '<div class="steps">' + s.join('\n') + '</div>' +
          (unused.length ? '<div class="shw-note">Using the two values you changed most recently. Clear ' + unused.join(', ') + ' to avoid confusion.</div>' : '');
      }
    });
  };

  /* ======================= series-parallel ======================= */
  SH.widgets['series-parallel'] = function (el, opts) {
    opts = Object.assign({}, opts || {});
    // presets often give only Voc/Isc: derive typical Vmp (~84% of Voc) and Imp (~95% of Isc) so they stay consistent
    if (opts.voc !== undefined && opts.vmp === undefined && num(opts.voc) > 0) opts.vmp = String(Math.round(num(opts.voc) * 0.84 * 10) / 10);
    if (opts.isc !== undefined && opts.imp === undefined && num(opts.isc) > 0) opts.imp = String(Math.round(num(opts.isc) * 0.95 * 100) / 100);
    build(el, opts, {
      title: 'Series & Parallel Calculator',
      fields: [
        { k: 'n', label: 'Modules per string (series)', unit: 'modules', val: '10', half: true },
        { k: 'strings', label: 'Strings in parallel', unit: 'strings', val: '2', half: true },
        { k: 'voc', label: 'Module Voc', unit: 'V', val: '49.5', half: true },
        { k: 'vmp', label: 'Module Vmp', unit: 'V', val: '41.6', half: true },
        { k: 'isc', label: 'Module Isc', unit: 'A', val: '13.9', half: true },
        { k: 'imp', label: 'Module Imp', unit: 'A', val: '13.2', half: true }
      ],
      compute: function (v) {
        var n = Math.round(v.n), s = Math.round(v.strings);
        if (!(n >= 1 && s >= 1 && v.voc > 0 && v.isc > 0)) return '<div class="lbl">Check the inputs</div><div class="big">—</div>';
        var hasMp = v.vmp > 0 && v.imp > 0;
        var sVoc = n * v.voc, sVmp = n * v.vmp, aIsc = s * v.isc, aImp = s * v.imp, P = sVmp * aImp;
        var st = [c('series: voltages add, current stays the same'),
          'string Voc = ' + n + ' × ' + f(v.voc) + ' = <b>' + f(sVoc, 1) + ' V</b>'];
        if (hasMp) st.push('string Vmp = ' + n + ' × ' + f(v.vmp) + ' = <b>' + f(sVmp, 1) + ' V</b>');
        st.push(c('parallel: currents add, voltage stays the same'),
          'array Isc = ' + s + ' × ' + f(v.isc) + ' = <b>' + f(aIsc) + ' A</b>');
        if (hasMp) st.push('array Imp = ' + s + ' × ' + f(v.imp) + ' = <b>' + f(aImp) + ' A</b>',
          c('power at STC = Vmp × Imp'), 'P = ' + f(sVmp, 1) + ' × ' + f(aImp) + ' = <b>' + f(P, 0) + ' W</b>');
        var big = hasMp ? f(P / 1000, 2) + ' <small>kW at STC</small>' : f(sVoc, 1) + ' <small>V string Voc</small>';
        return '<div class="lbl">' + n + ' in series × ' + s + ' in parallel = ' + (n * s) + ' modules</div><div class="big">' + big + '</div>' +
          '<div class="shw-res" style="margin-top:10px"><div><small>String / array voltage (Voc)</small><b>' + f(sVoc, 1) + '</b> V</div><div><small>Array current (Isc)</small><b>' + f(aIsc, 2) + '</b> A</div></div>' +
          '<div class="steps">' + st.join('\n') + '</div>' +
          '<div class="shw-note">STC values (25 °C cell, 1000 W/m²). Cold weather raises Voc: size strings with the String Sizing calculator (NEC 690.7).</div>';
      }
    });
  };

  /* ======================= string-sizing ======================= */
  SH.widgets['string-sizing'] = function (el, opts) {
    build(el, opts, {
      title: 'String Sizing Calculator',
      alias: { pcoeff: 'cvmp', mppt: 'vmin', thigh: 'thot' },
      advTitle: 'Also check the minimum string length (optional)',
      fields: [
        { k: 'voc', label: 'Module Voc (STC)', unit: 'V', val: '49.5' },
        { k: 'coeff', label: 'Temp. coefficient of Voc', unit: '%/°C', val: '-0.27' },
        { k: 'tmin', label: 'Lowest expected ambient (ASHRAE extreme min.)', unit: '°C', val: '-10' },
        { k: 'vmax', label: 'Inverter max DC input', unit: 'V', val: '600' },
        { k: 'vmp', label: 'Module Vmp (STC)', unit: 'V', val: '', placeholder: 'e.g. 41.6', group: 'adv', half: true },
        { k: 'cvmp', label: 'Temp. coeff. of Pmax or Vmp', unit: '%/°C', val: '', placeholder: 'e.g. −0.34', group: 'adv', half: true },
        { k: 'thot', label: 'Hottest expected cell temp.', unit: '°C', val: '', placeholder: 'e.g. 70', group: 'adv', half: true },
        { k: 'vmin', label: 'Inverter MPPT min voltage', unit: 'V', val: '', placeholder: 'e.g. 200', group: 'adv', half: true }
      ],
      compute: function (v) {
        if (!(v.voc > 0 && ok(v.coeff) && ok(v.tmin) && v.vmax > 0)) return '<div class="lbl">Check the inputs</div><div class="big">—</div>';
        var b = v.coeff / 100, dT = v.tmin - 25, k = 1 + b * dT, vc = v.voc * k;
        var max = Math.floor(v.vmax / vc + 1e-9);
        var st = [c('ΔT from STC (25 °C)'), 'ΔT = ' + f(v.tmin, 1) + ' − 25 = ' + f(dT, 1) + ' °C',
          c('corrected Voc'),
          f(v.voc) + ' × (1 + (' + f(b, 5) + ' × ' + f(dT, 1) + '))',
          '= ' + f(v.voc) + ' × ' + f(k, 4) + ' = <b>' + f(vc) + ' V</b>',
          c('divide into inverter limit'),
          f(v.vmax, 1) + ' ÷ ' + f(vc) + ' = ' + f(v.vmax / vc) + ' → <b>round down</b>'];
        var html = '';
        var notes = [];
        if (v.coeff > 0) notes.push('A Voc temperature coefficient is normally negative. Check the sign on the datasheet.');
        if (v.tmin > 25) notes.push('The lowest expected temperature is above 25 °C, so no cold correction applies.');
        var maxOk = max >= 1;
        var badges = maxOk ? badge(true, max + ' × ' + f(vc) + ' = ' + f(max * vc, 0) + ' V, under ' + f(v.vmax, 0) + ' V') : badge(false, 'Even one module exceeds the inverter limit');
        // optional minimum
        var hasMin = v.vmp > 0 && ok(v.cvmp) && ok(v.thot) && v.vmin > 0;
        var anyMin = ['vmp', 'cvmp', 'thot', 'vmin'].some(function (q) { return ok(v[q]); });
        var minLine = '';
        if (hasMin) {
          var bh = v.cvmp / 100, dTh = v.thot - 25, kh = 1 + bh * dTh, vh = v.vmp * kh;
          var min = Math.ceil(v.vmin / vh - 1e-9);
          st.push(c('minimum: hot Vmp'), f(v.vmp) + ' × (1 + (' + f(bh, 5) + ' × ' + f(dTh, 1) + '))',
            '= ' + f(v.vmp) + ' × ' + f(kh, 4) + ' = <b>' + f(vh) + ' V</b>',
            c('divide into MPPT minimum'), f(v.vmin, 1) + ' ÷ ' + f(vh) + ' = ' + f(v.vmin / vh) + ' → <b>round up</b>');
          minLine = '<div class="shw-sub">Minimum: <b>' + min + '</b> modules (' + min + ' × ' + f(vh) + ' = ' + f(min * vh, 0) + ' V hot)</div>';
          badges += (min <= max ? badge(true, 'Any string from ' + min + ' to ' + max + ' modules works') : badge(false, 'No string length fits: minimum ' + min + ' > maximum ' + max));
        } else if (anyMin) {
          notes.push('Fill in all four optional fields to get the minimum string length.');
        }
        html = '<div class="lbl">Maximum modules in series</div><div class="big">' + (maxOk ? max : 0) + ' <small>modules</small></div>' + minLine +
          '<div class="steps">' + st.join('\n') + '</div>' + badges +
          '<div class="shw-note">NEC 690.7(A): use the lowest expected ambient temperature with the manufacturer\'s coefficient. ' +
          (hasMin ? 'The minimum check is design practice (stay inside the MPPT window on the hottest day), not an NEC rule. ' : '') +
          notes.join(' ') + '</div>';
        return html;
      }
    });
  };

  /* ======================= ampacity ======================= */
  SH.widgets['ampacity'] = function (el, opts) {
    build(el, opts, {
      title: 'Conductor Ampacity (690.8)',
      alias: { ccc: 'conductors', ambient: 'temp' },
      advTitle: 'Temperature & conduit-fill corrections',
      advOpen: false,
      fields: [
        { k: 'isc', label: 'Isc per string (module Isc)', unit: 'A', val: '13.9', half: true },
        { k: 'strings', label: 'Strings in parallel', unit: 'strings', val: '2', half: true },
        { k: 'temp', label: 'Ambient temperature', unit: '°C', val: '30', group: 'adv', half: true },
        { k: 'conductors', label: 'Current-carrying conductors in the raceway', unit: 'wires', val: '2', group: 'adv', half: true }
      ],
      compute: function (v) {
        var s = Math.round(v.strings);
        if (!(v.isc > 0 && s >= 1)) return '<div class="lbl">Check the inputs</div><div class="big">—</div>';
        var t = ok(v.temp) ? v.temp : 30, ncc = ok(v.conductors) ? Math.max(1, Math.round(v.conductors)) : 2;
        var sum = v.isc * s, imax = sum * 1.25, need75 = imax * 1.25;
        var tf = tempFactor90(t);
        var ff = fillFactor(ncc);
        var st = [c('690.8(A)(1): maximum circuit current'),
          (s > 1 ? f(v.isc) + ' × ' + s + ' = ' + f(sum) + ' A\n' : '') + f(sum) + ' × 1.25 = <b>' + f(imax) + ' A</b>',
          c('690.8(B)(1): 125% for continuous current'),
          f(imax) + ' × 1.25 = <b>' + f(need75) + ' A</b>'];
        if (!tf) {
          return '<div class="lbl">Minimum conductor ampacity</div><div class="big">' + f(need75) + ' <small>A</small></div><div class="steps">' + st.join('\n') + '</div>' +
            badge(false, 'Ambient above 85 °C: no 90 °C correction factor exists') ;
        }
        st.push(c('690.8(B)(2): corrected 90 °C ampacity ≥ ' + f(imax) + ' A'),
          'temp factor (' + f(t, 1) + ' °C, 90 °C col.) = ' + f(tf.f, 2),
          'fill factor (' + ncc + ' wires) = ' + Math.round(ff * 100) + '%');
        // smallest copper conductor that passes both checks
        var pick = null;
        for (var i = 0; i < CU.length; i++) {
          var a75 = CU[i][1], a90c = CU[i][2] * tf.f * ff;
          if (a75 >= need75 - 1e-9 && a90c >= imax - 1e-9) { pick = CU[i]; break; }
        }
        var html;
        if (pick) {
          var a90 = pick[2] * tf.f * ff;
          st.push(c('smallest Cu (Table 310.16) passing both'),
            pick[0] + ' AWG: 75 °C ' + pick[1] + ' A ≥ ' + f(need75) + ' A',
            pick[0] + ' AWG: ' + pick[2] + ' × ' + f(tf.f, 2) + ' × ' + f(ff, 2) + ' = ' + f(a90, 1) + ' A ≥ ' + f(imax) + ' A');
          var ocpd = stdUp(need75);
          var extra = '';
          if (SMALL[pick[0]] && ocpd > SMALL[pick[0]]) {
            var nxt = null;
            for (var j = i; j < CU.length; j++) if (!SMALL[CU[j][0]] || SMALL[CU[j][0]] >= ocpd) { nxt = CU[j][0]; break; }
            extra = warnBadge('If this circuit has a ' + ocpd + ' A fuse, 240.4(D) limits ' + pick[0] + ' AWG to ' + SMALL[pick[0]] + ' A: use ' + nxt + ' AWG');
          }
          html = '<div class="lbl">Smallest copper conductor (90 °C insulation, 75 °C terminals)</div><div class="big">' + pick[0] + ' <small>AWG Cu</small></div>' +
            '<div class="shw-sub">Max current <b>' + f(imax) + ' A</b> · minimum ampacity <b>' + f(need75) + ' A</b>' + (ocpd ? ' · OCPD if required ≥ <b>' + ocpd + ' A</b>' : '') + '</div>' +
            '<div class="steps">' + st.join('\n') + '</div>' + badge(true, pick[0] + ' AWG passes 690.8(B)(1) and (B)(2)') + extra;
        } else {
          html = '<div class="lbl">Minimum conductor ampacity</div><div class="big">' + f(need75) + ' <small>A</small></div>' +
            '<div class="steps">' + st.join('\n') + '</div>' + badge(false, 'Larger than 2/0 AWG: check Table 310.16 or use parallel runs');
        }
        return html + '<div class="shw-note">Assumes copper with 90 °C insulation (PV wire, USE-2, THWN-2) landing on 75 °C terminals (110.14(C)). Use the ambient where the conductor runs; check 310.15(B)(2) for raceways on rooftops. The OCPD shown is the next standard size (240.6(A)) at or above 125% of Imax (690.9(B)); many single-string circuits need no fuse (690.9(A)). 240.4(D) caps 14/12/10 AWG copper at 15/20/30 A of protection.</div>';
      }
    });
  };

  /* ======================= voltage-drop ======================= */
  SH.widgets['voltage-drop'] = function (el, opts) {
    var opt = AWGS.map(function (a) { return [a, a + ' AWG']; });
    build(el, opts, {
      title: 'Voltage Drop Calculator',
      fields: [
        { k: 'amps', label: 'Current', unit: 'A', val: '13.2', half: true },
        { k: 'length', label: 'One-way length', unit: 'ft', val: '120', half: true },
        { k: 'volts', label: 'Circuit voltage', unit: 'V', val: '400', half: true },
        { k: 'awg', label: 'Copper conductor', options: opt, val: '10', half: true },
        { k: 'strand', label: 'Construction (Ch. 9 Table 8)', options: [['solid', 'Solid (14–8 AWG)'], ['stranded', 'Stranded']], val: 'stranded' }
      ],
      compute: function (v) {
        if (!(v.amps > 0 && v.length > 0 && v.volts > 0)) return '<div class="lbl">Check the inputs</div><div class="big">—</div>';
        var awg = String(v.awg).replace(/\s*AWG/i, '');
        if (!R_STR[awg]) awg = '10';
        var tbl = v.strand === 'stranded' ? R_STR : R_SOLID;
        function rOf(a) { return tbl[a] || R_STR[a]; }
        var R = rOf(awg);
        var vd = 2 * v.length * v.amps * R / 1000, pct = vd / v.volts * 100;
        var st = [c('Ch. 9 Table 8: ' + awg + ' AWG Cu = ' + R + ' Ω/1000 ft'),
          c('VD = 2 × L × I × R ÷ 1000'),
          '2 × ' + f(v.length, 1) + ' × ' + f(v.amps) + ' × ' + R + ' ÷ 1000',
          '= <b>' + f(vd) + ' V</b>',
          c('percent = VD ÷ V × 100'),
          f(vd) + ' ÷ ' + f(v.volts, 1) + ' × 100 = <b>' + f(pct) + '%</b>'];
        var b;
        if (pct <= 2) b = badge(true, f(pct) + '% is within a 2% design target');
        else if (pct <= 3) b = warnBadge(f(pct) + '%: above 2%, within 3%');
        else b = badge(false, f(pct) + '% exceeds the common 3% design target');
        // suggestions
        function smallest(limit) {
          for (var i = 0; i < AWGS.length; i++) { var p = 2 * v.length * v.amps * rOf(AWGS[i]) / 1000 / v.volts * 100; if (p <= limit) return AWGS[i]; }
          return null;
        }
        var s2 = smallest(2), s3 = smallest(3);
        var sug = 'Smallest copper size for ≤ 2%: <b>' + (s2 ? s2 + ' AWG' : 'larger than 2/0') + '</b> · for ≤ 3%: <b>' + (s3 ? s3 + ' AWG' : 'larger than 2/0') + '</b>';
        return '<div class="lbl">Voltage drop</div><div class="big">' + f(pct) + '<small>%</small> <small>(' + f(vd) + ' V)</small></div>' +
          '<div class="steps">' + st.join('\n') + '</div>' + b +
          '<div class="shw-note">' + sug + '. The 2% / 3% targets are design guidance (NEC informational notes and common practice), not enforceable code rules. ' +
          'Voltage drop never replaces the ampacity check (690.8). Resistance is at 75 °C; stranded values are slightly higher than solid.</div>';
      }
    });
  };

  /* ======================= busbar-120 ======================= */
  SH.widgets['busbar-120'] = function (el, opts) {
    build(el, opts, {
      title: '120% Busbar Rule (705.12)',
      alias: { inv: 'inverter' },
      fields: [
        { k: 'bus', label: 'Busbar rating', unit: 'A', val: '200', half: true },
        { k: 'main', label: 'Main breaker', unit: 'A', val: '200', half: true },
        { k: 'inverter', label: 'Inverter max continuous output current', unit: 'A', val: '32' }
      ],
      compute: function (v) {
        if (!(v.bus > 0 && v.main > 0 && v.inverter >= 0)) return '<div class="lbl">Check the inputs</div><div class="big">—</div>';
        var lim = 1.2 * v.bus, pv = 1.25 * v.inverter, tot = v.main + pv, brk = stdUp(pv);
        var room = lim - v.main, maxInv = room / 1.25;
        var pass = tot <= lim + 1e-9;
        var st = [c('backfeed breaker: 125% of inverter current'),
          f(v.inverter) + ' × 1.25 = ' + f(pv) + ' A → <b>' + (brk || '—') + ' A</b> (next standard size)',
          c('705.12(B) 120% rule: main + 125% × Iinv ≤ 120% × bus'),
          f(v.main, 0) + ' + ' + f(pv) + ' = <b>' + f(tot) + ' A</b>',
          f(v.bus, 0) + ' × 1.2 = <b>' + f(lim) + ' A</b>',
          f(tot) + (pass ? ' ≤ ' : ' > ') + f(lim) + (pass ? '  ✓' : '  ✕'),
          c('largest inverter allowed'),
          '(' + f(lim) + ' − ' + f(v.main, 0) + ') ÷ 1.25 = <b>' + f(Math.max(0, maxInv)) + ' A</b>'];
        var html = '<div class="lbl">Backfeed breaker</div><div class="big">' + (brk || '—') + ' <small>A</small></div>' +
          '<div class="shw-sub">Max inverter output current on this panel: <b>' + f(Math.max(0, maxInv)) + ' A</b></div>' +
          '<div class="steps">' + st.join('\n') + '</div>' +
          (pass ? badge(true, f(tot) + ' A ≤ ' + f(lim) + ' A: passes the 120% rule') : badge(false, f(tot) + ' A > ' + f(lim) + ' A: fails the 120% rule'));
        if (v.main > v.bus) html += badge(false, 'Main breaker is larger than the busbar rating');
        return html + '<div class="shw-note">The 120% option also requires the PV breaker at the opposite end of the busbar from the main supply, and a warning label. ' +
          'If it fails, look at the other 705.12(B) options: a smaller main breaker (with a load calculation), a supply-side connection (705.11), or a larger panel. ' +
          'The 120% rule is 705.12(B)(3)(2) in NEC 2020 and 705.12(B)(2)(3)(b) in 2017; the 2023 edition reorganized 705.12(B). Check the edition your AHJ enforces.</div>';
      }
    });
  };
})();
