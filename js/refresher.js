/* The Solar Installer's Handbook: Refresher practice tab (SH.pages.refresher).
   Unlimited parameterized problems per topic and difficulty, the 5-step method, session score and spaced review.
   Plain ES2019, classic script. Colors only from css/app.css variables. */
(function () {
  'use strict';
  var SH = window.SH = window.SH || {};
  SH.pages = SH.pages || {};

  /* ======================= small helpers ======================= */
  function rnd(a, b, step) { step = step || 1; var n = Math.floor((b - a) / step + 1e-9); return +(a + step * Math.floor(Math.random() * (n + 1))).toFixed(6); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function f(x, d) {
    if (typeof x !== 'number' || !isFinite(x)) return '—';
    if (d === undefined) d = 2;
    var s = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '\u2212');
  }
  function fx(x, d) { return (x < 0 ? '\u2212' : '') + Math.abs(x).toFixed(d); } // fixed decimals, true minus
  function num(s) { s = String(s == null ? '' : s).trim().replace(/\u2212/g, '-').replace(/,/g, '').replace(/[^\d.\-eE+]/g, ''); return s === '' ? NaN : Number(s); }
  var WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function word(n) { return WORDS[n] || String(n); }
  function store() { return SH.store || { get: function (k, d) { return d; }, set: function () {} }; }

  // shared code tables (calculators.js exposes SH.solarData; fall back to local copies so the page works alone)
  var D = SH.solarData || {};
  var CU = D.CU || [['14', 20, 25], ['12', 25, 30], ['10', 35, 40], ['8', 50, 55], ['6', 65, 75], ['4', 85, 95], ['3', 100, 115], ['2', 115, 130], ['1', 130, 145], ['1/0', 150, 170], ['2/0', 175, 195]];
  var R_TBL = { '14': 3.07, '12': 1.93, '10': 1.21, '8': 0.764, '6': 0.491, '4': 0.308, '3': 0.245, '2': 0.194, '1': 0.154, '1/0': 0.122, '2/0': 0.0967 };
  var TCORR90 = D.TCORR90 || [[10, 1.15], [15, 1.12], [20, 1.08], [25, 1.04], [30, 1.00], [35, 0.96], [40, 0.91], [45, 0.87], [50, 0.82], [55, 0.76], [60, 0.71], [65, 0.65], [70, 0.58], [75, 0.50], [80, 0.41], [85, 0.29]];
  var STD = D.STD || [15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400, 450, 500, 600];
  function tf90(t) { for (var i = 0; i < TCORR90.length; i++) if (Math.ceil(t) <= TCORR90[i][0]) return TCORR90[i][1]; return null; }
  function fill(n) { return n <= 3 ? 1 : n <= 6 ? 0.8 : n <= 9 ? 0.7 : n <= 20 ? 0.5 : 0.45; }
  function stdUp(a) { for (var i = 0; i < STD.length; i++) if (STD[i] >= a - 1e-9) return STD[i]; return null; }
  function stdDown(a) { var r = null; for (var i = 0; i < STD.length; i++) if (STD[i] <= a + 1e-9) r = STD[i]; return r; }
  function wireFor75(a) { for (var i = 0; i < CU.length; i++) if (CU[i][1] >= a - 1e-9) return CU[i][0]; return null; }

  /* ======================= topics ======================= */
  var TOPICS = [
    { id: 'ohms', name: "Ohm's law (V = I × R)", short: "Ohm's law", ch: 'ch05', chl: "Ohm's law" },
    { id: 'power', name: 'Power (P = V × I)', short: 'Power', ch: 'ch05', chl: 'Power' },
    { id: 'strings', name: 'Series & parallel strings', short: 'Series & parallel', ch: 'ch06', chl: 'Strings' },
    { id: 'voc', name: 'Temperature-corrected Voc', short: 'Temperature-corrected Voc', ch: 'ch07', chl: '690.7' },
    { id: 'ampacity', name: 'Conductor ampacity (690.8)', short: 'Conductor ampacity', ch: 'ch08', chl: '690.8' },
    { id: 'vdrop', name: 'Voltage drop', short: 'Voltage drop', ch: 'ch08', chl: 'Voltage drop' },
    { id: 'busbar', name: '120% busbar rule (705.12)', short: '120% busbar rule', ch: 'ch11', chl: '705.12' },
    { id: 'kwh', name: 'kWh & production estimates', short: 'kWh & production', ch: 'ch13', chl: 'Production' },
    { id: 'trouble', name: 'Troubleshooting scenarios', short: 'Troubleshooting', ch: 'ch12', chl: 'Troubleshooting' }
  ];
  var TOPIC = {}; TOPICS.forEach(function (t) { TOPIC[t.id] = t; });
  var DIFFS = [['basic', 'Basic'], ['field', 'Field'], ['exam', 'Exam']];
  var DIFFNAME = { basic: 'Basic', field: 'Field', exam: 'Exam' };

  /* ======================= SVG diagrams (classes styled by injected CSS) ======================= */
  function modRow(x, y, count, w, h) {
    var s = '', shown = Math.min(count, 4), gap = 6, cx = x;
    for (var i = 0; i < shown; i++) {
      if (count > 4 && i === 3) { s += '<text class="t2" x="' + (cx + 4) + '" y="' + (y + h / 2 + 5) + '" font-size="16">⋯</text>'; cx += 26; }
      s += '<rect class="mod" x="' + cx + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>';
      cx += w + gap;
    }
    return { svg: s, end: cx - gap };
  }
  function svgWrap(vb, body, label) {
    var w = +vb.split(' ')[2] || 600;
    return '<svg class="shr-svg" viewBox="' + vb + '" style="max-width:' + Math.round(w * 1.25) + 'px" role="img" aria-label="' + label + '">' + body + '</svg>';
  }
  // strings in parallel feeding a conductor and an inverter (as in the approved mockup)
  function svgParallel(s, labelEach, labelOut, sub, nEach) {
    var rows = Math.min(s, 4), rowH = 44, top = 10, H = top * 2 + rows * rowH + (s > 4 ? 16 : 0);
    var body = '', mid = top + (rows * rowH) / 2 - 5, ends = [];
    for (var r = 0; r < rows; r++) {
      var y = top + r * rowH;
      var m = modRow(10, y, nEach || 6, 40, 30);
      body += m.svg;
      ends.push([m.end, y + 15]);
      if (r === 0 || r === rows - 1) body += '<text class="t2" x="' + (m.end + 16) + '" y="' + (r === 0 ? y + 6 : y + 34) + '">' + labelEach + '</text>';
    }
    var jx = ends[0][0] + 70;
    ends.forEach(function (e) { body += '<path class="jmp" d="M' + e[0] + ' ' + e[1] + ' H' + jx + ' V' + mid + '"/>'; });
    body += '<circle class="dot" cx="' + jx + '" cy="' + mid + '" r="5"/>';
    body += '<path class="cond" d="M' + jx + ' ' + mid + ' H' + (jx + 170) + '"/>';
    body += '<text class="t1" x="' + (jx + 85) + '" y="' + (mid - 12) + '" text-anchor="middle">' + labelOut + '</text>';
    body += '<text class="t2" x="' + (jx + 85) + '" y="' + (mid + 20) + '" text-anchor="middle">' + (sub || 'output circuit conductor') + '</text>';
    body += '<rect class="box" x="' + (jx + 180) + '" y="' + (mid - 30) + '" width="86" height="60" rx="6"/><text class="t1" x="' + (jx + 223) + '" y="' + (mid + 4) + '" text-anchor="middle">INVERTER</text>';
    if (s > 4) body += '<text class="t2" x="10" y="' + (H - 4) + '">+ ' + (s - 4) + ' more strings</text>';
    return svgWrap('0 0 ' + (jx + 280) + ' ' + H, body, 'Strings in parallel feeding an inverter');
  }
  // one series string with labels
  function svgString(n, perLabel, totalLabel, extra) {
    var m = modRow(10, 26, n, 44, 34), body = m.svg;
    body += '<text class="t2" x="10" y="16">' + perLabel + '</text>';
    body += '<path class="pos" d="M' + m.end + ' 36 H' + (m.end + 40) + '"/><path class="neg" d="M10 60 V76 H' + (m.end + 40) + '"/>';
    body += '<rect class="box" x="' + (m.end + 46) + '" y="22" width="96" height="62" rx="6"/><text class="t1" x="' + (m.end + 94) + '" y="50" text-anchor="middle">INVERTER</text>';
    body += '<text class="t2" x="' + (m.end + 94) + '" y="68" text-anchor="middle">' + (extra || '') + '</text>';
    body += '<text class="t1" x="' + (10 + (m.end - 10) / 2) + '" y="100" text-anchor="middle">' + totalLabel + '</text>';
    body += '<text class="t2" x="' + (10 + (m.end - 10) / 2) + '" y="116" text-anchor="middle">' + n + ' modules in series</text>';
    return svgWrap('0 0 ' + (m.end + 150) + ' 124', body, 'Series string');
  }
  function svgThermo(t, label) {
    var lvl = Math.max(4, Math.min(56, 30 - t)); // colder = lower fill
    return '<g><rect class="box" x="0" y="0" width="16" height="64" rx="8"/><rect class="cold" x="4" y="' + (60 - (60 - lvl)) + '" width="8" height="' + (60 - lvl) + '" rx="4"/>' +
      '<text class="t1" x="24" y="30">' + label + '</text></g>';
  }
  function svgVoc(n, voc, tmin, vmax) {
    var m = modRow(104, 22, n || 6, 44, 34), body = m.svg;
    body += '<g transform="translate(10,10)">' + svgThermo(tmin, '') + '</g><text class="t1" x="34" y="44">' + fx(tmin, 0) + ' °C</text>';
    body += '<text class="t2" x="104" y="14">Voc ' + voc + ' V each (STC)</text>';
    body += '<path class="pos" d="M' + m.end + ' 36 H' + (m.end + 34) + '"/>';
    body += '<rect class="box" x="' + (m.end + 40) + '" y="18" width="110" height="62" rx="6"/><text class="t1" x="' + (m.end + 95) + '" y="46" text-anchor="middle">INVERTER</text><text class="t2" x="' + (m.end + 95) + '" y="64" text-anchor="middle">' + (vmax ? 'max ' + vmax + ' V DC' : 'open circuit') + '</text>';
    body += '<text class="t1" x="' + (104 + (m.end - 104) / 2) + '" y="80" text-anchor="middle">' + (n ? n + ' in series' : '? modules') + '</text>';
    return svgWrap('0 0 ' + (m.end + 160) + ' 92', body, 'Cold-weather string voltage');
  }
  function svgRun(I, L, awg, V) {
    var body = '<rect class="box" x="10" y="20" width="90" height="56" rx="6"/><text class="t1" x="55" y="46" text-anchor="middle">SOURCE</text><text class="t2" x="55" y="63" text-anchor="middle">' + V + '</text>' +
      '<path class="pos" d="M100 36 H420"/><path class="neg" d="M100 60 H420"/>' +
      '<text class="t2" x="260" y="28" text-anchor="middle">' + I + ' →</text>' +
      '<path class="dim" d="M100 90 H420 M100 84 V96 M420 84 V96"/><text class="t1" x="260" y="110" text-anchor="middle">' + L + '</text>' +
      '<text class="t2" x="260" y="78" text-anchor="middle">' + awg + '</text>' +
      '<rect class="box" x="420" y="20" width="90" height="56" rx="6"/><text class="t1" x="465" y="52" text-anchor="middle">LOAD</text>';
    return svgWrap('0 0 520 118', body, 'Conductor run');
  }
  function svgPanel(bus, main, pvLabel) {
    var body = '<rect class="box" x="150" y="6" width="170" height="190" rx="8"/>' +
      '<rect class="bus" x="228" y="30" width="14" height="150" rx="3"/>' +
      '<text class="t1" x="330" y="104">' + bus + '</text><text class="t2" x="330" y="120">(busbar)</text>' +
      '<rect class="brk" x="196" y="16" width="78" height="26" rx="4"/><text class="t1w" x="235" y="34" text-anchor="middle">MAIN ' + main + '</text>' +
      '<rect class="brkpv" x="180" y="164" width="110" height="24" rx="4"/><text class="t1" x="235" y="181" text-anchor="middle">PV ' + pvLabel + '</text>' +
      '<path class="ac" d="M150 29 H40"/><text class="t2" x="40" y="22">utility</text>' +
      '<path class="ac" d="M320 176 H430"/><rect class="box" x="430" y="150" width="80" height="50" rx="6"/><text class="t1" x="470" y="180" text-anchor="middle">INVERTER</text>' +
      '<text class="t2" x="140" y="104" text-anchor="end">load breakers</text>';
    for (var i = 0; i < 4; i++) body += '<rect class="ld" x="196" y="' + (56 + i * 26) + '" width="26" height="16" rx="3"/><rect class="ld" x="248" y="' + (56 + i * 26) + '" width="26" height="16" rx="3"/>';
    return svgWrap('0 0 520 204', body, 'Panelboard busbar with main and PV breakers');
  }
  function svgCircuit(vLbl, iLbl, rLbl) {
    var body = '<circle class="box" cx="60" cy="60" r="26"/><text class="t1" x="60" y="56" text-anchor="middle">+  −</text><text class="t2" x="60" y="72" text-anchor="middle">' + vLbl + '</text>' +
      '<path class="pos" d="M60 34 V12 H300 V40"/><path class="neg" d="M60 86 V108 H300 V80"/>' +
      '<path class="res" d="M300 40 l10 5 l-20 5 l20 5 l-20 5 l20 5 l-10 5"/>' +
      '<text class="t1" x="320" y="66">' + rLbl + '</text><text class="t2" x="180" y="30" text-anchor="middle">' + iLbl + ' →</text>';
    return svgWrap('0 0 420 120', body, 'Simple circuit');
  }

  /* ======================= problem generators =======================
     Each returns {nec, q, svg, answer, unit, exact, distractors:[{v,msg}], hint, known, find, rule, solve:[lines], check}
     or for multiple choice {mc:true, choices, correct, explain, ...}. Inputs are generated already rounded to the precision shown. */
  var G = {};

  G.ohms = {
    basic: function () {
      var mode = ri(0, 2), V, I, R;
      if (mode === 0) {
        I = rnd(2, 20, 0.5); R = rnd(2, 60, 0.5); V = I * R;
        return { nec: 'Ohm\'s law', q: 'A test load with a resistance of <b>' + f(R) + ' Ω</b> carries <b>' + f(I) + ' A</b>. What is the <b>voltage</b> across it?',
          svg: svgCircuit('? V', f(I) + ' A', f(R) + ' Ω'), answer: V, unit: 'V', hint: 'Voltage = current × resistance.',
          known: 'I = ' + f(I) + ' A<br>R = ' + f(R) + ' Ω', find: 'Voltage V', rule: 'V = I × R', solve: [f(I) + ' × ' + f(R) + ' = <b>' + f(V) + ' V</b>'],
          check: 'More current through the same resistance means more voltage. Units: amps × ohms = volts.' };
      }
      if (mode === 1) {
        V = pick([12, 24, 48, 120, 208, 240]); R = Math.max(1, Math.round(V / rnd(1.5, 30, 0.5))); I = V / R;
        return { nec: 'Ohm\'s law', q: 'A <b>' + V + ' V</b> source is connected across a <b>' + R + ' Ω</b> heater element. How much <b>current</b> flows?',
          svg: svgCircuit(V + ' V', '? A', R + ' Ω'), answer: I, unit: 'A', hint: 'Current = voltage ÷ resistance.',
          known: 'V = ' + V + ' V<br>R = ' + R + ' Ω', find: 'Current I', rule: 'I = V ÷ R', solve: [V + ' ÷ ' + R + ' = <b>' + f(I) + ' A</b>'],
          check: 'Check: ' + f(I) + ' × ' + R + ' ≈ ' + f(I * R, 1) + ' V, matching the source.' };
      }
      V = pick([12, 24, 48, 120, 240]); I = rnd(1, Math.min(25, V / 1.5), 0.5); R = V / I;
      return { nec: 'Ohm\'s law', q: 'A circuit on <b>' + V + ' V</b> draws <b>' + f(I) + ' A</b>. What is the <b>resistance</b> of the load?',
        svg: svgCircuit(V + ' V', f(I) + ' A', '? Ω'), answer: R, unit: 'Ω', hint: 'Resistance = voltage ÷ current.',
        known: 'V = ' + V + ' V<br>I = ' + f(I) + ' A', find: 'Resistance R', rule: 'R = V ÷ I', solve: [V + ' ÷ ' + f(I) + ' = <b>' + f(R) + ' Ω</b>'],
        check: 'Higher current at the same voltage means lower resistance. Units: volts ÷ amps = ohms.' };
    },
    field: function () {
      var awg = pick(['12', '10', '8', '6']), r = R_TBL[awg], L = rnd(40, 200, 5), I = rnd(8, 30, 0.5);
      var Rt = 2 * L * r / 1000, V = I * Rt;
      return { nec: 'NEC Ch. 9 Table 8', q: 'A two-wire DC circuit runs <b>' + L + ' ft one way</b> in ' + awg + ' AWG copper (<b>' + r + ' Ω per 1000 ft</b>). It carries <b>' + f(I) + ' A</b>. How many <b>volts are lost</b> in the wire?',
        svg: svgRun(f(I) + ' A', L + ' ft one way', awg + ' AWG Cu · ' + r + ' Ω/kft', 'DC'), answer: V, unit: 'V',
        distractors: [{ v: L * r / 1000 * I, msg: 'Current flows out and back, so the wire length is 2 × the one-way length.' }],
        hint: 'First find the total wire resistance (out and back), then use V = I × R.',
        known: 'L = ' + L + ' ft one way<br>' + awg + ' AWG = ' + r + ' Ω/kft<br>I = ' + f(I) + ' A', find: 'Voltage lost in the conductors', rule: 'R = 2 × L × r ÷ 1000<br>V = I × R',
        solve: ['2 × ' + L + ' × ' + r + ' ÷ 1000', '= ' + f(Rt, 4) + ' Ω', f(I) + ' × ' + f(Rt, 4) + ' = <b>' + f(V) + ' V</b>'],
        check: 'This is the same answer the voltage-drop formula gives: VD = 2·L·I·R ÷ 1000.' };
    },
    exam: function () {
      var V = pick([240, 208, 120]), P = rnd(1500, 5000, 100), V2 = V === 240 ? rnd(216, 232, 2) : V === 208 ? rnd(190, 200, 2) : rnd(108, 116, 1);
      var R = V * V / P, I2 = V2 / R;
      return { nec: 'Ohm\'s law & power', q: 'A resistive heater is rated <b>' + P + ' W at ' + V + ' V</b>. If the voltage sags to <b>' + V2 + ' V</b>, how much <b>current</b> does it draw? (Its resistance does not change.)',
        svg: svgCircuit(V2 + ' V', '? A', 'R = ?'), answer: I2, unit: 'A',
        distractors: [{ v: P / V2, msg: 'A resistor is not constant-power: its resistance stays the same, so find R first from the rating.' }, { v: P / V, msg: 'That is the current at the rated voltage, not at ' + V2 + ' V.' }],
        hint: 'Find the resistance from the rating with R = V² ÷ P, then use I = V ÷ R at the new voltage.',
        known: 'P = ' + P + ' W at ' + V + ' V<br>new V = ' + V2 + ' V', find: 'Current at ' + V2 + ' V', rule: 'R = V² ÷ P<br>I = V ÷ R',
        solve: [V + '² ÷ ' + P + ' = ' + f(R, 3) + ' Ω', V2 + ' ÷ ' + f(R, 3) + ' = <b>' + f(I2) + ' A</b>'],
        check: 'Lower voltage → lower current for a resistor (' + f(I2) + ' A < ' + f(P / V) + ' A rated). Electronic loads such as inverters behave differently.' };
    }
  };

  G.power = {
    basic: function () {
      if (Math.random() < 0.5) {
        var vmp = rnd(31, 44, 0.1), imp = rnd(9, 14, 0.01), P = vmp * imp;
        return { nec: 'P = V × I', q: 'A module datasheet lists <b>Vmp = ' + f(vmp, 1) + ' V</b> and <b>Imp = ' + f(imp) + ' A</b>. What is its <b>maximum power</b> at STC?',
          svg: '', answer: P, unit: 'W', hint: 'Power = voltage × current, using the max-power-point values.',
          known: 'Vmp = ' + f(vmp, 1) + ' V<br>Imp = ' + f(imp) + ' A', find: 'Pmax', rule: 'P = V × I', solve: [f(vmp, 1) + ' × ' + f(imp) + ' = <b>' + f(P, 1) + ' W</b>'],
          check: 'A typical modern module is 350–550 W, so ' + f(P, 0) + ' W is sensible. Never multiply Voc × Isc: they don\'t happen at the same time.' };
      }
      var Pw = pick([3800, 5000, 6000, 7000, 7600, 9600, 11400]), V = pick([240, 208]), I = Pw / V;
      return { nec: 'P = V × I', q: 'An inverter is rated <b>' + Pw + ' W AC</b> at <b>' + V + ' V</b>. What is its <b>maximum output current</b>?',
        svg: '', answer: I, unit: 'A', hint: 'I = P ÷ V.',
        known: 'P = ' + Pw + ' W<br>V = ' + V + ' V', find: 'Output current', rule: 'I = P ÷ V', solve: [Pw + ' ÷ ' + V + ' = <b>' + f(I) + ' A</b>'],
        check: 'Datasheets list this as "max continuous output current". It is the number you use for the 120% rule.' };
    },
    field: function () {
      var n = ri(8, 14), s = ri(1, 3), vmp = rnd(31, 44, 0.1), imp = rnd(9, 14, 0.01);
      var sv = n * vmp, ai = s * imp, P = sv * ai;
      return { nec: 'P = V × I', q: 'An array has <b>' + word(s) + ' string' + (s > 1 ? 's' : '') + ' of ' + n + ' modules</b>. Each module: <b>Vmp ' + f(vmp, 1) + ' V</b>, <b>Imp ' + f(imp) + ' A</b>. What is the array\'s <b>power at STC</b>, in watts?',
        svg: s > 1 ? svgParallel(s, f(imp) + ' A', '? W', 'array output', n) : svgString(n, 'Vmp ' + f(vmp, 1) + ' V · Imp ' + f(imp) + ' A', '? W'), answer: P, unit: 'W',
        distractors: [{ v: n * vmp * imp, msg: 'That is one string. Parallel strings add their currents.' }],
        hint: 'Series adds voltage; parallel adds current. Then P = V × I.',
        known: n + ' modules per string, ' + s + ' string' + (s > 1 ? 's' : '') + '<br>Vmp ' + f(vmp, 1) + ' V, Imp ' + f(imp) + ' A', find: 'Array power (STC)', rule: 'V = n × Vmp<br>I = strings × Imp<br>P = V × I',
        solve: [n + ' × ' + f(vmp, 1) + ' = ' + f(sv, 1) + ' V', s + ' × ' + f(imp) + ' = ' + f(ai) + ' A', f(sv, 1) + ' × ' + f(ai) + ' = <b>' + f(P, 0) + ' W</b>'],
        check: 'Same as ' + (n * s) + ' modules × ' + f(vmp * imp, 1) + ' W each = ' + f(P, 0) + ' W (' + f(P / 1000, 2) + ' kW).' };
    },
    exam: function () {
      var n = ri(9, 13), s = ri(2, 3), vmp = rnd(32, 42, 0.1), imp = rnd(9.5, 13.5, 0.01), eff = rnd(0.96, 0.98, 0.005), V = pick([240, 208]);
      var Pdc = n * s * vmp * imp, Pac = Pdc * eff, I = Pac / V;
      return { nec: 'P = V × I, efficiency', q: 'An array of <b>' + s + ' strings × ' + n + ' modules</b> (Vmp ' + f(vmp, 1) + ' V, Imp ' + f(imp) + ' A) feeds an inverter with <b>' + f(eff * 100, 1) + '% efficiency</b> on a <b>' + V + ' V</b> service. At STC, what <b>AC current</b> does the inverter deliver?',
        svg: svgParallel(s, f(imp) + ' A', 'DC → AC', 'inverter ' + f(eff * 100, 1) + '% efficient', n), answer: I, unit: 'A',
        distractors: [{ v: Pdc / V, msg: 'Don\'t forget the inverter efficiency: AC power = DC power × efficiency.' }, { v: Pdc / eff / V, msg: 'Multiply by the efficiency (output is smaller than input), don\'t divide.' }],
        hint: 'DC power from the array → × efficiency → ÷ AC voltage.',
        known: s + ' × ' + n + ' modules, ' + f(vmp, 1) + ' V / ' + f(imp) + ' A<br>η = ' + f(eff * 100, 1) + '%<br>' + V + ' V AC', find: 'AC output current', rule: 'P_dc = n·s·Vmp·Imp<br>P_ac = P_dc × η<br>I = P_ac ÷ V',
        solve: [(n * s) + ' × ' + f(vmp, 1) + ' × ' + f(imp) + ' = ' + f(Pdc, 0) + ' W', f(Pdc, 0) + ' × ' + f(eff, 3) + ' = ' + f(Pac, 0) + ' W', f(Pac, 0) + ' ÷ ' + V + ' = <b>' + f(I) + ' A</b>'],
        check: 'Real output is lower than STC most of the time (heat, soiling, wiring). The inverter\'s rated max current, not this number, sizes the AC breaker.' };
    }
  };

  G.strings = {
    basic: function () {
      var n = ri(7, 16), voc = rnd(37, 52, 0.1), V = n * voc;
      return { nec: 'Series circuits', q: 'A string has <b>' + n + ' modules in series</b>, each with <b>Voc = ' + f(voc, 1) + ' V</b>. What is the string\'s <b>open-circuit voltage at STC</b>?',
        svg: svgString(n, 'Voc ' + f(voc, 1) + ' V each', '? V'), answer: V, unit: 'V', hint: 'In series, voltages add.',
        known: n + ' modules<br>Voc = ' + f(voc, 1) + ' V', find: 'String Voc (STC)', rule: 'V_string = n × Voc', solve: [n + ' × ' + f(voc, 1) + ' = <b>' + f(V, 1) + ' V</b>'],
        check: 'This is at 25 °C. On a cold morning the real Voc is higher: see temperature-corrected Voc (690.7).' };
    },
    field: function () {
      var s = ri(2, 4), isc = rnd(9, 15, 0.1), I = s * isc, n = ri(8, 14);
      return { nec: 'Parallel circuits', q: '<b>' + cap(word(s)) + ' strings</b> of ' + n + ' modules are combined in parallel. Module <b>Isc = ' + f(isc, 1) + ' A</b>. What is the combined <b>short-circuit current</b> of the array?',
        svg: svgParallel(s, f(isc, 1) + ' A', '? A', 'combined output', n), answer: I, unit: 'A',
        distractors: [{ v: isc * n, msg: 'Modules in series don\'t add current. Only parallel strings add.' }, { v: isc, msg: 'Parallel strings add their currents.' }],
        hint: 'Series string current = one module\'s current. Parallel strings add.',
        known: s + ' strings × ' + n + ' modules<br>Isc = ' + f(isc, 1) + ' A', find: 'Array Isc', rule: 'Series: I stays the same<br>Parallel: I adds', solve: [s + ' × ' + f(isc, 1) + ' = <b>' + f(I, 1) + ' A</b>'],
        check: 'The number of modules per string doesn\'t change the current. For conductor sizing you would next apply 690.8 (× 1.25, × 1.25).' };
    },
    exam: function () {
      var W = pick([370, 380, 395, 400, 405, 410, 420, 430, 440]), n = ri(8, 13), kw = rnd(6, 14, 0.5);
      var raw = kw * 1000 / (W * n), str = Math.ceil(raw - 1e-9);
      if (Math.abs(raw - Math.round(raw)) < 0.02) kw += 0.3;
      raw = kw * 1000 / (W * n); str = Math.ceil(raw - 1e-9);
      return { nec: 'Array layout', q: 'A customer wants <b>at least ' + f(kw, 1) + ' kW DC</b>. You are using <b>' + W + ' W modules</b> in strings of <b>' + n + '</b>. How many <b>full strings</b> do you need?',
        svg: '', answer: str, unit: 'strings', exact: true,
        distractors: [{ v: Math.floor(raw), msg: 'Rounding down would fall short of the customer\'s minimum. Round up to a whole string.' }],
        hint: 'Find watts per string, divide into the target, then round to a whole string in the safe direction.',
        known: 'Target ≥ ' + f(kw, 1) + ' kW<br>' + W + ' W modules<br>' + n + ' per string', find: 'Number of strings', rule: 'W per string = n × module W<br>strings = target ÷ W per string → round up',
        solve: [n + ' × ' + W + ' = ' + (n * W) + ' W', f(kw * 1000, 0) + ' ÷ ' + (n * W) + ' = ' + f(raw, 2), '→ <b>' + str + ' strings</b>'],
        check: str + ' × ' + (n * W) + ' W = ' + f(str * n * W / 1000, 2) + ' kW ≥ ' + f(kw, 1) + ' kW ✓. Then check the string length against 690.7 and the inverter\'s MPPT inputs.' };
    }
  };

  function vocParams() {
    return { voc: rnd(37, 52, 0.1), b: rnd(-0.35, -0.24, 0.01), t: rnd(-30, 5, 1) };
  }
  G.voc = {
    basic: function () {
      var p = vocParams(), dT = p.t - 25, k = 1 + p.b / 100 * dT, V = p.voc * k;
      return { nec: 'NEC 690.7(A)', q: 'A module has <b>Voc = ' + f(p.voc, 1) + ' V</b> and a Voc temperature coefficient of <b>' + fx(p.b, 2) + ' %/°C</b>. What is its <b>open-circuit voltage at ' + fx(p.t, 0) + ' °C</b>?',
        svg: svgVoc(1, f(p.voc, 1), p.t, 0), answer: V, unit: 'V',
        distractors: [{ v: p.voc * (1 - p.b / 100 * dT), msg: 'Sign check: below 25 °C, Voc goes UP. ΔT is negative and the coefficient is negative, so the product is positive.' }],
        hint: 'ΔT = T − 25 °C. Voc_cold = Voc × (1 + coeff × ΔT), with the coefficient as a decimal.',
        known: 'Voc = ' + f(p.voc, 1) + ' V<br>β = ' + fx(p.b, 2) + ' %/°C<br>T = ' + fx(p.t, 0) + ' °C', find: 'Voc at ' + fx(p.t, 0) + ' °C', rule: 'Voc_cold = Voc × [1 + β(T − 25)]',
        solve: ['ΔT = ' + fx(p.t, 0) + ' − 25 = ' + fx(dT, 0), f(p.voc, 1) + ' × (1 + ' + fx(p.b / 100, 4) + ' × ' + fx(dT, 0) + ')', '= ' + f(p.voc, 1) + ' × ' + f(k, 4) + ' = <b>' + f(V) + ' V</b>'],
        check: 'Colder → higher voltage. ' + f(V) + ' V is ' + f((k - 1) * 100, 1) + '% above the STC rating.' };
    },
    field: function () {
      var p = vocParams(), n = ri(8, 14), dT = p.t - 25, k = 1 + p.b / 100 * dT, vc = p.voc * k, V = n * vc;
      return { nec: 'NEC 690.7(A)', q: 'A string of <b>' + n + ' modules</b> uses modules with <b>Voc ' + f(p.voc, 1) + ' V</b> and <b>' + fx(p.b, 2) + ' %/°C</b>. The lowest expected ambient (ASHRAE extreme min.) is <b>' + fx(p.t, 0) + ' °C</b>. What is the <b>maximum string voltage</b>?',
        svg: svgVoc(n, f(p.voc, 1), p.t, 0), answer: V, unit: 'V',
        distractors: [{ v: n * p.voc, msg: 'That is the STC voltage. 690.7 needs the cold-corrected value.' }],
        hint: 'Correct one module\'s Voc for the cold, then multiply by the number in series.',
        known: n + ' modules<br>Voc ' + f(p.voc, 1) + ' V<br>β ' + fx(p.b, 2) + ' %/°C<br>T_low ' + fx(p.t, 0) + ' °C', find: 'Max string voltage', rule: 'Voc_cold = Voc × [1 + β(T − 25)]<br>V_max = n × Voc_cold',
        solve: ['1 + ' + fx(p.b / 100, 4) + ' × ' + fx(dT, 0) + ' = ' + f(k, 4), f(p.voc, 1) + ' × ' + f(k, 4) + ' = ' + f(vc) + ' V', n + ' × ' + f(vc) + ' = <b>' + f(V, 1) + ' V</b>'],
        check: 'Compare with the inverter maximum: ' + (V <= 600 ? 'under 600 V, OK for a 600 V inverter.' : V <= 1000 ? 'over 600 V, so it needs a 1000 V-rated inverter (and 1000 V equipment).' : 'over 1000 V: too long for most equipment.') };
    },
    exam: function () {
      var vmax = pick([480, 600, 600, 1000]);
      if (Math.random() < 0.7) {
        var p, vc, raw, k, dT;
        for (var tries = 0; tries < 50; tries++) {
          p = vocParams(); dT = p.t - 25; k = 1 + p.b / 100 * dT; vc = p.voc * k; raw = vmax / vc;
          if (raw - Math.floor(raw) > 0.05 && raw - Math.floor(raw) < 0.95 && Math.floor(vmax / p.voc) !== Math.floor(raw)) break;
        }
        var max = Math.floor(raw);
        return { nec: 'NEC 690.7(A)', q: 'Modules: <b>Voc ' + f(p.voc, 1) + ' V</b>, <b>' + fx(p.b, 2) + ' %/°C</b>. Site lowest expected ambient: <b>' + fx(p.t, 0) + ' °C</b>. Inverter maximum DC input: <b>' + vmax + ' V</b>. What is the <b>maximum number of modules per string</b>?',
          svg: svgVoc(0, f(p.voc, 1), p.t, vmax), answer: max, unit: 'modules', exact: true,
          distractors: [{ v: Math.ceil(raw), msg: 'Round DOWN: one more module would push the cold voltage over ' + vmax + ' V.' }, { v: Math.floor(vmax / p.voc), msg: 'You used the STC Voc. Correct it for the lowest expected temperature first (690.7).' }],
          hint: 'Find the cold Voc of one module, divide it into the inverter limit, and round in the safe direction.',
          known: 'Voc ' + f(p.voc, 1) + ' V, β ' + fx(p.b, 2) + ' %/°C<br>T_low ' + fx(p.t, 0) + ' °C<br>V_inv max ' + vmax + ' V', find: 'Max modules in series', rule: 'Voc_cold = Voc × [1 + β(T − 25)]<br>n = V_max ÷ Voc_cold → round down',
          solve: ['ΔT = ' + fx(dT, 0) + ' °C', f(p.voc, 1) + ' × ' + f(k, 4) + ' = ' + f(vc) + ' V', vmax + ' ÷ ' + f(vc) + ' = ' + f(raw) + ' → <b>' + max + '</b>'],
          check: max + ' × ' + f(vc) + ' = ' + f(max * vc, 1) + ' V ≤ ' + vmax + ' V ✓, while ' + (max + 1) + ' would be ' + f((max + 1) * vc, 1) + ' V ✕.' };
      }
      // minimum string length on a hot day
      var vmp = rnd(31, 44, 0.1), bp = rnd(-0.40, -0.29, 0.01), th = rnd(60, 75, 1), mppt = pick([150, 175, 200, 250, 270, 300]);
      var dTh = th - 25, kh = 1 + bp / 100 * dTh, vh = vmp * kh, rawm = mppt / vh;
      if (rawm - Math.floor(rawm) < 0.05) { mppt += 10; rawm = mppt / vh; }
      var min = Math.ceil(rawm);
      return { nec: 'Design practice (MPPT window)', q: 'On the hottest day the cells reach <b>' + th + ' °C</b>. Module <b>Vmp ' + f(vmp, 1) + ' V</b>, Vmp/Pmax coefficient <b>' + fx(bp, 2) + ' %/°C</b>. The inverter\'s MPPT range starts at <b>' + mppt + ' V</b>. What is the <b>minimum number of modules per string</b>?',
        svg: '', answer: min, unit: 'modules', exact: true,
        distractors: [{ v: Math.floor(rawm), msg: 'Round UP for the minimum: one fewer module would drop below the MPPT window on a hot day.' }, { v: Math.ceil(mppt / vmp), msg: 'Heat lowers Vmp. Correct Vmp for the hot cell temperature first.' }],
        hint: 'Heat lowers voltage. Correct Vmp for the hot cell temperature, then divide into the MPPT minimum.',
        known: 'Vmp ' + f(vmp, 1) + ' V, ' + fx(bp, 2) + ' %/°C<br>T_cell ' + th + ' °C<br>MPPT min ' + mppt + ' V', find: 'Min modules in series', rule: 'Vmp_hot = Vmp × [1 + β(T − 25)]<br>n = V_mppt ÷ Vmp_hot → round up',
        solve: ['ΔT = ' + th + ' − 25 = ' + dTh, f(vmp, 1) + ' × ' + f(kh, 4) + ' = ' + f(vh) + ' V', mppt + ' ÷ ' + f(vh) + ' = ' + f(rawm) + ' → <b>' + min + '</b>'],
        check: min + ' × ' + f(vh) + ' = ' + f(min * vh, 1) + ' V ≥ ' + mppt + ' V ✓. This is a design check for energy harvest, not an NEC rule.' };
    }
  };

  G.ampacity = {
    basic: function () {
      var isc = rnd(9, 15, 0.1), I = isc * 1.25;
      return { nec: 'NEC 690.8(A)(1)', q: 'A single PV string uses modules with <b>Isc = ' + f(isc, 1) + ' A</b>. What is the <b>maximum circuit current</b> of the string (PV source circuit)?',
        svg: svgString(8, 'Isc ' + f(isc, 1) + ' A', '? A max circuit current'), answer: I, unit: 'A',
        distractors: [{ v: isc * 1.5625, msg: 'That is the conductor ampacity (× 1.25 × 1.25). The maximum circuit current is Isc × 1.25 only.' }],
        hint: '690.8(A)(1): the maximum current of a PV source circuit is the sum of parallel module Isc × 125%.',
        known: 'Isc = ' + f(isc, 1) + ' A<br>1 string', find: 'Maximum circuit current', rule: 'I_max = Isc × 1.25 (690.8(A)(1))', solve: [f(isc, 1) + ' × 1.25 = <b>' + f(I) + ' A</b>'],
        check: 'The 1.25 covers irradiance above 1000 W/m² (bright sun, cloud edge). It is a different 1.25 from the continuous-duty factor.' };
    },
    field: function () {
      var s = ri(2, 4), isc = rnd(9, 15, 0.1), sum = s * isc, im = sum * 1.25, a = im * 1.25, w = wireFor75(a);
      return { nec: 'NEC 690.8(A)(1), 690.8(B)', q: '<b>' + cap(word(s)) + ' strings</b> are combined in parallel. Each module has an <b>Isc of ' + f(isc, 1) + ' A</b>. What is the <b>minimum conductor ampacity</b> needed for the combined output circuit?',
        svg: svgParallel(s, f(isc, 1) + ' A', '? A'), answer: a, unit: 'A',
        distractors: [{ v: im, msg: 'You stopped at the maximum circuit current. 690.8(B)(1) needs a second × 1.25 for the conductor.' }, { v: sum * 1.25 * 1.25 / s, msg: 'Add the parallel string currents first.' }, { v: sum, msg: 'Apply 690.8(A) × 1.25 and 690.8(B) × 1.25.' }],
        hint: 'Add the string currents, × 1.25 for the maximum circuit current (690.8(A)), then × 1.25 again for the conductor (690.8(B)).',
        known: 'Isc = ' + f(isc, 1) + ' A per string<br>' + s + ' strings in parallel', find: 'Minimum conductor ampacity', rule: 'Max current = Isc × 1.25 (690.8(A)).<br>Ampacity ≥ max × 1.25 (690.8(B)).',
        solve: [f(isc, 1) + '×' + s + ' = ' + f(sum, 1), f(sum, 1) + '×1.25 = ' + f(im), f(im) + '×1.25 = <b>' + f(a) + ' A</b>'],
        check: 'Is that a sensible size? It means ' + w + ' AWG copper or larger (75 °C column), before temperature and conduit-fill corrections.' };
    },
    exam: function () {
      var s, isc, t, n, tf, ff, im, req, sum, tries = 0;
      do {
        s = ri(2, 4); isc = rnd(9, 15, 0.1); t = pick([35, 38, 40, 43, 45, 48, 50, 55]); n = pick([4, 5, 6, 7, 8, 9]);
        tf = tf90(t); ff = fill(n); sum = s * isc; im = sum * 1.25; req = im / (tf * ff); tries++;
      } while (tries < 20 && Math.abs(req - im * 1.25) / req < 0.03);
      var both = im * 1.25 / (tf * ff);
      var w90 = null; for (var i = 0; i < CU.length; i++) if (CU[i][2] >= req - 1e-9 && CU[i][1] >= im * 1.25 - 1e-9) { w90 = CU[i][0]; break; }
      return { nec: 'NEC 690.8(A)(1), 690.8(B)(2), 310.15', q: '<b>' + cap(word(s)) + ' strings</b> (module <b>Isc ' + f(isc, 1) + ' A</b>) are combined and run in a conduit at an ambient of <b>' + t + ' °C</b>, with <b>' + n + ' current-carrying conductors</b> in the raceway. Using the <b>90 °C column</b>, what minimum <b>table ampacity</b> must the conductor have so that, after corrections, it still carries the maximum circuit current?',
        svg: svgParallel(s, f(isc, 1) + ' A', '? A (table)', t + ' °C · ' + n + ' conductors'), answer: req, unit: 'A',
        distractors: [{ v: both, msg: 'Under 690.8(B)(2) the corrected ampacity must carry the maximum circuit current. The second × 1.25 is a separate check (B)(1), not stacked with corrections.' }, { v: im, msg: 'Divide by the temperature and fill factors: a hotter, fuller conduit means the wire must start with a higher table rating.' }, { v: im * tf * ff, msg: 'Divide by the correction factors, don\'t multiply.' }],
        hint: 'I_max = ΣIsc × 1.25. Look up the 90 °C temperature factor (Table 310.15(B)(1)(1)) and the fill factor (310.15(C)(1)). Required table ampacity = I_max ÷ (temp × fill).',
        known: s + ' strings, Isc ' + f(isc, 1) + ' A<br>' + t + ' °C ambient<br>' + n + ' current-carrying conductors', find: 'Minimum 90 °C table ampacity', rule: 'I_max = ΣIsc × 1.25<br>Table ampacity × temp × fill ≥ I_max (690.8(B)(2))',
        solve: [f(sum, 1) + '×1.25 = ' + f(im) + ' A', 'temp ' + t + ' °C → ' + f(tf, 2), 'fill ' + n + ' → ' + Math.round(ff * 100) + '%', f(im) + ' ÷ (' + f(tf, 2) + '×' + f(ff, 2) + ') = <b>' + f(req) + ' A</b>'],
        check: 'Also check (B)(1): 75 °C terminals need ≥ ' + f(im * 1.25) + ' A. The smallest copper size that passes both: ' + (w90 ? w90 + ' AWG' : 'larger than 2/0') + '.' };
    }
  };

  G.vdrop = {
    basic: function () {
      var awg = pick(['12', '10', '8', '6']), r = R_TBL[awg], L = rnd(40, 200, 5), I = rnd(8, 30, 0.5), vd = 2 * L * I * r / 1000;
      return { nec: 'NEC Ch. 9 Table 8', q: 'Find the <b>voltage drop</b> on a two-wire circuit: <b>' + f(I) + ' A</b>, <b>' + L + ' ft one way</b>, ' + awg + ' AWG copper at <b>' + r + ' Ω/1000 ft</b>.',
        svg: svgRun(f(I) + ' A', L + ' ft one way', awg + ' AWG Cu', ''), answer: vd, unit: 'V',
        distractors: [{ v: vd / 2, msg: 'Use 2 × L: current goes out on one conductor and back on the other.' }],
        hint: 'VD = 2 × L × I × R ÷ 1000.',
        known: 'I = ' + f(I) + ' A<br>L = ' + L + ' ft<br>R = ' + r + ' Ω/kft', find: 'Voltage drop (V)', rule: 'VD = 2·L·I·R ÷ 1000',
        solve: ['2×' + L + '×' + f(I) + '×' + r, '÷ 1000 = <b>' + f(vd) + ' V</b>'], check: 'Table 8 resistance is per 1000 ft at 75 °C, hence ÷ 1000.' };
    },
    field: function () {
      var awg = pick(['12', '10', '8', '6', '4']), r = R_TBL[awg], L = rnd(50, 300, 10), I = rnd(8, 40, 0.5), V = pick([240, 400, 480, 360, 300]);
      var vd = 2 * L * I * r / 1000, p = vd / V * 100;
      return { nec: 'NEC Ch. 9 Table 8 · design guidance', q: 'A PV output circuit carries <b>' + f(I) + ' A</b> at <b>' + V + ' V</b> over <b>' + L + ' ft (one way)</b> of ' + awg + ' AWG copper (<b>' + r + ' Ω/kft</b>). What is the <b>percent voltage drop</b>?',
        svg: svgRun(f(I) + ' A', L + ' ft one way', awg + ' AWG Cu · ' + r + ' Ω/kft', V + ' V'), answer: p, unit: '%',
        distractors: [{ v: p / 2, msg: 'Remember the 2: out and back.' }, { v: vd, msg: 'That is the drop in volts. Divide by the circuit voltage and × 100 for percent.' }],
        hint: 'VD = 2·L·I·R ÷ 1000, then % = VD ÷ V × 100.',
        known: 'I ' + f(I) + ' A, V ' + V + ' V<br>L ' + L + ' ft<br>R ' + r + ' Ω/kft', find: 'Voltage drop %', rule: 'VD = 2·L·I·R ÷ 1000<br>% = VD ÷ V × 100',
        solve: ['2×' + L + '×' + f(I) + '×' + r + '÷1000', '= ' + f(vd) + ' V', f(vd) + '÷' + V + '×100 = <b>' + f(p) + '%</b>'],
        check: p <= 2 ? 'Within a 2% design target.' : p <= 3 ? 'Above 2% but within 3%: consider a larger wire.' : 'Over 3%: most designers would upsize. (2–3% targets are guidance, not code.)' };
    },
    exam: function () {
      var awg = pick(['10', '8', '6', '4']), r = R_TBL[awg], I = rnd(10, 40, 0.5), V = pick([240, 360, 400, 480]), pct = pick([2, 3]);
      var L = pct / 100 * V * 1000 / (2 * I * r);
      return { nec: 'NEC Ch. 9 Table 8 · design guidance', q: 'A circuit carries <b>' + f(I) + ' A</b> at <b>' + V + ' V</b> on ' + awg + ' AWG copper (<b>' + r + ' Ω/kft</b>). What is the <b>longest one-way run</b> that keeps voltage drop at or below <b>' + pct + '%</b>?',
        svg: svgRun(f(I) + ' A', '? ft one way', awg + ' AWG Cu · ' + r + ' Ω/kft', V + ' V'), answer: L, unit: 'ft',
        distractors: [{ v: L * 2, msg: 'You left out the 2 (out and back), which doubles the allowed length.' }],
        hint: 'Allowed VD = % × V. Then rearrange VD = 2·L·I·R ÷ 1000 for L.',
        known: 'I ' + f(I) + ' A, V ' + V + ' V<br>R ' + r + ' Ω/kft<br>limit ' + pct + '%', find: 'Max one-way length', rule: 'VD_allowed = ' + pct + '% × V<br>L = VD × 1000 ÷ (2·I·R)',
        solve: ['0.0' + pct + '×' + V + ' = ' + f(pct / 100 * V, 2) + ' V', f(pct / 100 * V, 2) + '×1000 ÷ (2×' + f(I) + '×' + r + ')', '= <b>' + f(L, 1) + ' ft</b>'],
        check: 'Check: 2×' + f(L, 0) + '×' + f(I) + '×' + r + '÷1000 ≈ ' + f(2 * L * I * r / 1000, 2) + ' V = ' + pct + '% of ' + V + ' V ✓' };
    }
  };

  function busCase() {
    var bus = pick([100, 125, 150, 200, 200, 225]);
    var main = pick([bus, bus, bus === 225 ? 200 : bus, bus === 200 ? 175 : bus]);
    return { bus: bus, main: main };
  }
  G.busbar = {
    basic: function () {
      var b = busCase(), lim = 1.2 * b.bus, room = lim - b.main;
      return { nec: 'NEC 705.12(B), 120% rule', q: 'A panel has a <b>' + b.bus + ' A busbar</b> and a <b>' + b.main + ' A main breaker</b>. Under the 120% rule, how many amps are left for <b>125% of the inverter output current</b>?',
        svg: svgPanel(b.bus + ' A bus', b.main + ' A', '?'), answer: room, unit: 'A',
        distractors: [{ v: b.bus * 0.2, msg: 'Close, but use 120% of the bus minus the actual main breaker rating.' }],
        hint: '120% × busbar − main breaker.',
        known: 'Bus ' + b.bus + ' A<br>Main ' + b.main + ' A', find: 'Room for 125% × I_inv', rule: 'Main + 1.25·I_inv ≤ 1.2 × bus',
        solve: [b.bus + '×1.2 = ' + f(lim) + ' A', f(lim) + ' − ' + b.main + ' = <b>' + f(room) + ' A</b>'],
        check: 'The PV breaker must be at the opposite end of the busbar from the main to use this option.' };
    },
    field: function () {
      var b = busCase(), lim = 1.2 * b.bus, room = lim - b.main, I = room / 1.25;
      return { nec: 'NEC 705.12(B), 120% rule', q: 'A <b>' + b.bus + ' A busbar</b> is protected by a <b>' + b.main + ' A main</b>. Using the 120% rule, what is the <b>largest inverter continuous output current</b> you can connect?',
        svg: svgPanel(b.bus + ' A bus', b.main + ' A', '?'), answer: I, unit: 'A',
        distractors: [{ v: room, msg: 'That is the room for 125% of the inverter current. Divide by 1.25.' }, { v: room * 1.25, msg: 'Divide by 1.25, don\'t multiply.' }],
        hint: 'Room = 1.2 × bus − main. The inverter counts at 125%, so divide the room by 1.25.',
        known: 'Bus ' + b.bus + ' A<br>Main ' + b.main + ' A', find: 'Max I_inv', rule: 'Main + 1.25·I_inv ≤ 1.2 × bus',
        solve: [b.bus + '×1.2 − ' + b.main + ' = ' + f(room) + ' A', f(room) + ' ÷ 1.25 = <b>' + f(I) + ' A</b>'],
        check: f(I) + ' A × 240 V ≈ ' + f(I * 240 / 1000, 1) + ' kW of inverter on a 240 V service.' };
    },
    exam: function () {
      var bus = pick([200, 225]), I, need, mx, tries = 0;
      do { I = pick([32, 36, 40, 42, 47.5, 48, 50, 54]); need = 1.25 * I; mx = stdDown(1.2 * bus - need); tries++; }
      while (tries < 40 && (mx >= bus || need <= 0.2 * bus || Math.abs(1.2 * bus - need - mx) < 0.01));
      var main = bus, raw = 1.2 * bus - need;
      return { nec: 'NEC 705.12(B), 120% rule, 240.6(A)', q: 'A <b>' + bus + ' A busbar</b> with a <b>' + main + ' A main</b> must accept an inverter rated <b>' + f(I, 1) + ' A continuous output</b>. The 120% rule fails as-is. What is the <b>largest standard main breaker</b> (240.6(A)) that would make it pass? (Assume a load calculation supports it.)',
        svg: svgPanel(bus + ' A bus', '? A', f(I, 1) + ' A'), answer: mx, unit: 'A', exact: true,
        distractors: [{ v: raw, msg: 'Breakers come in standard sizes: round DOWN to the next standard rating (240.6(A)).' }, { v: stdUp(raw), msg: 'Rounding the main breaker UP would fail the 120% rule. Round down.' }, { v: stdDown(1.2 * bus - I), msg: 'The inverter current counts at 125%.' }],
        hint: 'Max main = 1.2 × bus − 1.25 × I_inv, then pick the next standard breaker size at or below that.',
        known: 'Bus ' + bus + ' A<br>I_inv ' + f(I, 1) + ' A<br>current main ' + main + ' A', find: 'Largest main breaker that passes', rule: 'Main ≤ 1.2·bus − 1.25·I_inv<br>round down to 240.6(A) size',
        solve: ['1.25×' + f(I, 1) + ' = ' + f(need) + ' A', f(1.2 * bus) + ' − ' + f(need) + ' = ' + f(raw) + ' A', '→ <b>' + mx + ' A</b>'],
        check: mx + ' + ' + f(need) + ' = ' + f(mx + need) + ' ≤ ' + f(1.2 * bus) + ' ✓. Downsizing the main needs a load calculation (Art. 220) showing the house fits on ' + mx + ' A.' };
    }
  };

  G.kwh = {
    basic: function () {
      var kw = rnd(3, 12, 0.1), psh = rnd(3.5, 6.5, 0.1), e = kw * psh;
      return { nec: 'Energy = power × time', q: 'A <b>' + f(kw, 1) + ' kW</b> array gets <b>' + f(psh, 1) + ' peak sun hours</b> per day. Ignoring losses, how many <b>kWh per day</b> does it make?',
        svg: '', answer: e, unit: 'kWh', hint: 'kWh = kW × hours. A peak sun hour is 1 kWh/m² of sunlight.',
        known: 'P = ' + f(kw, 1) + ' kW<br>PSH = ' + f(psh, 1) + ' h', find: 'Daily energy', rule: 'E = kW × PSH', solve: [f(kw, 1) + ' × ' + f(psh, 1) + ' = <b>' + f(e) + ' kWh</b>'],
        check: 'kW is a rate; kWh is an amount. Real output is lower once losses are included.' };
    },
    field: function () {
      var kw = rnd(4, 12, 0.1), psh = rnd(3.5, 6.5, 0.1), loss = pick([10, 12, 14, 15, 18]), e = kw * psh * 365 * (1 - loss / 100);
      return { nec: 'PVWatts-style estimate', q: 'Estimate <b>annual production</b>: <b>' + f(kw, 1) + ' kW DC</b>, <b>' + f(psh, 1) + ' peak sun hours/day</b> on average, and <b>' + loss + '% system losses</b>.',
        svg: '', answer: e, unit: 'kWh/yr',
        distractors: [{ v: kw * psh * 365, msg: 'Apply the system losses: × (1 − ' + loss / 100 + ').' }, { v: kw * psh * 365 * loss / 100, msg: 'Multiply by what\'s left after losses (1 − loss), not by the loss.' }],
        hint: 'kW × PSH × 365 × (1 − losses).',
        known: f(kw, 1) + ' kW, ' + f(psh, 1) + ' PSH<br>losses ' + loss + '%', find: 'Annual kWh', rule: 'E = kW × PSH × 365 × (1 − L)',
        solve: [f(kw, 1) + '×' + f(psh, 1) + '×365 = ' + f(kw * psh * 365, 0), '× ' + f(1 - loss / 100, 2) + ' = <b>' + f(e, 0) + ' kWh</b>'],
        check: 'A rule of thumb: 1 kW makes roughly 1,100–1,800 kWh/yr in the US. Here: ' + f(e / kw, 0) + ' kWh per kW. NREL PVWatts\' default loss is 14%.' };
    },
    exam: function () {
      var use = rnd(6000, 16000, 100), psh = rnd(3.8, 6.2, 0.1), loss = pick([12, 14, 15, 18]), W = pick([380, 400, 410, 420, 430, 440]);
      var kw = use / (psh * 365 * (1 - loss / 100)), mods = Math.ceil(kw * 1000 / W - 1e-9);
      return { nec: 'Sizing to offset usage', q: 'A home uses <b>' + f(use, 0) + ' kWh/yr</b>. The site averages <b>' + f(psh, 1) + ' peak sun hours</b>, with <b>' + loss + '% losses</b>. Using <b>' + W + ' W modules</b>, how many modules are needed to offset 100% of usage?',
        svg: '', answer: mods, unit: 'modules', exact: true,
        distractors: [{ v: Math.ceil(use / (psh * 365) * 1000 / W - 1e-9), msg: 'Include the losses: the array must be bigger to make up for them.' }, { v: Math.floor(kw * 1000 / W), msg: 'Round up so the array covers the full usage.' }],
        hint: 'Needed kW = annual kWh ÷ (PSH × 365 × (1 − losses)). Then modules = kW × 1000 ÷ W, rounded up.',
        known: f(use, 0) + ' kWh/yr<br>' + f(psh, 1) + ' PSH, ' + loss + '% loss<br>' + W + ' W modules', find: 'Module count', rule: 'kW = E ÷ (PSH·365·(1−L))<br>n = kW·1000 ÷ W → round up',
        solve: [f(psh, 1) + '×365×' + f(1 - loss / 100, 2) + ' = ' + f(psh * 365 * (1 - loss / 100), 1), f(use, 0) + ' ÷ ' + f(psh * 365 * (1 - loss / 100), 1) + ' = ' + f(kw, 2) + ' kW', f(kw * 1000, 0) + ' ÷ ' + W + ' → <b>' + mods + '</b>'],
        check: mods + ' × ' + W + ' W = ' + f(mods * W / 1000, 2) + ' kW ≥ ' + f(kw, 2) + ' kW ✓. Real proposals use PVWatts or SAM with hourly weather data.' };
    }
  };

  /* ---------- troubleshooting scenarios (hand-written, multiple choice) ---------- */
  var TROUBLE = [
    { lv: 'basic', q: 'Twelve strings of the same module, same orientation, mid-morning. One string reads <b>Voc 0 V</b> at the combiner (string side, fuse holder open). Its neighbours read about 560 V.',
      c: ['An open circuit in that string: an unmated or damaged connector or broken conductor', 'A shorted bypass diode in one module', 'Normal: Voc is zero until the inverter starts', 'Heavy soiling on that string'], a: 0,
      e: 'Zero volts with full sunlight means the circuit is open somewhere. Soiling or a shorted diode lowers Voc but doesn\'t take it to zero. Find the break by checking connectors and module leads, with proper PPE: the rest of the string is still energized.' },
    { lv: 'field', q: 'Two strings of 12 modules, same irradiance, cool morning. String A reads <b>Voc 571 V</b>; string B reads <b>Voc 555 V</b>, about 16 V lower. Module Voc is 47.6 V.',
      c: ['One bypass diode in string B is shorted, removing one-third of a module', 'String B has one fewer module', 'String B is shaded', 'The meter is out of calibration'], a: 0,
      e: 'A module usually has three bypass diodes, each across one third of the cells. 47.6 ÷ 3 ≈ 16 V, so a shorted diode fits. A missing module would be ≈ 48–52 V lower. Shade changes current far more than voltage. Isolate by measuring each module or using an IV curve tracer.' },
    { lv: 'basic', q: 'At solar noon, one string\'s <b>Isc is about half</b> of the identical neighbouring strings, but its <b>Voc is normal</b>.',
      c: ['Partial shading or heavy soiling on that string', 'An open connector', 'Reversed polarity', 'Too many modules in the string'], a: 0,
      e: 'Current is proportional to irradiance, while voltage barely changes with light level. Low current + normal voltage points to less light reaching the cells: shade, soiling, snow or debris. Look at the array before replacing anything.' },
    { lv: 'basic', q: 'Before closing the fuse holders on a new combiner, your meter reads <b>−548 V</b> on one string (red lead on the string\'s positive terminal position).',
      c: ['The string is landed with reversed polarity: do not close the fuse', 'Normal: DC meters always show negative', 'A ground fault on the negative conductor', 'The string is too long for cold weather'], a: 0,
      e: 'A negative reading on a string that should be positive means its conductors are swapped. Closing the fuse would put it in parallel backwards with the other strings: a dangerous fault. Fix the polarity first. This is why you verify polarity on every string before energizing.' },
    { lv: 'field', q: 'An inverter logs an <b>isolation / ground-fault error</b> on damp mornings and clears by noon. Insulation resistance on one string is low when wet and normal when dry.',
      c: ['Moisture getting into a damaged conductor, connector or module, creating leakage to ground', 'The inverter\'s MPPT is failing', 'The string is shaded in the morning', 'Utility voltage is too high'], a: 0,
      e: 'Faults that come and go with dew or rain point to insulation damage that only conducts when wet: a nicked wire against a rail, a water-filled connector, or a module with backsheet damage. Find it with an insulation resistance tester, string by string, following lockout/tagout and the inverter manual.' },
    { lv: 'field', q: 'An inverter shuts down with <b>"DC overvoltage"</b> only on the coldest clear winter mornings. The design used 14 modules of 49.5 V Voc on a 600 V inverter.',
      c: ['The string is too long: cold-corrected Voc exceeds the inverter\'s maximum', 'The string is too short for the MPPT range', 'Ground fault from frost', 'A blown string fuse'], a: 0,
      e: '14 × 49.5 = 693 V even at STC, before any cold correction. Voc rises as temperature falls (690.7), so cold mornings push it over the limit. Shorten the strings. Repeated overvoltage can destroy the inverter and void the warranty.' },
    { lv: 'field', q: 'On hot summer afternoons an inverter\'s output drops sharply or it falls out of MPPT. Strings are only <b>7 modules</b> (Vmp 34 V) on an inverter whose MPPT range starts at <b>250 V</b>.',
      c: ['The string is too short: hot Vmp falls below the MPPT window', 'The string is too long for cold weather', 'Grid overvoltage', 'An arc fault'], a: 0,
      e: '7 × 34 = 238 V at STC, already under 250 V, and heat lowers Vmp further (≈ −0.35 %/°C). Add modules per string so hot Vmp stays inside the MPPT window. This is the minimum-string-length check.' },
    { lv: 'exam', q: 'A string inverter trips on <b>"grid overvoltage"</b> on sunny afternoons. Voltage at the service is <b>248 V</b>; at the inverter terminals under full output it is <b>255 V</b>. The AC run is 140 ft of 10 AWG.',
      c: ['Voltage rise on the long, small AC conductors pushes the inverter over its trip setting', 'The DC strings are too long', 'A failed bypass diode', 'Reversed DC polarity'], a: 0,
      e: 'An exporting inverter must push current toward the grid, so its terminal voltage is higher than the service by I × R of the AC wiring. With an already-high utility voltage, a 7 V rise crosses the trip limit. Larger AC conductors or a shorter run reduce the rise; also ask the utility about service voltage.' },
    { lv: 'basic', q: 'A microinverter system: monitoring shows <b>one module at zero</b> all day while its neighbours on the same branch are normal.',
      c: ['That microinverter failed, or its DC connection to the module is open', 'The AC branch breaker is off', 'The main breaker is too small', 'The whole array is shaded'], a: 0,
      e: 'The rest of the branch is working, so the AC trunk and breaker are fine. The fault is local: the micro itself, the module, or the connection between them. Check the module\'s DC leads and the micro\'s status before replacing it.' },
    { lv: 'basic', q: 'A microinverter system: <b>every module on one branch circuit</b> reports zero, while a second branch works normally.',
      c: ['The branch\'s AC breaker tripped, or the trunk cable is open near its start', 'Every microinverter on that branch failed at once', 'Heavy soiling', 'A shorted bypass diode'], a: 0,
      e: 'Microinverters need grid voltage to operate, so losing AC to a branch takes every unit on it offline. Check the breaker, the AC disconnect and the trunk-cable connections first. Find out why it tripped before you reset it.' },
    { lv: 'field', q: 'A thermal camera shows <b>one MC4 connection at 78 °C</b>; similar connectors nearby are about 40 °C. Current is normal.',
      c: ['A high-resistance connection: not fully mated, poorly crimped or cross-mated brands', 'Normal: connectors run hot in the sun', 'A module with low Voc', 'Inverter clipping'], a: 0,
      e: 'A hot spot at one connection is I²R heating from high contact resistance. These can turn into arcs and fires. Replace both halves with matching, listed connectors (same manufacturer and type) and crimp them with the right tool.' },
    { lv: 'exam', q: 'Thirty seconds after a firefighter presses the <b>rapid-shutdown initiator</b>, you measure <b>560 V DC</b> on the PV conductors at the inverter, outside the array boundary.',
      c: ['Rapid shutdown isn\'t working; outside the array boundary it must drop to 30 V or less within 30 s', 'Normal: rapid shutdown only affects AC', 'Normal: conductors can stay at full voltage for 10 minutes', 'The modules are too cold'], a: 0,
      e: 'NEC 690.12(B)(1) limits controlled conductors outside the array boundary to 30 V within 30 s of initiation. 560 V means the shutdown devices or their signal aren\'t working. The system isn\'t compliant and is unsafe for responders. Check the transmitter, the wiring and the MLPE (module-level power electronics) status.' },
    { lv: 'field', q: 'An inverter repeatedly logs an <b>arc-fault (AFCI)</b> error and restarts. During inspection you find a DC connector that isn\'t fully latched.',
      c: ['A series arc at the loose connection', 'Normal arc from the inverter switching', 'Ground fault in the AC conductors', 'Overvoltage from cold weather'], a: 0,
      e: 'A partly mated connector can arc as current flows through a poor contact, and 690.11 arc-fault protection exists to catch exactly that. De-energize per procedure, replace damaged connector halves, mate them fully, and inspect for heat damage.' },
    { lv: 'basic', q: 'On a <b>−5 °C</b> clear morning, a module rated <b>Voc 49.5 V</b> (−0.27 %/°C) measures <b>53.4 V</b> open circuit.',
      c: ['Normal: cold raises Voc (49.5 × 1.081 ≈ 53.5 V)', 'Defective module: Voc should never exceed the label', 'The meter is reading AC', 'A shorted bypass diode'], a: 0,
      e: 'ΔT = −5 − 25 = −30 °C. 1 + (−0.0027 × −30) = 1.081. 49.5 × 1.081 ≈ 53.5 V. A reading above the label on a cold morning is expected, which is why 690.7 requires the cold correction.' },
    { lv: 'field', q: 'A string has normal Voc, but your clamp meter shows <b>0 A</b> in strong sun. The inverter is running and the other strings carry about 11 A each.',
      c: ['That string\'s fuse is blown or its fuse holder is open', 'The modules are too hot', 'The string is shaded', 'Utility voltage is too low'], a: 0,
      e: 'Normal Voc proves the modules make voltage, so something is stopping current from flowing out of the string: an open fuse, holder or disconnect on that circuit. Find out why the fuse blew (fault current from the other strings, a damaged conductor) before you replace it.' },
    { lv: 'exam', q: 'An IR scan shows <b>one cell about 25 °C hotter</b> than the rest of the module. A bird dropping covers that cell.',
      c: ['Partial shading forces the cell into reverse bias and it heats up (hot spot)', 'The cell is producing extra power', 'Inverter clipping', 'An AC voltage-rise problem'], a: 0,
      e: 'A shaded cell can\'t carry the string current, so it becomes reverse-biased and dissipates power as heat until a bypass diode conducts. Clean the module and re-scan. A hot spot that stays after cleaning suggests a cracked or damaged cell: document it for a warranty claim.' }
  ];
  G.trouble = function (diff) {
    var pool = TROUBLE.map(function (s, i) { return [s, i]; });
    var preferred = pool.filter(function (p) { return p[0].lv === diff; });
    var p = pick(Math.random() < 0.6 && preferred.length ? preferred : pool);
    var sc = p[0], order = shuffle([0, 1, 2, 3]);
    return { mc: true, sid: p[1], nec: 'Field diagnosis', q: '<span class="shr-k">Symptom</span> ' + sc.q + ' <b>What is the most likely cause?</b>',
      choices: order.map(function (i) { return sc.c[i]; }), correct: order.indexOf(sc.a), unit: '',
      hint: 'Ask what each measurement proves: voltage proves the cells see light and the circuit is closed to the meter; current depends on irradiance and a complete path.',
      known: 'The symptom and measurements above', find: 'Most likely cause', rule: 'Voltage ↔ temperature & circuit continuity<br>Current ↔ irradiance & complete path',
      solve: ['<span class="shr-plain">' + sc.c[sc.a] + '</span>'], check: sc.e };
  };

  function generate(topic, diff) {
    var p = topic === 'trouble' ? G.trouble(diff) : G[topic][diff]();
    p.topic = topic; p.diff = diff;
    return p;
  }
  SH._refresherGenerate = generate; // exposed for tests

  /* ======================= persistence ======================= */
  var KEY_DIFF = 'refresher.diff', KEY_M = 'refresher.mastery', KEY_MISS = 'refresher.missed';
  function mastery() { return store().get(KEY_M, {}) || {}; }
  function bars(id) {
    var m = mastery()[id]; if (!m || !m.recent || !m.recent.length) return 0;
    var r = m.recent.slice(-6), good = r.filter(Boolean).length;
    return good >= 5 ? 3 : good >= 3 ? 2 : good >= 1 ? 1 : 0;
  }
  function record(topic, right) {
    var all = mastery(), m = all[topic] || { right: 0, total: 0, recent: [] };
    m.total++; if (right) m.right++;
    m.recent = (m.recent || []).concat(right ? 1 : 0).slice(-10);
    all[topic] = m; store().set(KEY_M, all);
    var miss = store().get(KEY_MISS, {}) || {};
    if (!right) miss[topic] = (miss[topic] || 0) + 1;
    else if (miss[topic]) { miss[topic]--; if (miss[topic] <= 0) delete miss[topic]; }
    store().set(KEY_MISS, miss);
  }

  /* ======================= session state (in memory) ======================= */
  var S = { list: [], hist: [], pos: -1, right: 0, done: 0, streak: 0, best: 0, topic: null, diff: null, exam: null, timer: null, el: null, keyBound: false };

  function pickMixedTopic() {
    var miss = store().get(KEY_MISS, {}) || {}, w = [];
    TOPICS.forEach(function (t) { w.push([t.id, 1 + (miss[t.id] || 0) * 2 + (3 - bars(t.id)) * 0.5]); });
    var tot = w.reduce(function (a, b) { return a + b[1]; }, 0), r = Math.random() * tot;
    for (var i = 0; i < w.length; i++) { r -= w[i][1]; if (r <= 0) return w[i][0]; }
    return 'ohms';
  }
  function newProblem(mode, diff) {
    var topic = mode === 'mixed' || mode === 'exam' ? pickMixedTopic() : mode;
    var p = generate(topic, diff);
    p.mode = mode; p.state = 'open'; p.input = ''; p.hintShown = false; p.n = 0;
    return p;
  }

  /* ======================= CSS ======================= */
  function injectCSS() {
    if (document.getElementById('sh-refresher-css')) return;
    var st = document.createElement('style'); st.id = 'sh-refresher-css';
    st.textContent = [
      '.shr .side .shr-title{font-weight:700;color:var(--heading);font-size:15px}',
      '.shr .shr-diff{display:flex;background:var(--card);border:1px solid var(--rule);border-radius:9px;padding:3px;gap:3px;margin-top:6px}',
      '.shr .shr-diff button{flex:1;text-align:center;font-size:12.5px;padding:6px 0;border-radius:6px;color:var(--ink2);background:none;border:0}',
      '.shr .shr-diff button.on{background:var(--navy);color:var(--paper);font-weight:600}',
      '.shr .side .item .shr-m{margin-left:auto;display:flex;gap:2px;flex:none}',
      '.shr .shr-m i{width:6px;height:14px;border-radius:2px;background:var(--rule);display:block}',
      '.shr .shr-m i.f{background:var(--sun)}',
      '.shr .shr-grid{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:28px;max-width:1200px}',
      '.shr .shr-pc{background:var(--card);border:1px solid var(--rule);border-radius:16px;overflow:hidden}',
      '.shr .shr-ph{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;padding:14px 22px;border-bottom:1px solid var(--rule);font-family:var(--sans);font-size:13px;color:var(--ink2)}',
      '.shr .shr-ph .shr-new{margin-left:auto;background:none;border:0;color:var(--ink2);font-size:13px;padding:2px 0}',
      '.shr .shr-ph .shr-new:hover{color:var(--ink)}',
      '.shr .shr-pb{padding:22px 24px 8px}',
      '.shr .shr-q{font-family:var(--serif);font-size:19px;line-height:1.6;margin-bottom:14px}',
      '.shr .shr-k{font-family:var(--sans);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--sun-ink);font-weight:700;margin-right:4px}',
      '.shr .shr-svg{width:100%;max-height:220px;display:block;margin:4px 0 6px;font-family:var(--sans);font-size:11px}',
      '.shr .shr-svg .mod{fill:var(--navy)}',
      '.shr .shr-svg .t1{fill:var(--heading);font-weight:700;font-size:12.5px}',
      '.shr .shr-svg .t1w{fill:var(--paper);font-weight:700;font-size:11px}',
      '.shr .shr-svg .t2{fill:var(--ink2)}',
      '.shr .shr-svg .jmp{stroke:var(--sun);stroke-width:3;fill:none}',
      '.shr .shr-svg .dot{fill:var(--sun)}',
      '.shr .shr-svg .cond{stroke:var(--navy);stroke-width:5}',
      '.shr .shr-svg .box{fill:var(--card);stroke:var(--navy);stroke-width:2.5}',
      '.shr .shr-svg .pos{stroke:var(--red);stroke-width:3;fill:none}',
      '.shr .shr-svg .neg{stroke:var(--ink);stroke-width:3;fill:none}',
      '.shr .shr-svg .ac{stroke:var(--ink);stroke-width:3;fill:none}',
      '.shr .shr-svg .dim{stroke:var(--ink2);stroke-width:1.2;fill:none}',
      '.shr .shr-svg .res{stroke:var(--sun);stroke-width:3;fill:none}',
      '.shr .shr-svg .cold{fill:var(--series-1)}',
      '.shr .shr-svg .bus{fill:var(--sun)}',
      '.shr .shr-svg .brk{fill:var(--navy)}',
      '.shr .shr-svg .brkpv{fill:var(--sun-soft);stroke:var(--sun);stroke-width:2}',
      '.shr .shr-svg .ld{fill:var(--paper2);stroke:var(--rule)}',
      '.shr .shr-ans{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;font-family:var(--sans);margin:18px 0 10px}',
      '.shr .shr-box{display:flex;align-items:center;border:2px solid var(--rule);background:var(--card);border-radius:10px;padding:0 14px;width:220px;max-width:100%}',
      '.shr .shr-box:focus-within{border-color:var(--navy);box-shadow:0 0 0 3px var(--navy-soft)}',
      '.shr .shr-box input{border:0;background:transparent;font:600 18px var(--sans);color:var(--ink);padding:10px 0;width:100%;min-width:0;outline:none}',
      '.shr .shr-box .u{margin-left:8px;color:var(--ink2);font-weight:500;font-size:14px;white-space:nowrap}',
      '.shr .shr-box.right{border-color:var(--green);background:var(--green-soft)}',
      '.shr .shr-box.wrong{border-color:var(--red);background:var(--red-soft)}',
      '.shr .shr-res{font-weight:700;font-size:15px}',
      '.shr .shr-res.right{color:var(--green)} .shr .shr-res.wrong{color:var(--red)}',
      '.shr .shr-res small{display:block;font-weight:500;color:var(--ink2);font-size:13px;max-width:440px;line-height:1.45}',
      '.shr .shr-ghost{margin-left:auto;border:1px solid var(--rule);border-radius:9px;padding:9px 14px;font-size:13.5px;color:var(--ink2);background:var(--card)}',
      '.shr .shr-ghost:hover{border-color:var(--ink2);color:var(--ink)}',
      '.shr .shr-hint{font-family:var(--sans);font-size:14px;background:var(--sun-soft);color:var(--ink);border-radius:9px;padding:10px 14px;margin:6px 0 12px;line-height:1.5}',
      '.shr .shr-hint b{color:var(--sun-ink)}',
      '.shr .shr-opts{font-family:var(--sans);margin:8px 0 6px}',
      '.shr .shr-opt{border:1px solid var(--rule);border-radius:9px;padding:10px 14px;margin-bottom:8px;display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:var(--card);color:var(--ink);font-size:15px;line-height:1.45}',
      '.shr .shr-opt:hover:not(:disabled){border-color:var(--ink2)}',
      '.shr .shr-opt .l{width:24px;height:24px;flex:none;border-radius:50%;border:1px solid var(--rule);display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--ink2)}',
      '.shr .shr-opt.right{border-color:var(--green);background:var(--green-soft)} .shr .shr-opt.right .l{background:var(--green);border-color:var(--green);color:var(--card)}',
      '.shr .shr-opt.wrong{border-color:var(--red);background:var(--red-soft)} .shr .shr-opt.wrong .l{background:var(--red);border-color:var(--red);color:var(--card)}',
      '.shr .shr-opt:disabled{cursor:default}',
      '.shr .shr-method{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-top:1px solid var(--rule);margin-top:16px}',
      '.shr .shr-method>div{padding:14px 14px 16px;border-right:1px solid var(--rule);font-family:var(--sans);font-size:13px;line-height:1.5;min-width:0}',
      '.shr .shr-method>div:last-child{border-right:0}',
      '.shr .shr-method>div>b{display:flex;align-items:center;gap:7px;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--navy);margin-bottom:6px}',
      '.shr .shr-method>div>b i{font-style:normal;width:20px;height:20px;border-radius:50%;background:var(--navy);color:var(--paper);display:grid;place-items:center;font-size:11px;flex:none}',
      '.shr .shr-method .mono{font-size:12px;color:var(--ink);overflow-wrap:anywhere}',
      '.shr .shr-method .shr-plain{font-family:var(--sans);font-weight:600}',
      '.shr .shr-locked{font-family:var(--sans);font-size:13px;color:var(--ink2);border-top:1px solid var(--rule);padding:12px 24px;margin-top:12px}',
      '.shr .shr-next{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}',
      '.shr .shr-next .shr-ch{margin-left:auto}',
      '.shr .shr-aside .card{margin-bottom:16px;font-family:var(--sans);font-size:13.5px}',
      '.shr .shr-ring{display:flex;align-items:center;gap:14px}',
      '.shr .shr-ring b{font-size:28px;color:var(--heading);display:block;line-height:1.1}',
      '.shr .shr-ring .trk{stroke:var(--paper2)} .shr .shr-ring .arc{stroke:var(--green)}',
      '.shr .shr-hist{display:flex;flex-wrap:wrap;gap:4px;margin-top:10px}',
      '.shr .shr-hist i{width:18px;height:18px;border-radius:4px;background:var(--green-soft);border:1px solid var(--green);opacity:.75}',
      '.shr .shr-hist i.x{background:var(--red-soft);border-color:var(--red)}',
      '.shr .shr-hist i.cur{background:var(--card);border:1px dashed var(--ink2)}',
      '.shr .shr-fl{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid var(--rule);font-family:var(--mono);font-size:12.5px}',
      '.shr .shr-fl:first-of-type{border-top:0}',
      '.shr .shr-fl span{color:var(--ink2);font-family:var(--sans)}',
      '.shr .shr-rev a{color:var(--ink);font-weight:600}',
      '.shr .shr-rev li{margin:4px 0;color:var(--ink2)}',
      '.shr .shr-rev ul{margin:6px 0 0;padding-left:18px}',
      '.shr .shr-timer{font-family:var(--mono);font-weight:700;color:var(--heading)}',
      '.shr .shr-timer.low{color:var(--red)}',
      '.shr .shr-mob{display:none;gap:8px;margin-bottom:14px;font-family:var(--sans)}',
      '.shr .shr-mob select{flex:1;border:1px solid var(--rule);border-radius:8px;background:var(--card);color:var(--ink);font:500 14px var(--sans);padding:8px}',
      '.shr .shr-sum table{margin:12px 0}',
      '.shr .shr-sum .big{font-size:40px;font-weight:700;color:var(--heading);font-family:var(--sans)}',
      '@media (max-width:1180px){.shr .shr-grid{grid-template-columns:1fr}.shr .shr-aside{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.shr .shr-aside .card{margin:0}}',
      '@media (max-width:900px){.shr .shr-mob{display:flex}.shr .shr-method{grid-template-columns:1fr 1fr}.shr .shr-method>div{border-bottom:1px solid var(--rule)}.shr .shr-pb{padding:18px 16px 6px}.shr .shr-ph{padding:12px 16px}.shr .shr-ghost{margin-left:0}}',
      '@media (max-width:520px){.shr .shr-method{grid-template-columns:1fr}.shr .shr-method>div{border-right:0}.shr .shr-q{font-size:17.5px}.shr .shr-next .shr-ch{margin-left:0}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ======================= rendering ======================= */
  function h(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function meter(n) { var s = '<span class="shr-m" aria-label="mastery ' + n + ' of 3">'; for (var i = 0; i < 3; i++) s += '<i' + (i < n ? ' class="f"' : '') + '></i>'; return s + '</span>'; }
  function modeName(m) { return m === 'mixed' ? 'Mixed review' : m === 'exam' ? 'Timed exam drill' : TOPIC[m].short; }

  function sideHTML(mode, diff) {
    var s = '<div class="shr-title">Refresher</div><div class="sub">Unlimited practice problems with new numbers every time</div>' +
      '<h4>Difficulty</h4><div class="shr-diff" role="group" aria-label="Difficulty">' +
      DIFFS.map(function (d) { return '<button data-diff="' + d[0] + '" class="' + (d[0] === diff ? 'on' : '') + '" aria-pressed="' + (d[0] === diff) + '">' + d[1] + '</button>'; }).join('') + '</div>' +
      '<h4>Topics</h4>';
    TOPICS.forEach(function (t) { s += '<a class="item' + (mode === t.id ? ' on' : '') + '" href="#/refresher/' + t.id + '"><span>' + t.name + '</span>' + meter(bars(t.id)) + '</a>'; });
    s += '<h4>Modes</h4><a class="item' + (mode === 'mixed' ? ' on' : '') + '" href="#/refresher/mixed">⟳ Mixed review</a>' +
      '<a class="item' + (mode === 'exam' ? ' on' : '') + '" href="#/refresher/exam">⏱ Timed exam drill</a>';
    return s;
  }

  function mobHTML(mode, diff) {
    return '<div class="shr-mob"><select data-mob="topic" aria-label="Topic">' +
      TOPICS.map(function (t) { return '<option value="' + t.id + '"' + (t.id === mode ? ' selected' : '') + '>' + t.short + '</option>'; }).join('') +
      '<option value="mixed"' + (mode === 'mixed' ? ' selected' : '') + '>⟳ Mixed review</option><option value="exam"' + (mode === 'exam' ? ' selected' : '') + '>⏱ Timed exam drill</option></select>' +
      '<select data-mob="diff" aria-label="Difficulty">' + DIFFS.map(function (d) { return '<option value="' + d[0] + '"' + (d[0] === diff ? ' selected' : '') + '>' + d[1] + '</option>'; }).join('') + '</select></div>';
  }

  function methodHTML(p) {
    return '<div class="shr-method">' +
      '<div><b><i>1</i>Known</b>' + p.known + '</div>' +
      '<div><b><i>2</i>Find</b>' + p.find + '</div>' +
      '<div><b><i>3</i>Rule</b>' + p.rule + '</div>' +
      '<div><b><i>4</i>Solve</b><span class="mono">' + p.solve.join('<br>') + '</span></div>' +
      '<div><b><i>5</i>Check</b>' + p.check + '</div></div>';
  }

  function resultHTML(p) {
    if (p.state === 'open') return '';
    if (p.state === 'right') return '<span class="shr-res right">✓ Correct, nice work' + (p.mc ? '' : '<small>Answer: ' + fmtAns(p) + '</small>') + '</span>';
    var why = p.why ? '<small>' + p.why + '</small>' : '';
    return '<span class="shr-res wrong">✕ Not quite. ' + (p.mc ? '' : 'Answer: ' + fmtAns(p)) + why + '</span>';
  }
  function fmtAns(p) { return p.exact ? String(p.answer) + ' ' + p.unit : f(p.answer, Math.abs(p.answer) >= 1000 ? 0 : 2) + ' ' + p.unit; }

  function problemHTML(p) {
    var t = TOPIC[p.topic];
    var locked = p.state !== 'open';
    var body = '<div class="shr-q">' + p.q + '</div>' + (p.svg || '');
    if (p.mc) {
      body += '<div class="shr-opts" role="group">' + p.choices.map(function (c, i) {
        var cls = '';
        if (locked) { if (i === p.correct) cls = ' right'; else if (i === p.picked) cls = ' wrong'; }
        return '<button class="shr-opt' + cls + '" data-opt="' + i + '"' + (locked ? ' disabled' : '') + '><span class="l">' + 'ABCD'[i] + '</span><span>' + c + '</span></button>';
      }).join('') + '</div>';
      body += '<div class="shr-ans">' + resultHTML(p) + (locked ? '' : '<button class="shr-ghost" data-act="hint">Show hint</button>') + '</div>';
    } else {
      var cls = p.state === 'right' ? ' right' : p.state === 'wrong' ? ' wrong' : '';
      body += '<div class="shr-ans"><label class="shr-box' + cls + '"><span class="sr-only">Your answer</span><input data-ans inputmode="decimal" autocomplete="off" placeholder="Your answer" value="' + String(p.input).replace(/"/g, '') + '"' + (locked ? ' readonly' : '') + '><span class="u">' + p.unit + '</span></label>' +
        (locked ? resultHTML(p) : '<button class="btn p" data-act="check">Check</button>') +
        (locked ? '' : '<button class="shr-ghost" data-act="hint">Show hint</button>') + '</div>';
    }
    if (p.hintShown && !locked) body += '<div class="shr-hint"><b>Hint:</b> ' + p.hint + '</div>';
    var tags = '<span class="tag">' + t.short + '</span><span class="tag s">' + DIFFNAME[p.diff] + '</span><span>' + p.nec + '</span>' +
      (!locked && p.mode !== 'exam' ? '<button class="shr-new" data-act="new" title="Same kind of problem, new numbers">↻ New numbers</button>' : '');
    return '<div class="shr-pc"><div class="shr-ph">' + tags + '</div><div class="shr-pb">' + body + '</div>' +
      (locked ? methodHTML(p) : '<div class="shr-locked">The 5-step solution (Known → Find → Rule → Solve → Check) appears after you check your answer.</div>') + '</div>';
  }

  function asideHTML() {
    var pct = S.done ? S.right / S.done : 0, dash = Math.round(pct * 100);
    var hist = S.hist.slice(-24).map(function (r) { return '<i class="' + (r.right ? '' : 'x') + '" title="' + TOPIC[r.topic].short + (r.right ? ': correct' : ': missed') + '"></i>'; }).join('');
    var cur = current();
    if (cur && cur.state === 'open') hist += '<i class="cur" title="current"></i>';
    var miss = store().get(KEY_MISS, {}) || {}, mk = Object.keys(miss).filter(function (k) { return TOPIC[k]; }).sort(function (a, b) { return miss[b] - miss[a]; });
    var rev = mk.length ? '<div style="color:var(--ink2);line-height:1.5">Missed recently. These come up more often in Mixed review.</div><ul>' +
      mk.map(function (k) { return '<li><a href="#/refresher/' + k + '">' + TOPIC[k].short + '</a> · ' + miss[k] + ' to review</li>'; }).join('') + '</ul>'
      : '<div style="color:var(--ink2);line-height:1.5">Nothing yet. Topics you miss show up here, and Mixed review brings them back until you get them right.</div>';
    return '<div class="card"><h5>This session</h5><div class="shr-ring"><svg width="64" height="64" viewBox="0 0 36 36" aria-hidden="true"><circle class="trk" cx="18" cy="18" r="15.9" fill="none" stroke-width="4"/>' +
      (S.done ? '<circle class="arc" cx="18" cy="18" r="15.9" fill="none" stroke-width="4" stroke-dasharray="' + dash + ' 100" transform="rotate(-90 18 18)" stroke-linecap="round"/>' : '') +
      '</svg><div><b>' + S.right + ' / ' + S.done + '</b>correct' + (S.streak >= 2 ? ' · 🔥 ' + S.streak + ' in a row' : '') + '</div></div><div class="shr-hist">' + hist + '</div></div>' +
      '<div class="card"><h5>Formula card</h5>' +
      '<div class="shr-fl"><span>Ohm\'s law</span>V = I × R</div><div class="shr-fl"><span>Power</span>P = V × I</div>' +
      '<div class="shr-fl"><span>Cold Voc</span>Voc×[1+β(T−25)]</div>' +
      '<div class="shr-fl"><span>Max circuit current</span>Isc × 1.25</div><div class="shr-fl"><span>Min ampacity</span>Imax × 1.25</div>' +
      '<div class="shr-fl"><span>Voltage drop (1φ)</span>2·L·I·R / 1000</div><div class="shr-fl"><span>120% rule</span>bus×1.2 ≥ main+1.25·Iinv</div>' +
      '<div class="shr-fl"><span>Energy</span>kW × PSH × (1−L)</div></div>' +
      '<div class="card shr-rev"><h5>Review later</h5>' + rev + '</div>';
  }

  function render(el, params) {
    injectCSS();
    S.el = el;
    var mode = (params && params[0]) || 'mixed';
    if (!TOPIC[mode] && mode !== 'mixed' && mode !== 'exam') mode = 'mixed';
    var diff = store().get(KEY_DIFF, 'field');
    if (!DIFFNAME[diff]) diff = 'field';
    if (S.timer) { clearInterval(S.timer); S.timer = null; }

    if (mode === 'exam') {
      if (!S.exam || S.exam.diff !== diff) startExam(diff);
    } else if (S.topic !== mode || S.diff !== diff || S.pos < 0 || S.list[S.pos].mode !== mode) {
      // keep the session score, start a new problem for this topic
      var p = newProblem(mode, diff); S.list.push(p); S.pos = S.list.length - 1;
    }
    S.topic = mode; S.diff = diff;
    draw();
    bindKeys();
  }

  function startExam(diff) {
    var qs = [], used = {};
    for (var i = 0; i < 10; i++) {
      var p = null;
      for (var k = 0; k < 8; k++) { p = newProblem('exam', diff); if (!(p.mc && used[p.sid])) break; }
      if (p.mc) used[p.sid] = 1;
      p.n = i + 1; qs.push(p);
    }
    S.exam = { qs: qs, pos: 0, start: Date.now(), limit: 20 * 60 * 1000, finished: false, diff: diff };
  }

  function current() { return S.topic === 'exam' ? (S.exam && S.exam.qs[S.exam.pos]) : S.list[S.pos]; }

  function draw() {
    var el = S.el, mode = S.topic, diff = S.diff, p = current();
    var t = TOPIC[p.topic];
    var crumb, main;
    if (mode === 'exam') {
      var ex = S.exam;
      crumb = 'Refresher › Timed exam drill › ' + (ex.finished ? 'Results' : 'Problem ' + (ex.pos + 1) + ' of 10') + ' · <span class="shr-timer" data-timer></span>';
      main = ex.finished ? examSummary() : problemHTML(p) + examNav();
    } else {
      crumb = 'Refresher › ' + modeName(mode) + (mode === 'mixed' ? ' › ' + t.short : '') + ' › Problem ' + S.list.slice(0, S.pos + 1).filter(function (q) { return q.mode === mode; }).length;
      main = problemHTML(p) +
        '<div class="callout tip" style="margin-top:22px"><div class="ic">✓</div><div><b class="t">The 5-step method</b>Every problem in the Refresher uses the same steps: Known → Find → Rule → Solve → Check. It works on the NABCEP exam, and it works when you\'re staring at a dead inverter on a roof.</div></div>' +
        '<div class="shr-next"><button class="btn s" data-act="prev"' + (S.pos <= 0 ? ' disabled' : '') + '>← Previous</button>' +
        '<button class="btn p" data-act="next">Next problem →</button>' +
        '<a class="btn s shr-ch" href="#/ch/' + t.ch + '">Read the chapter: ' + t.chl + ' ↗</a></div>';
    }
    el.innerHTML = '<div class="split shr"><aside class="side">' + sideHTML(mode, diff) + '</aside>' +
      '<div class="content">' + mobHTML(mode, diff) + '<div class="shr-grid"><main><div class="crumb ui">' + crumb + '</div>' + main + '</main>' +
      '<aside class="shr-aside">' + asideHTML() + '</aside></div></div></div>';
    wire();
    if (mode === 'exam') tickStart();
    var inp = el.querySelector('[data-ans]:not([readonly])');
    if (inp && S.focusAns) inp.focus({ preventScroll: true });
    S.focusAns = false;
  }

  function examNav() {
    var ex = S.exam, p = ex.qs[ex.pos], last = ex.pos === 9;
    return '<div class="shr-next"><button class="btn s" data-act="prev"' + (ex.pos === 0 ? ' disabled' : '') + '>← Previous</button>' +
      '<button class="btn p" data-act="next">' + (last ? (p.state === 'open' ? 'Skip & finish →' : 'See results →') : (p.state === 'open' ? 'Skip →' : 'Next problem →')) + '</button>' +
      '<button class="btn s shr-ch" data-act="finish">Finish drill</button></div>';
  }

  function examSummary() {
    var ex = S.exam, right = ex.qs.filter(function (q) { return q.state === 'right'; }).length;
    var secs = Math.round(((ex.end || Date.now()) - ex.start) / 1000);
    var rows = ex.qs.map(function (q, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + TOPIC[q.topic].short + '</td><td>' + (q.state === 'right' ? '<b style="color:var(--green)">✓</b>' : q.state === 'wrong' ? '<b style="color:var(--red)">✕</b>' : '<span style="color:var(--ink2)">skipped</span>') +
        '</td><td><button class="btn s" style="padding:4px 10px;font-size:12.5px" data-review="' + i + '">Review</button></td></tr>';
    }).join('');
    var pct = Math.round(right / 10 * 100);
    return '<div class="shr-pc shr-sum"><div class="shr-ph"><span class="tag">Timed exam drill</span><span class="tag s">' + DIFFNAME[ex.diff] + '</span><span>10 questions</span></div><div class="shr-pb">' +
      '<div class="big">' + right + ' / 10</div><div style="font-family:var(--sans);color:var(--ink2)">' + pct + '% in ' + Math.floor(secs / 60) + ' min ' + (secs % 60) + ' s' +
      (ex.timeout ? ' · time ran out' : '') + '. ' + (pct >= 70 ? 'Solid: that\'s passing territory for most practice exams.' : 'Review the misses below, then try another drill.') + '</div>' +
      '<div class="tablewrap"><table><thead><tr><th>#</th><th>Topic</th><th>Result</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="shr-next" style="margin-bottom:14px"><button class="btn p" data-act="restart">Start a new drill</button><a class="btn s" href="#/refresher/mixed">Mixed review</a></div></div></div>';
  }

  function fmtTime(ms) { ms = Math.max(0, ms); var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function tickStart() {
    var ex = S.exam;
    function tick() {
      var node = S.el && S.el.querySelector('[data-timer]');
      if (!node || !document.body.contains(node)) { clearInterval(S.timer); S.timer = null; return; }
      if (ex.finished) { node.textContent = 'done'; clearInterval(S.timer); S.timer = null; return; }
      var left = ex.limit - (Date.now() - ex.start);
      node.textContent = '⏱ ' + fmtTime(left) + ' left';
      node.classList.toggle('low', left < 60000);
      if (left <= 0) { ex.timeout = true; finishExam(); }
    }
    tick();
    if (!ex.finished) S.timer = setInterval(tick, 1000);
  }
  function finishExam() {
    var ex = S.exam; if (ex.finished) return;
    ex.finished = true; ex.end = Date.now();
    if (S.timer) { clearInterval(S.timer); S.timer = null; }
    draw();
  }

  /* ---------- checking ---------- */
  function within(x, target) { return Math.abs(x - target) <= Math.max(0.01 * Math.abs(target), 0.05); }
  function grade(p, right) {
    p.state = right ? 'right' : 'wrong';
    S.done++;
    if (right) { S.right++; S.streak++; S.best = Math.max(S.best, S.streak); } else S.streak = 0;
    record(p.topic, right);
    S.hist.push({ topic: p.topic, right: right });
  }
  function check() {
    var p = current(); if (!p || p.state !== 'open' || p.mc) return;
    var inp = S.el.querySelector('[data-ans]'); var raw = inp ? inp.value : '';
    var x = num(raw);
    if (!isFinite(x)) { if (inp) { inp.focus(); inp.placeholder = 'Enter a number'; } return; }
    p.input = raw;
    var right = p.exact ? Math.abs(x - p.answer) < 1e-6 : within(x, p.answer);
    p.why = '';
    if (!right && p.distractors) {
      for (var i = 0; i < p.distractors.length; i++) {
        var d = p.distractors[i];
        if (isFinite(d.v) && !within(d.v, p.answer) && (p.exact ? Math.abs(x - d.v) < 1e-6 : within(x, d.v))) { p.why = d.msg; break; }
      }
    }
    if (!right && !p.why && p.exact && within(x, p.answer)) p.why = 'This one needs a whole number.';
    grade(p, right);
    draw();
    focusPrimary();
  }
  function pickOpt(i) {
    var p = current(); if (!p || p.state !== 'open' || !p.mc) return;
    p.picked = i; grade(p, i === p.correct); draw(); focusPrimary();
  }
  function focusPrimary() { var b = S.el.querySelector('[data-act="next"]'); if (b) b.focus({ preventScroll: true }); }

  function next() {
    if (S.topic === 'exam') {
      var ex = S.exam;
      if (ex.finished) return;
      if (ex.pos === 9) { finishExam(); return; }
      ex.pos++; S.focusAns = true; draw(); return;
    }
    if (S.pos < S.list.length - 1 && S.list[S.pos + 1].mode === S.topic) { S.pos++; }
    else { var p = newProblem(S.topic, S.diff); S.list.push(p); S.pos = S.list.length - 1; }
    S.focusAns = true; draw();
  }
  function prev() {
    if (S.topic === 'exam') { if (S.exam.pos > 0) { S.exam.pos--; draw(); } return; }
    if (S.pos > 0) { S.pos--; draw(); }
  }
  function renew() {
    var p = current(); if (!p || p.state !== 'open' || S.topic === 'exam') return;
    var keepTopic = p.topic;
    var np = S.topic === 'mixed' ? generate(keepTopic, S.diff) : newProblem(S.topic, S.diff);
    np.mode = S.topic; np.state = 'open'; np.input = ''; np.hintShown = false;
    S.list[S.pos] = np; S.focusAns = true; draw();
  }

  function wire() {
    var el = S.el;
    el.querySelectorAll('[data-diff]').forEach(function (b) {
      b.addEventListener('click', function () { setDiff(b.getAttribute('data-diff')); });
    });
    el.querySelectorAll('.side a.item').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
    });
    var mt = el.querySelector('[data-mob="topic"]'), md = el.querySelector('[data-mob="diff"]');
    if (mt) mt.addEventListener('change', function () { go('#/refresher/' + mt.value); });
    if (md) md.addEventListener('change', function () { setDiff(md.value); });
    el.querySelectorAll('[data-act]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        var a = b.getAttribute('data-act');
        if (a === 'check') check();
        else if (a === 'next') next();
        else if (a === 'prev') prev();
        else if (a === 'new') renew();
        else if (a === 'hint') { current().hintShown = true; S.focusAns = true; draw(); }
        else if (a === 'finish') finishExam();
        else if (a === 'restart') { startExam(S.diff); draw(); }
        e.preventDefault();
      });
    });
    el.querySelectorAll('[data-opt]').forEach(function (b) {
      b.addEventListener('click', function () { pickOpt(+b.getAttribute('data-opt')); });
    });
    el.querySelectorAll('[data-review]').forEach(function (b) {
      b.addEventListener('click', function () { S.exam.finished = true; S.exam.pos = +b.getAttribute('data-review'); S.exam.reviewing = true; drawReview(); });
    });
    var inp = el.querySelector('[data-ans]');
    if (inp) inp.addEventListener('input', function () { var p = current(); if (p && p.state === 'open') p.input = inp.value; });
  }

  function drawReview() {
    // show a finished exam question read-only, with a way back to the results
    var ex = S.exam, p = ex.qs[ex.pos];
    var mainEl = S.el.querySelector('.shr-grid > main');
    if (!mainEl) return;
    mainEl.innerHTML = '<div class="crumb ui">Refresher › Timed exam drill › Review ' + (ex.pos + 1) + ' of 10</div>' + problemHTML(p) +
      '<div class="shr-next"><button class="btn s" data-rv="back">← Back to results</button>' +
      '<a class="btn s shr-ch" href="#/ch/' + TOPIC[p.topic].ch + '">Read the chapter: ' + TOPIC[p.topic].chl + ' ↗</a></div>';
    if (p.state === 'open') { // skipped: show the solution without grading
      var pc = mainEl.querySelector('.shr-locked'); if (pc) pc.outerHTML = methodHTML(p);
      mainEl.querySelectorAll('button[data-act],button[data-opt]').forEach(function (b) { b.disabled = true; });
    }
    mainEl.querySelector('[data-rv="back"]').addEventListener('click', function () { draw(); });
  }

  function setDiff(d) {
    if (!DIFFNAME[d]) return;
    store().set(KEY_DIFF, d);
    S.diff = null; // force a new problem at the new difficulty
    if (S.topic === 'exam') S.exam = null;
    render(S.el, [S.topic]);
  }
  function go(hash) { if (SH.go) SH.go(hash); else location.hash = hash; }

  function bindKeys() {
    if (S.keyBound) return; S.keyBound = true;
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (!S.el || !document.body.contains(S.el) || !S.el.querySelector('.shr')) return;
      var t = e.target, tag = t && t.tagName;
      if (document.querySelector('.search-dlg')) return;
      if (tag === 'A' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (tag === 'BUTTON' && !t.hasAttribute('data-act')) return; // let other buttons (difficulty, options) act natively
      if (tag === 'INPUT' && !t.hasAttribute('data-ans')) return;
      var p = current(); if (!p) return;
      if (S.topic === 'exam' && S.exam.finished) return;
      if (tag === 'BUTTON') return; // native click handles focused action buttons
      e.preventDefault();
      if (p.state === 'open' && !p.mc) check(); else if (p.state !== 'open') next();
    });
  }

  SH.pages.refresher = { title: 'Refresher', render: render };
})();
