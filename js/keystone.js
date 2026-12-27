/* The Solar Installer's Handbook — Keystone Steps tab (SH.pages.keystone)
   Routes: #/keystone (opens the first unfinished step) and #/keystone/<1-10>.
   Interactive per-step checklists with measured values, persisted with SH.store under 'keystone'.
   Plain ES2019, no modules, so it works from file://. Colors come from CSS variables in css/app.css;
   the SVG image guides use the handbook figure palette on their own white card (like figures). */
(function () {
  'use strict';
  if (!window.SH) return;
  var SH = window.SH;
  var esc = SH.esc || function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var KEY = 'keystone';

  /* ------------------------------------------------------------------ SVG helpers */
  var F = 'font-family="Inter, system-ui, sans-serif"';
  function tx(x, y, s, o) {
    o = o || '';
    var d = (/font-size=/.test(o) ? '' : ' font-size="11"') + (/fill=/.test(o) ? '' : ' fill="#1f2328"');
    return '<text x="' + x + '" y="' + y + '" ' + F + d + ' ' + o + '>' + s + '</text>';
  }
  function mk(x, y, n) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#e09a10"/>' + tx(x, y + 3.5, n, 'font-size="10" font-weight="700" fill="#fff" text-anchor="middle"'); }
  function svg(title, body) {
    return '<svg viewBox="0 0 340 220" role="img" aria-label="' + esc(title) + '"><title>' + esc(title) + '</title>' +
      '<rect x="0.5" y="0.5" width="339" height="219" rx="10" fill="#fff" stroke="#e4dccb"/>' + body + '</svg>';
  }
  function arrow(x1, y1, x2, y2, c) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 6;
    var p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1);
    var p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="2"/><polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + c + '"/>';
  }
  function module(x, y, w, h) { // small PV module with cell grid
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#1d3557" stroke="#5b616b"/>';
    for (var i = 1; i < 4; i++) s += '<line x1="' + (x + w * i / 4) + '" y1="' + y + '" x2="' + (x + w * i / 4) + '" y2="' + (y + h) + '" stroke="#47689a"/>';
    for (var j = 1; j < 3; j++) s += '<line x1="' + x + '" y1="' + (y + h * j / 3) + '" x2="' + (x + w) + '" y2="' + (y + h * j / 3) + '" stroke="#47689a"/>';
    return s;
  }

  var SVG = {};
  SVG[1] = svg('Site survey sketch: roof plan with dimensions, north arrow, pitch, tree shading, vents and main panel location',
    // roof outline (gable, ridge east-west) — south plane shaded
    '<rect x="30" y="34" width="190" height="136" fill="#f3eee2" stroke="#1d3557" stroke-width="2"/>' +
    '<rect x="30" y="102" width="190" height="68" fill="#fdf0d2" stroke="#1d3557" stroke-width="2"/>' +
    '<line x1="30" y1="102" x2="220" y2="102" stroke="#1d3557" stroke-width="2.5"/>' + tx(125, 98, 'RIDGE', 'font-size="9" fill="#5b616b" text-anchor="middle" letter-spacing="1"') +
    tx(110, 156, 'South plane · 180°', 'font-size="11" font-weight="700" fill="#9a6400" text-anchor="middle"') +
    tx(125, 70, 'North plane', 'font-size="10" fill="#5b616b" text-anchor="middle"') +
    // obstructions
    '<circle cx="70" cy="120" r="4" fill="#fff" stroke="#1f2328"/>' + tx(78, 123, 'vent', 'font-size="9" fill="#5b616b"') +
    '<rect x="160" y="112" width="18" height="12" fill="#e6ecf5" stroke="#1d3557"/>' + tx(169, 134, 'skylight', 'font-size="9" fill="#5b616b" text-anchor="middle"') +
    // dimensions
    '<line x1="30" y1="182" x2="220" y2="182" stroke="#5b616b"/><line x1="30" y1="177" x2="30" y2="187" stroke="#5b616b"/><line x1="220" y1="177" x2="220" y2="187" stroke="#5b616b"/>' +
    tx(125, 196, '38 ft eave', 'font-size="10" text-anchor="middle" fill="#5b616b"') +
    '<line x1="18" y1="102" x2="18" y2="170" stroke="#5b616b"/>' + tx(14, 140, '14 ft', 'font-size="10" fill="#5b616b" text-anchor="middle" transform="rotate(-90 14 140)"') +
    // tree and its shadow
    '<ellipse cx="222" cy="168" rx="30" ry="12" fill="#1f2328" opacity=".12"/>' +
    '<circle cx="262" cy="190" r="24" fill="#e5f4ec" stroke="#1f7a4d" stroke-width="2"/>' + tx(262, 193, 'oak 35 ft', 'font-size="8.5" text-anchor="middle" fill="#1f7a4d" font-weight="600"') +
    // north arrow
    '<polygon points="300,22 308,46 300,40 292,46" fill="#1d3557"/>' + tx(300, 58, 'N (true)', 'font-size="9" text-anchor="middle" fill="#1d3557" font-weight="700"') +
    // pitch gauge
    '<polygon points="250,92 320,92 320,57" fill="#fdf0d2" stroke="#9a6400"/>' + tx(285, 106, '6/12 ≈ 26.6°', 'font-size="10" text-anchor="middle" fill="#9a6400" font-weight="700"') +
    // main panel on wall
    '<rect x="236" y="122" width="34" height="34" rx="3" fill="#e6ecf5" stroke="#1d3557" stroke-width="1.5"/>' + tx(253, 136, 'MSP', 'font-size="9" text-anchor="middle" font-weight="700" fill="#1d3557"') + tx(253, 148, '200 A', 'font-size="9" text-anchor="middle" fill="#1d3557"') +
    '<circle cx="290" cy="139" r="11" fill="#fff" stroke="#1d3557" stroke-width="1.5"/>' + tx(290, 143, 'M', 'font-size="10" text-anchor="middle" font-weight="700" fill="#1d3557"') +
    mk(44, 150, 1) + mk(285, 72, 2) + mk(236, 170, 3) + mk(230, 118, 4));

  SVG[2] = svg('Permit plan set: single-line diagram from PV array through rapid shutdown, inverter, AC disconnect and backfeed breaker to the utility meter',
    '<rect x="8" y="8" width="324" height="204" fill="none" stroke="#1d3557"/><rect x="262" y="8" width="70" height="204" fill="#f3eee2" stroke="#1d3557"/>' +
    tx(297, 28, 'PV-3', 'font-size="13" font-weight="700" text-anchor="middle" fill="#1d3557"') + tx(297, 42, 'Single-line', 'font-size="9" text-anchor="middle" fill="#5b616b"') +
    tx(297, 54, 'diagram', 'font-size="9" text-anchor="middle" fill="#5b616b"') +
    '<rect x="272" y="150" width="50" height="30" rx="4" fill="none" stroke="#1f7a4d" stroke-width="2" transform="rotate(-8 297 165)"/>' + tx(297, 169, 'APPROVED', 'font-size="9" font-weight="700" fill="#1f7a4d" text-anchor="middle" transform="rotate(-8 297 165)"') +
    // row 1: array -> RSD -> inverter (DC in red)
    module(20, 30, 46, 30) + tx(43, 74, 'PV array', 'font-size="10" text-anchor="middle" font-weight="600"') + tx(43, 86, '2 strings × 10', 'font-size="9" text-anchor="middle" fill="#5b616b"') +
    '<line x1="66" y1="45" x2="104" y2="45" stroke="#b42318" stroke-width="2"/>' +
    '<rect x="104" y="33" width="44" height="24" rx="4" fill="#fdf0d2" stroke="#9a6400"/>' + tx(126, 49, 'RSD', 'font-size="10" text-anchor="middle" font-weight="700" fill="#9a6400"') +
    '<line x1="148" y1="45" x2="186" y2="45" stroke="#b42318" stroke-width="2"/>' + tx(167, 38, 'DC', 'font-size="9" text-anchor="middle" fill="#b42318" font-weight="700"') +
    '<rect x="186" y="28" width="54" height="36" rx="5" fill="#e6ecf5" stroke="#1d3557" stroke-width="1.5"/>' + tx(213, 44, 'Inverter', 'font-size="10" text-anchor="middle" font-weight="700" fill="#1d3557"') + tx(213, 57, '7.6 kW', 'font-size="9" text-anchor="middle" fill="#1d3557"') +
    '<path d="M213 64 V96 H40 V122" fill="none" stroke="#1f2328" stroke-width="2"/>' + tx(126, 92, 'AC  240 V · 32 A', 'font-size="9" text-anchor="middle" fill="#1f2328" font-weight="700"') +
    // row 2: AC disconnect -> main panel -> meter -> utility
    '<rect x="18" y="122" width="44" height="40" rx="4" fill="#fff" stroke="#1f2328"/><line x1="30" y1="148" x2="50" y2="136" stroke="#1f2328" stroke-width="2"/><circle cx="30" cy="148" r="2" fill="#1f2328"/><circle cx="50" cy="148" r="2" fill="#1f2328"/>' +
    tx(40, 176, 'AC disc.', 'font-size="9" text-anchor="middle"') +
    '<line x1="62" y1="142" x2="96" y2="142" stroke="#1f2328" stroke-width="2"/>' +
    '<rect x="96" y="112" width="60" height="62" rx="4" fill="#f3eee2" stroke="#1d3557" stroke-width="1.5"/><line x1="126" y1="118" x2="126" y2="168" stroke="#9a6400" stroke-width="4"/>' +
    '<rect x="104" y="118" width="44" height="11" fill="#1f2328"/>' + tx(126, 126.5, 'MAIN 200 A', 'font-size="7" text-anchor="middle" fill="#fff"') +
    '<rect x="104" y="156" width="44" height="11" fill="#b42318"/>' + tx(126, 164.5, 'PV 40 A', 'font-size="7" text-anchor="middle" fill="#fff"') +
    tx(126, 188, 'Main panel', 'font-size="9" text-anchor="middle"') +
    '<line x1="156" y1="142" x2="186" y2="142" stroke="#1f2328" stroke-width="2"/>' +
    '<circle cx="200" cy="142" r="14" fill="#fff" stroke="#1d3557" stroke-width="1.5"/>' + tx(200, 146, 'M', 'font-size="11" text-anchor="middle" font-weight="700" fill="#1d3557"') + tx(200, 172, 'Bi-dir meter', 'font-size="9" text-anchor="middle"') +
    '<line x1="214" y1="142" x2="236" y2="142" stroke="#1f2328" stroke-width="2"/><line x1="244" y1="118" x2="244" y2="170" stroke="#5b616b" stroke-width="3"/><line x1="234" y1="124" x2="254" y2="124" stroke="#5b616b" stroke-width="2"/>' + tx(244, 186, 'Utility', 'font-size="9" text-anchor="middle"') +
    mk(20, 24, 1) + mk(126, 22, 2) + mk(240, 24, 3) + mk(160, 116, 4));

  SVG[3] = svg('Fall protection and layout: ridge anchor into a rafter, lifeline to the installer, rafters located, chalk lines for attachments, ladder extending 3 feet above the eave',
    // roof plane (looking straight at a south slope); ridge at top, eave at bottom
    '<rect x="20" y="30" width="250" height="160" fill="#f3eee2" stroke="#1d3557" stroke-width="2"/>' +
    tx(145, 24, 'RIDGE', 'font-size="9" text-anchor="middle" fill="#5b616b" letter-spacing="1"') + tx(145, 206, 'EAVE', 'font-size="9" text-anchor="middle" fill="#5b616b" letter-spacing="1"') +
    // rafters dashed
    (function () { var s = ''; for (var x = 44; x < 270; x += 32) s += '<line x1="' + x + '" y1="30" x2="' + x + '" y2="190" stroke="#5b616b" stroke-dasharray="4 4" opacity=".6"/>'; return s; })() +
    tx(44, 186, '24 in. o.c.', 'font-size="8" fill="#5b616b"') +
    // chalk lines + attachment points
    '<line x1="20" y1="82" x2="270" y2="82" stroke="#e09a10" stroke-width="1.5"/><line x1="20" y1="150" x2="270" y2="150" stroke="#e09a10" stroke-width="1.5"/>' +
    (function () { var s = ''; [76, 140, 204].forEach(function (x) { [82, 150].forEach(function (y) { s += '<path d="M' + (x - 4) + ' ' + (y - 4) + 'l8 8m0 -8l-8 8" stroke="#b42318" stroke-width="2"/>'; }); }); return s; })() +
    // setback
    '<line x1="250" y1="30" x2="250" y2="60" stroke="#1d3557"/><line x1="246" y1="60" x2="254" y2="60" stroke="#1d3557"/>' + tx(246, 72, 'setback', 'font-size="8" fill="#1d3557" text-anchor="end"') +
    // anchor + lifeline + worker
    '<rect x="132" y="32" width="18" height="10" rx="2" fill="#1d3557"/>' +
    '<path d="M141 42 C150 70, 170 90, 182 112" fill="none" stroke="#e09a10" stroke-width="3"/>' +
    '<circle cx="186" cy="114" r="6" fill="#fff" stroke="#1f2328" stroke-width="2"/><path d="M186 120 V140 M186 126 L176 134 M186 126 L196 132 M186 140 L178 154 M186 140 L194 154" stroke="#1f2328" stroke-width="2" fill="none"/>' +
    '<path d="M181 124 h10 v8 h-10z" fill="none" stroke="#b42318" stroke-width="1.5"/>' +
    // ladder
    '<line x1="290" y1="150" x2="290" y2="212" stroke="#1f2328" stroke-width="2"/><line x1="306" y1="150" x2="306" y2="212" stroke="#1f2328" stroke-width="2"/>' +
    (function () { var s = ''; for (var y = 156; y < 212; y += 10) s += '<line x1="290" y1="' + y + '" x2="306" y2="' + y + '"  stroke="#1f2328"/>'; return s; })() +
    '<line x1="270" y1="190" x2="320" y2="190" stroke="#1d3557" stroke-width="2"/>' +
    '<line x1="316" y1="150" x2="316" y2="190" stroke="#9a6400"/>' + tx(320, 172, '3 ft', 'font-size="9" fill="#9a6400" font-weight="700"') +
    mk(162, 40, 1) + mk(202, 100, 2) + mk(36, 50, 3) + mk(36, 140, 4) + mk(298, 140, 5));

  SVG[4] = svg('Flashing and attachment cross-section: lag screw through L-foot, flashing tucked under the upper shingle course, sealant, decking and embedment into the rafter',
    // rafter
    '<rect x="20" y="150" width="300" height="46" fill="#fdf0d2" stroke="#9a6400"/>' +
    '<path d="M30 162 H310 M30 174 H310 M30 186 H310" stroke="#e4dccb"/>' + tx(300, 190, 'rafter', 'font-size="10" text-anchor="end" fill="#9a6400" font-weight="600"') +
    // deck + underlayment
    '<rect x="20" y="132" width="300" height="18" fill="#f3eee2" stroke="#5b616b"/>' + tx(300, 145, 'roof deck', 'font-size="9" text-anchor="end" fill="#5b616b"') +
    '<line x1="20" y1="130" x2="320" y2="130" stroke="#1f2328" stroke-width="1.5"/>' +
    // shingle courses (upper course on the left = upslope)
    '<rect x="20" y="118" width="120" height="12" fill="#5b616b"/><rect x="150" y="118" width="170" height="12" fill="#5b616b"/>' +
    '<rect x="20" y="108" width="150" height="10" fill="#1f2328" opacity=".75"/>' +
    // flashing (under upper course, over lower course)
    '<path d="M60 115 H230" stroke="#47689a" stroke-width="4"/><path d="M60 115 V112" stroke="#47689a" stroke-width="2"/>' +
    tx(60, 104, 'flashing', 'font-size="9" fill="#1d3557" font-weight="700"') +
    // L-foot
    '<path d="M150 112 H210 V60 H200 V102 H150 Z" fill="#e6ecf5" stroke="#1d3557" stroke-width="1.5"/>' +
    '<rect x="196" y="40" width="80" height="16" rx="3" fill="#e6ecf5" stroke="#1d3557"/>' + tx(236, 52, 'rail', 'font-size="9" text-anchor="middle" fill="#1d3557"') +
    // sealant
    '<ellipse cx="175" cy="113" rx="16" ry="3.5" fill="#e09a10"/>' + tx(126, 70, 'sealant', 'font-size="9" fill="#9a6400" font-weight="700"') + '<line x1="140" y1="73" x2="168" y2="110" stroke="#9a6400"/>' +
    // lag screw
    '<rect x="170" y="94" width="10" height="6" fill="#1f2328"/><rect x="173" y="100" width="4" height="86" fill="#5b616b"/>' +
    (function () { var s = ''; for (var y = 152; y < 186; y += 5) s += '<line x1="171" y1="' + y + '" x2="179" y2="' + (y + 2) + '" stroke="#1f2328"/>'; return s; })() +
    // embedment dimension
    '<line x1="190" y1="150" x2="190" y2="186" stroke="#b42318"/><line x1="186" y1="150" x2="194" y2="150" stroke="#b42318"/><line x1="186" y1="186" x2="194" y2="186" stroke="#b42318"/>' +
    tx(197, 172, 'thread embedment', 'font-size="9" fill="#b42318" font-weight="700"') +
    // water flow
    arrow(24, 76, 56, 92, '#47689a') + tx(22, 70, 'water sheds downslope', 'font-size="9" fill="#47689a"') +
    mk(48, 124, 1) + mk(156, 82, 2) + mk(290, 48, 3) + mk(160, 172, 4));

  SVG[5] = svg('Racking bonding path: module frames bond through clamp pins to rails, across a bonded splice, to a listed lug and the green equipment grounding conductor',
    // rails
    '<rect x="20" y="70" width="300" height="10" fill="#e6ecf5" stroke="#1d3557"/><rect x="20" y="150" width="300" height="10" fill="#e6ecf5" stroke="#1d3557"/>' +
    // modules
    module(36, 40, 120, 150) + module(164, 40, 120, 150) +
    // clamps
    '<rect x="152" y="66" width="16" height="18" rx="2" fill="#5b616b"/><rect x="152" y="146" width="16" height="18" rx="2" fill="#5b616b"/>' +
    '<rect x="28" y="66" width="10" height="18" rx="2" fill="#5b616b"/><rect x="282" y="66" width="10" height="18" rx="2" fill="#5b616b"/><rect x="28" y="146" width="10" height="18" rx="2" fill="#5b616b"/><rect x="282" y="146" width="10" height="18" rx="2" fill="#5b616b"/>' +
    '<circle cx="160" cy="75" r="2.5" fill="#e09a10"/><circle cx="160" cy="155" r="2.5" fill="#e09a10"/>' +
    // splice
    '<rect x="222" y="146" width="24" height="18" fill="none" stroke="#e09a10" stroke-width="2"/>' + tx(234, 178, 'bonded splice', 'font-size="9" text-anchor="middle" fill="#fdf0d2" font-weight="700"') +
    // lug + EGC
    '<rect x="306" y="148" width="12" height="14" fill="#1f7a4d"/><path d="M318 155 C330 170, 330 196, 300 204 H200" fill="none" stroke="#1f7a4d" stroke-width="3"/>' +
    tx(196, 208, 'EGC → inverter / ground', 'font-size="10" text-anchor="end" fill="#1f7a4d" font-weight="700"') +
    // path arrows (dashed green)
    '<path d="M100 115 L160 80 L160 150 L234 155 L306 155" fill="none" stroke="#1f7a4d" stroke-width="2" stroke-dasharray="5 3"/>' +
    tx(30, 30, 'Bonding path', 'font-size="10" font-weight="700" fill="#1f7a4d"') +
    mk(100, 115, 1) + mk(176, 60, 2) + mk(234, 136, 3) + mk(312, 136, 4));

  SVG[6] = svg('Module and MLPE wire management side view: optimizer on the rail, connectors clipped to the frame, drip loop, no conductor touching the roof, transition to conduit at a junction box',
    // roof line
    '<path d="M10 196 L330 150" stroke="#1d3557" stroke-width="3"/>' + tx(40, 210, 'roof surface', 'font-size="9" fill="#5b616b"') +
    // stand-offs
    '<path d="M80 186 V158 M230 164 V136" stroke="#5b616b" stroke-width="5"/>' +
    // rail and module (tilted parallel)
    '<path d="M50 160 L290 126" stroke="#1d3557" stroke-width="6"/>' +
    '<path d="M44 150 L296 114 L298 122 L46 158 Z" fill="#1d3557"/>' + tx(150, 108, 'module (glass up)', 'font-size="10" fill="#1d3557" font-weight="600"') +
    // MLPE
    '<rect x="140" y="148" width="40" height="16" rx="3" fill="#fdf0d2" stroke="#9a6400" transform="rotate(-8 160 156)"/>' + tx(160, 159, 'MLPE', 'font-size="9" text-anchor="middle" font-weight="700" fill="#9a6400" transform="rotate(-8 160 156)"') +
    // leads
    '<path d="M110 154 C112 170, 130 168, 140 160" fill="none" stroke="#b42318" stroke-width="2.5"/><path d="M180 152 C192 160, 205 158, 215 146" fill="none" stroke="#1f2328" stroke-width="2.5"/>' +
    '<rect x="104" y="152" width="10" height="6" fill="#1f2328"/><rect x="212" y="141" width="10" height="6" fill="#1f2328"/>' +
    // clips
    '<circle cx="124" cy="164" r="3" fill="none" stroke="#1f7a4d" stroke-width="2"/><circle cx="200" cy="155" r="3" fill="none" stroke="#1f7a4d" stroke-width="2"/>' +
    // gap
    '<line x1="260" y1="134" x2="260" y2="154" stroke="#b42318" stroke-dasharray="2 2"/><line x1="262" y1="70" x2="260" y2="130" stroke="#b42318"/>' + tx(330, 64, 'clear gap: no wire on roof', 'font-size="9" fill="#b42318" font-weight="700" text-anchor="end"') +
    // drip loop + j-box + conduit
    '<path d="M296 122 C312 140, 300 150, 310 142" fill="none" stroke="#1f2328" stroke-width="2.5"/>' +
    '<rect x="306" y="126" width="22" height="18" rx="2" fill="#e6ecf5" stroke="#1d3557"/>' + tx(322, 120, 'J-box', 'font-size="9" text-anchor="middle" fill="#1d3557"') +
    '<path d="M328 136 H336" stroke="#5b616b" stroke-width="6"/>' +
    tx(20, 40, 'Side view', 'font-size="10" font-weight="700" fill="#5b616b"') +
    mk(160, 182, 1) + mk(108, 140, 2) + mk(124, 180, 3) + mk(246, 146, 4) + mk(300, 102, 5));

  SVG[7] = svg('Taking a Voc reading: DC disconnect open and locked out, meter leads on PV plus and PV minus at the combiner, reading compared with expected Voc',
    '<rect x="18" y="38" width="120" height="140" rx="8" fill="#f3eee2" stroke="#1d3557" stroke-width="2"/>' +
    tx(78, 28, 'Combiner / disconnect', 'font-size="11" text-anchor="middle" fill="#5b616b"') +
    '<rect x="36" y="66" width="18" height="40" rx="3" fill="#b42318"/><rect x="100" y="66" width="18" height="40" rx="3" fill="#1f2328"/>' +
    tx(45, 124, 'PV+', 'font-size="11" text-anchor="middle" fill="#b42318" font-weight="700"') + tx(109, 124, 'PV−', 'font-size="11" text-anchor="middle" font-weight="700"') +
    // lockout tag on handle
    '<rect x="60" y="146" width="36" height="12" rx="2" fill="#5b616b"/>' + tx(78, 155, 'OFF', 'font-size="8" text-anchor="middle" fill="#fff" font-weight="700"') +
    '<path d="M96 152 h10 v20" stroke="#b42318" stroke-width="2" fill="none"/><rect x="93" y="172" width="28" height="14" rx="2" fill="#b42318"/>' + tx(107, 182, 'LOTO', 'font-size="8" text-anchor="middle" fill="#fff" font-weight="700"') +
    // meter
    '<rect x="200" y="44" width="100" height="140" rx="14" fill="#e09a10"/><rect x="210" y="56" width="80" height="34" rx="4" fill="#fbf8f1"/>' +
    '<text x="250" y="80" font-family="JetBrains Mono, ui-monospace, monospace" font-size="17" text-anchor="middle" font-weight="600" fill="#1d3557">412.6</text>' +
    '<circle cx="250" cy="122" r="18" fill="#fff" stroke="#1d3557" stroke-width="2"/>' + tx(250, 126, 'V⎓', 'font-size="10" text-anchor="middle" font-weight="700"') +
    tx(250, 100, 'CAT III 1000 V', 'font-size="7" text-anchor="middle" fill="#fff" font-weight="700"') +
    '<circle cx="226" cy="168" r="5" fill="#b42318"/><circle cx="274" cy="168" r="5" fill="#1f2328"/>' +
    '<path d="M226 168 C190 182, 80 172, 45 106" stroke="#b42318" stroke-width="2.5" fill="none"/>' +
    '<path d="M274 168 C254 204, 136 204, 109 106" stroke="#1f2328" stroke-width="2.5" fill="none"/>' +
    tx(250, 208, 'expected 418 V → −1.3 % ✓', 'font-size="10" text-anchor="middle" fill="#1f7a4d" font-weight="700"') +
    mk(250, 38, 1) + mk(28, 66, 2) + mk(312, 74, 3) + mk(60, 172, 4));

  SVG[8] = svg('Inverter to AC disconnect to main panel: backfeed breaker at the opposite end of the busbar from the main breaker, with the 120 percent rule check',
    // inverter
    '<rect x="16" y="40" width="64" height="80" rx="6" fill="#e6ecf5" stroke="#1d3557" stroke-width="1.5"/>' + tx(48, 70, 'Inverter', 'font-size="10" text-anchor="middle" font-weight="700" fill="#1d3557"') +
    tx(48, 84, '32 A out', 'font-size="9" text-anchor="middle" fill="#1d3557"') + '<path d="M36 100 q6 -8 12 0 t12 0" fill="none" stroke="#1d3557" stroke-width="1.5"/>' +
    '<path d="M48 120 V150 H96" fill="none" stroke="#1f2328" stroke-width="2"/>' +
    // AC disconnect
    '<rect x="96" y="128" width="46" height="44" rx="4" fill="#fff" stroke="#1f2328"/><line x1="108" y1="158" x2="130" y2="142" stroke="#1f2328" stroke-width="2"/>' + tx(119, 186, 'AC disc.', 'font-size="9" text-anchor="middle"') +
    '<path d="M142 150 H170 V170 H190" fill="none" stroke="#1f2328" stroke-width="2"/>' +
    // panel
    '<rect x="190" y="28" width="80" height="168" rx="5" fill="#f3eee2" stroke="#1d3557" stroke-width="1.5"/>' + tx(230, 22, 'Main panel · 200 A bus', 'font-size="9" text-anchor="middle" fill="#1d3557" font-weight="700"') +
    '<line x1="230" y1="40" x2="230" y2="186" stroke="#9a6400" stroke-width="5"/>' +
    '<rect x="208" y="40" width="44" height="16" fill="#1f2328"/>' + tx(230, 51, 'MAIN 200', 'font-size="8" text-anchor="middle" fill="#fff" font-weight="700"') +
    (function () { var s = ''; for (var y = 64; y < 150; y += 14) s += '<rect x="204" y="' + y + '" width="20" height="9" fill="#5b616b"/><rect x="236" y="' + y + '" width="20" height="9" fill="#5b616b"/>'; return s; })() +
    '<rect x="208" y="164" width="44" height="16" fill="#b42318"/>' + tx(230, 175, 'PV 40 A', 'font-size="8" text-anchor="middle" fill="#fff" font-weight="700"') +
    tx(274, 170, '← opposite', 'font-size="8" fill="#b42318" font-weight="700"') + tx(278, 180, 'end of bus', 'font-size="8" fill="#b42318" font-weight="700"') +
    // meter
    '<path d="M270 48 H292" stroke="#1f2328" stroke-width="2"/><circle cx="306" cy="48" r="14" fill="#fff" stroke="#1d3557" stroke-width="1.5"/>' + tx(306, 52, 'M', 'font-size="11" text-anchor="middle" font-weight="700" fill="#1d3557"') +
    // equation
    '<rect x="16" y="196" width="170" height="18" rx="4" fill="#e5f4ec"/>' + tx(101, 209, '200 + (1.25 × 32 = 40) ≤ 240 A ✓', 'font-size="9.5" text-anchor="middle" fill="#1f7a4d" font-weight="700"') +
    mk(16, 40, 1) + mk(96, 128, 2) + mk(196, 180, 3) + mk(30, 188, 4));

  SVG[9] = svg('Label placement and rapid shutdown test: placards at the service, rapid shutdown switch label, conduit labels, and a voltage-versus-time trace dropping below 30 volts within 30 seconds',
    // house elevation
    '<polygon points="20,80 100,34 180,80" fill="#f3eee2" stroke="#1d3557" stroke-width="2"/>' + module(70, 50, 40, 20) +
    '<rect x="28" y="80" width="144" height="110" fill="#fbf8f1" stroke="#1d3557" stroke-width="2"/>' +
    // conduit with labels
    '<path d="M110 62 V100 H150 V130" fill="none" stroke="#5b616b" stroke-width="5"/>' +
    '<rect x="102" y="84" width="16" height="6" fill="#b42318"/><rect x="128" y="97" width="10" height="6" fill="#b42318"/>' +
    // inverter + disc
    '<rect x="136" y="130" width="28" height="34" rx="3" fill="#e6ecf5" stroke="#1d3557"/>' + tx(150, 150, 'INV', 'font-size="8" text-anchor="middle" fill="#1d3557" font-weight="700"') +
    // service + placard + RSD switch
    '<rect x="44" y="118" width="34" height="46" rx="3" fill="#e6ecf5" stroke="#1d3557"/>' + tx(61, 145, 'MSP', 'font-size="8" text-anchor="middle" fill="#1d3557" font-weight="700"') +
    '<rect x="40" y="100" width="42" height="13" rx="2" fill="#fff" stroke="#b42318" stroke-width="1.5"/>' + tx(61, 109, 'RSD PLACARD', 'font-size="6" text-anchor="middle" fill="#b42318" font-weight="700"') +
    '<rect x="88" y="124" width="22" height="22" rx="3" fill="#b42318"/>' + tx(99, 139, 'RSD', 'font-size="7" text-anchor="middle" fill="#fff" font-weight="700"') +
    '<rect x="84" y="150" width="32" height="10" rx="2" fill="#fff" stroke="#b42318"/>' + tx(100, 157.5, 'SWITCH', 'font-size="6" text-anchor="middle" fill="#b42318" font-weight="700"') +
    // graph
    '<rect x="196" y="30" width="134" height="160" rx="6" fill="#fbf8f1" stroke="#e4dccb"/>' +
    tx(263, 46, 'Rapid shutdown test', 'font-size="9.5" text-anchor="middle" font-weight="700"') +
    '<line x1="214" y1="56" x2="214" y2="164" stroke="#5b616b"/><line x1="214" y1="164" x2="322" y2="164" stroke="#5b616b"/>' +
    '<line x1="214" y1="150" x2="322" y2="150" stroke="#b42318" stroke-dasharray="3 3"/>' + tx(322, 146, '30 V', 'font-size="8" text-anchor="end" fill="#b42318" font-weight="700"') +
    '<line x1="290" y1="56" x2="290" y2="164" stroke="#b42318" stroke-dasharray="3 3"/>' + tx(290, 176, '30 s', 'font-size="8" text-anchor="middle" fill="#b42318" font-weight="700"') +
    '<path d="M214 66 H236 C246 66, 248 156, 262 158 H322" fill="none" stroke="#1d3557" stroke-width="2"/>' +
    tx(236, 62, 'initiate', 'font-size="8" fill="#1d3557"') + tx(216, 186, 'time →', 'font-size="8" fill="#5b616b"') +
    mk(40, 96, 1) + mk(99, 116, 2) + mk(124, 80, 3) + mk(276, 158, 4));

  SVG[10] = svg('Inspection, permission to operate and handoff: final inspection signed, meter set, PTO letter received, system energized and monitored, customer walk-through',
    // step icons along a path
    '<path d="M44 70 H296" stroke="#e4dccb" stroke-width="4"/>' +
    // clipboard
    '<rect x="26" y="40" width="36" height="46" rx="4" fill="#f3eee2" stroke="#1d3557" stroke-width="1.5"/><rect x="36" y="36" width="16" height="8" rx="2" fill="#1d3557"/>' +
    '<path d="M34 64 l6 6 l12 -14" fill="none" stroke="#1f7a4d" stroke-width="3"/>' + tx(44, 102, 'Final', 'font-size="9.5" text-anchor="middle" font-weight="700"') + tx(44, 114, 'inspection', 'font-size="9" text-anchor="middle" fill="#5b616b"') +
    // meter
    '<circle cx="124" cy="64" r="20" fill="#fff" stroke="#1d3557" stroke-width="1.5"/>' + tx(124, 62, 'kWh', 'font-size="8" text-anchor="middle" fill="#1d3557"') + tx(124, 74, '⇄', 'font-size="11" text-anchor="middle" fill="#1d3557" font-weight="700"') +
    tx(124, 102, 'Meter', 'font-size="9.5" text-anchor="middle" font-weight="700"') + tx(124, 114, 'set / programmed', 'font-size="9" text-anchor="middle" fill="#5b616b"') +
    // PTO letter
    '<rect x="186" y="44" width="44" height="32" rx="3" fill="#fff" stroke="#1d3557" stroke-width="1.5"/><path d="M186 44 L208 62 L230 44" fill="none" stroke="#1d3557" stroke-width="1.5"/>' +
    '<circle cx="226" cy="76" r="8" fill="#1f7a4d"/><path d="M222 76 l3 3 l5 -6" stroke="#fff" stroke-width="2" fill="none"/>' +
    tx(208, 102, 'PTO letter', 'font-size="9.5" text-anchor="middle" font-weight="700"') + tx(208, 114, 'in writing', 'font-size="9" text-anchor="middle" fill="#5b616b"') +
    // energize
    '<circle cx="296" cy="64" r="20" fill="#fdf0d2" stroke="#e09a10" stroke-width="2"/><path d="M296 50 V64" stroke="#9a6400" stroke-width="3"/><path d="M288 56 a11 11 0 1 0 16 0" fill="none" stroke="#9a6400" stroke-width="3"/>' +
    tx(296, 102, 'Energize', 'font-size="9.5" text-anchor="middle" font-weight="700"') + tx(296, 114, '& monitor', 'font-size="9" text-anchor="middle" fill="#5b616b"') +
    // handoff scene
    '<polygon points="60,160 110,128 160,160" fill="#f3eee2" stroke="#1d3557" stroke-width="2"/>' + module(90, 140, 30, 13) +
    '<rect x="68" y="160" width="84" height="44" fill="#fbf8f1" stroke="#1d3557" stroke-width="2"/><rect x="102" y="178" width="16" height="26" fill="#e6ecf5" stroke="#1d3557"/>' +
    '<circle cx="196" cy="160" r="7" fill="#fff" stroke="#1f2328" stroke-width="2"/><path d="M196 167 V190 M196 174 L184 182 M196 174 L210 170 M196 190 L188 206 M196 190 L204 206" stroke="#1f2328" stroke-width="2" fill="none"/>' +
    '<rect x="210" y="160" width="20" height="26" rx="2" fill="#fff" stroke="#9a6400"/><path d="M214 168 h12 M214 174 h12 M214 180 h8" stroke="#9a6400"/>' +
    tx(238, 168, 'Report, manuals,', 'font-size="9.5" font-weight="700"') + tx(238, 181, 'warranties, and', 'font-size="9.5" fill="#5b616b"') + tx(238, 194, 'how to shut down', 'font-size="9.5" fill="#5b616b"') +
    mk(26, 36, 1) + mk(104, 44, 2) + mk(186, 38, 3) + mk(316, 44, 4) + mk(60, 196, 5));

  /* ------------------------------------------------------------------ step data */
  // checks: t = text; v = optional measured-value field {u: unit, ph: placeholder}
  var STEPS = [
    {
      t: 'Site survey & safety plan', sub: 'Roof, structure, main panel, shading',
      h: 'Site survey: measure everything once, plan the hazards before day one',
      why: 'Every later decision rests on this visit: whether the roof and framing can carry the array, whether the electrical service can accept it, and how the crew will work safely. A soft roof deck or a 100 A busbar found on install day means a wasted truck roll and a redesign.',
      checks: [
        { t: 'Roof covering, layers, age and condition recorded with photos of every plane (soft spots, cracked or missing shingles/tiles)' },
        { t: 'Each usable roof plane measured and sketched, with vents, skylights, chimneys and other obstructions located' },
        { t: 'Roof pitch measured', v: { u: '°', ph: '26.6' } },
        { t: 'Roof azimuth measured (compass corrected for magnetic declination, or from aerial imagery)', v: { u: '°', ph: '180' } },
        { t: 'Attic checked: rafter or truss size, spacing and span, sagging, rot or prior damage noted for the designer/engineer' },
        { t: 'Shading assessed at the array location (shade tool or app); trees and obstructions noted', v: { u: '% access', ph: '92' } },
        { t: 'Main panel photographed: busbar rating, main breaker rating, manufacturer, open spaces', v: { u: 'A bus', ph: '200' } },
        { t: 'Service voltage and type (120/240 V split-phase or 208 V), meter number and service conductors recorded' },
        { t: 'Grounding electrode system located (rod, water pipe bond) and its condition noted' },
        { t: 'Equipment locations and conduit route agreed with the homeowner (inverter, disconnects, monitoring)' },
        { t: 'Site safety plan written: fall-protection method and anchor points, ladder spot, overhead power lines (stay at least 10 ft away), skylights, weather, nearest emergency room' }
      ],
      guideTitle: 'Sketching the roof',
      guide: [
        'Sketch each plane with eave and rake lengths, then mark <b>every</b> vent, skylight and chimney. These eat module space and set your layout.',
        'Measure pitch with a digital level or pitch gauge (6/12 ≈ 26.6°). Take azimuth from aerial imagery or a compass <b>corrected for magnetic declination</b>.',
        'Note trees and other shade sources and record solar access at the array location, not from the driveway.',
        'Photograph the main panel label, main breaker, busbar rating and meter. The interconnection design depends on them.'
      ],
      mistakes: [
        'Using a magnetic compass reading as true azimuth (declination is more than 10° in parts of the US).',
        'Skipping the attic. Undersized or damaged framing is found later, at a higher cost.',
        'No photo of the panel label, so the 120% rule can\'t be checked during design.',
        'Not noting overhead service drops near the ladder location.'
      ],
      links: [['Ch 13 · Site assessment', '#/ch/ch13'], ['Ch 2 · Safety', '#/ch/ch02'], ['Sun & Energy estimator', '#/sun']]
    },
    {
      t: 'Design, permit & utility application', sub: 'Plan set, single-line diagram', gate: true,
      h: 'Design, permit and utility application: get approval before you build',
      why: 'The AHJ (authority having jurisdiction) and the utility both have to approve the system before it is built, and in many areas the utility must approve it before it connects. The approved plan set is what the inspector checks your work against. Unapproved field changes are a common reason for failed inspections.',
      checks: [
        { t: 'Cold-weather maximum string voltage calculated (NEC 690.7) and below the inverter and module maximum system voltage', v: { u: 'V', ph: '476' } },
        { t: 'Hot-weather string voltage stays above the inverter\'s MPPT and start-up range' },
        { t: 'Conductors and OCPD sized: 690.8 currents, ampacity correction and adjustment, voltage drop checked' },
        { t: 'Interconnection method chosen and checked (705.12 load-side 120% rule, 705.11 supply-side connection, or panel upgrade)' },
        { t: 'Rapid shutdown method specified (690.12) and the module/MLPE/inverter combination is compatible and listed' },
        { t: 'Structural check: attachment spacing within racking span tables for site wind and snow loads; engineer letter if the AHJ requires it' },
        { t: 'Fire-code access pathways and setbacks shown on the roof plan (per the locally adopted fire/residential code)' },
        { t: 'Plan set complete: site plan, roof layout, single-line diagram, attachment detail, label sheet, datasheets' },
        { t: 'Permit issued; approved plans and permit card on site' },
        { t: 'Utility interconnection application submitted (and approved, where the utility requires approval before installation)' },
        { t: 'Equipment on the order matches the approved plans (model numbers, quantities)' }
      ],
      guideTitle: 'Reading a single-line diagram',
      guide: [
        '<b>Array:</b> modules per string and number of strings. String voltage at the coldest expected temperature must stay under the equipment rating.',
        '<b>Rapid shutdown:</b> the MLPE or RSD device listed with your inverter.',
        '<b>Inverter output:</b> conductor and OCPD sized at 125% of the inverter\'s continuous output current.',
        '<b>Interconnection:</b> where the system ties into the service. Here it is a 40 A backfeed breaker on a 200 A bus.'
      ],
      gateText: 'do not mobilize materials to the roof until the permit is issued and the approved plans are on site.',
      mistakes: [
        'Swapping in different modules or inverters without a plan revision.',
        'Using the datasheet Voc without temperature correction for the site\'s lowest expected ambient (ASHRAE extreme minimum).',
        'Forgetting the utility\'s own requirements (some require a visible, lockable AC disconnect near the meter).',
        'Starting work before the utility application is approved where approval is required first.'
      ],
      links: [['Ch 7 · String sizing', '#/ch/ch07'], ['Ch 8 · Conductors & OCPD', '#/ch/ch08'], ['Ch 11 · Interconnection', '#/ch/ch11'], ['NEC quick reference', '#/reference/nec']]
    },
    {
      t: 'Fall protection & layout', sub: 'Anchors, chalk lines, find rafters',
      h: 'Fall protection first, then a layout that lands on rafters',
      why: 'Falls are a leading cause of death in construction. On a residential roof 6 ft or more above the lower level, OSHA requires conventional fall protection (guardrails, safety nets or a personal fall arrest system) unless a specific exception applies. Once you are tied off, an accurate layout puts every attachment into solid framing.',
      checks: [
        { t: 'Fall-protection system chosen for work 6 ft or more above the lower level (OSHA 1926.501(b)(13)): personal fall arrest, guardrail or safety net' },
        { t: 'Harness, lanyard/SRL, rope grab and connectors inspected before use (no cuts, burns, deployed impact indicators)' },
        { t: 'Anchor installed into structural framing per the manufacturer\'s instructions (5,000 lb per worker, or designed by a qualified person with a 2:1 safety factor, 1926.502(d)(15))' },
        { t: 'Lifeline rigged so free fall is 6 ft or less and swing falls are limited; clearance below checked' },
        { t: 'Ladder extends 3 ft above the landing, is secured, set at about 4:1, and kept away from power lines (1926.1053)' },
        { t: 'Skylights and roof openings covered or guarded (1926.501(b)(4))' },
        { t: 'Drop zone below the work area flagged off; hard hats on the ground crew' },
        { t: 'Rafters or trusses located (attic measurements, stud finder, test holes) and marked' },
        { t: 'Array layout snapped with chalk lines: rows, attachment points and setbacks match the approved roof plan' },
        { t: 'Materials staged so loads are spread out and secured against wind' }
      ],
      guideTitle: 'Anchor, lifeline and layout',
      guide: [
        'Install the roof anchor into framing near the ridge, following the anchor manufacturer\'s fastener pattern.',
        'Connect the lifeline/SRL to the dorsal D-ring. Keep work close to the line to limit swing falls.',
        'Locate rafters from the attic or with test holes and mark them (often 16 or 24 in. on center, but verify).',
        'Snap chalk lines for the rail rows. Attachment points land where chalk lines cross rafters.',
        'Set the ladder 3 ft above the eave, tied off, at a 4:1 angle.'
      ],
      mistakes: [
        'Tying off to a vent pipe, plumbing stack or gutter. None of them are anchors.',
        'Leaving too much slack in the lifeline, so a fall would hit the ground before the system arrests it.',
        'Laying out from the roof edge instead of from located rafters, so half the lags miss.',
        'Forgetting fire-code setbacks and pathways when snapping lines.'
      ],
      links: [['Ch 2 · Safety', '#/ch/ch02'], ['Ch 14 · Racking & roof work', '#/ch/ch14']]
    },
    {
      t: 'Attachments & flashing', sub: 'Sealant, lag embedment, torque',
      h: 'Attachments and flashing: every hole must be watertight and structural',
      why: 'Each attachment is a hole in someone\'s roof and a load path for wind uplift. A flashing installed backwards or a lag that missed the rafter can cause leaks or failure years later. Follow the attachment manufacturer\'s instructions exactly. They are what the product\'s listing and warranty depend on.',
      checks: [
        { t: 'Attachment type matches the roof covering and the approved plans (flashed comp mount, tile hook, standing-seam clamp)' },
        { t: 'Pilot hole centered in the rafter and drilled to the size the manufacturer specifies' },
        { t: 'Lag or structural screw thread embedment into the rafter meets the manufacturer/engineer spec', v: { u: 'in.', ph: '2.5' } },
        { t: 'Missed holes sealed per the manufacturer\'s instructions' },
        { t: 'Flashing tucked under the upper shingle course (water sheds over it, never into it); shingle nails relieved where needed' },
        { t: 'Sealant applied where and how the manufacturer specifies, compatible with the roofing' },
        { t: 'Fasteners driven straight and to the specified torque, without crushing the deck', v: { u: 'in-lb', ph: '' } },
        { t: 'Attachment spacing within the span table limits, with tighter spacing in edge and corner zones where required' },
        { t: 'Photos taken of each attachment type, including a few with sealant visible before covering' },
        { t: 'Damaged shingles or tiles replaced; drill debris swept off' }
      ],
      guideTitle: 'Flashing cross-section',
      guide: [
        'Slide the flashing <b>under</b> the course above so water runs over it, not into the hole.',
        'Apply sealant per the manual: usually in the pilot hole and under the base or flashing.',
        'Mount the L-foot or bracket and line it up with the rail chalk line.',
        'Drive the lag into the <b>center</b> of the rafter to the full thread embedment the manual requires.'
      ],
      mistakes: [
        'Flashing sitting on top of the upper course, which funnels water into the hole.',
        'Over-driving the lag with an impact driver and dimpling the deck.',
        'Leaving abandoned holes unsealed.',
        'Using sealant that isn\'t compatible with the roofing or the flashing.'
      ],
      links: [['Ch 14 · Racking & roof work', '#/ch/ch14'], ['Ch 13 · Site assessment', '#/ch/ch13']]
    },
    {
      t: 'Racking, bonding & grounding', sub: 'Level rails, bonding path, EGC',
      h: 'Racking, bonding and grounding: one continuous, low-resistance path',
      why: 'Every exposed metal part that could become energized must be bonded together and connected to the equipment grounding conductor. That way a fault trips the protection and the metal stays at a safe voltage. Listed racking (UL 2703) bonds through specific clamps, splices and lugs, but only when you install them exactly as the manual says.',
      checks: [
        { t: 'Rails installed per the racking manual: cantilever and splice locations within the allowed limits' },
        { t: 'Rails straight and in plane (string line or laser); height adjusted with listed hardware' },
        { t: 'Rail splices bonded with a listed bonding splice or a jumper' },
        { t: 'Mid and end clamps torqued to spec with bonding pins or teeth engaged', v: { u: 'in-lb', ph: '' } },
        { t: 'Listed grounding lug(s) installed on rails with the specified hardware and torque' },
        { t: 'EGC sized per 690.45 / 250.122 and run with the circuit conductors' },
        { t: 'End-to-end continuity of the bonding path measured (low resistance)', v: { u: 'Ω', ph: '0.2' } },
        { t: 'Grounding electrode connection made per 690.47 and Article 250 (existing or supplemental electrode as the design requires)' },
        { t: 'No bare copper touching aluminum except through listed hardware' },
        { t: 'Torqued fasteners marked with a paint pen' }
      ],
      guideTitle: 'Following the bonding path',
      guide: [
        'Module frames bond to the rail through the clamp\'s bonding pin or teeth.',
        'Mid clamps carry the bond between adjacent modules and the rail.',
        'Splices must bond rail-to-rail (listed bonding splice or a jumper).',
        'A listed lug connects the rail to the green EGC, which runs back to the inverter and service ground.'
      ],
      mistakes: [
        'Reusing single-use bonding clamps or washers.',
        'Running the EGC separately from the circuit conductors.',
        'Mixing racking brands, which voids the UL 2703 listing.',
        'No torque wrench on site, so clamp torque is guesswork.'
      ],
      links: [['Ch 9 · Grounding & bonding', '#/ch/ch09'], ['Ch 14 · Racking & roof work', '#/ch/ch14']]
    },
    {
      t: 'Modules, MLPE & wire management', sub: 'No conductors touching the roof',
      h: 'Modules, MLPE and wire management: neat now means no service calls later',
      why: 'Loose or chafed wiring is a common cause of ground faults, arc faults and production loss on rooftop systems. Wires lying on the roof wear through and sit in water. Mismatched connectors overheat. Take ten extra minutes here.',
      checks: [
        { t: 'Module and MLPE serial numbers recorded on the layout map (for monitoring and warranty)' },
        { t: 'MLPE (microinverters, optimizers or RSD units) mounted and bonded per the manual and compatible with the modules' },
        { t: 'Only matching connectors mated: same manufacturer and type (cross-mating brands breaks the listing)' },
        { t: 'Every connector fully seated (click) and tug-tested' },
        { t: 'Home runs labeled with string number and polarity' },
        { t: 'Conductors secured with UV-rated clips/ties; nothing touching the roof surface or sharp edges' },
        { t: 'Bend radius respected; no strain on connectors or junction box glands' },
        { t: 'Modules clamped only in the manufacturer\'s allowed clamp zones and torqued to spec', v: { u: 'in-lb', ph: '' } },
        { t: 'Approved wiring methods used: PV wire/USE-2 in free air where allowed, then conduit, with a listed transition box' },
        { t: 'Rooftop conduit kept at the height shown in the design (or ampacity adjusted per 310.15(B)(2))' },
        { t: 'Junction boxes sealed, labeled and accessible' }
      ],
      guideTitle: 'Clean wire management',
      guide: [
        'Mount MLPE on the rail or module frame per its manual, bonded, and record its serial.',
        'Mate connectors from the same manufacturer only, and make sure each one clicks.',
        'Clip leads to the frame or rail. Nothing should sag.',
        'Keep a visible gap: no conductor touches the roof.',
        'Leave a drip loop before the transition to the junction box and conduit.'
      ],
      mistakes: [
        'Zip ties that aren\'t UV-rated, which become brittle and fail within a few years.',
        'Disconnecting PV connectors under load (they are not load-break devices unless rated).',
        'Wires pulled tight across module edges.',
        'Forgetting to record MLPE serials before the modules go down.'
      ],
      links: [['Ch 6 · Series & parallel', '#/ch/ch06'], ['Ch 10 · Inverters & rapid shutdown', '#/ch/ch10'], ['Ch 14 · Racking & roof work', '#/ch/ch14']]
    },
    {
      t: 'DC verification', sub: 'Polarity, Voc, Isc, insulation', gate: true,
      h: 'DC verification, before anything touches the inverter',
      why: 'Test every string with the DC disconnect <b>open</b>. A reversed string or a ground fault found now takes five minutes to fix. Found after energizing, it can mean a fried inverter. (Microinverter systems have no DC strings: follow the manufacturer\'s commissioning steps instead.) These tests follow IEC 62446-1 commissioning practice. Do them only if you are trained and qualified, wearing PPE chosen from a risk assessment per NFPA 70E.',
      checks: [
        { t: 'DC disconnect open, locked out and tagged' },
        { t: 'PPE on per the risk assessment: voltage-rated gloves, safety glasses, arc-rated clothing as required' },
        { t: 'Meter rated for the system voltage (CAT III 1000 V or higher), leads inspected, and checked on a known source (live-dead-live)' },
        { t: 'Polarity correct at the combiner/inverter for every string', v: { u: '+ / −', ph: 'OK' } },
        { t: 'Voc within ±5% of expected for the measured conditions (typical commissioning practice; strings of equal length should match each other)', v: { u: 'V', ph: '412' } },
        { t: 'Irradiance and module temperature recorded at the time of the test', v: { u: 'W/m²', ph: '850' } },
        { t: 'Isc reasonable for the irradiance (about Isc,STC × G ÷ 1000), measured with a PV tester or clamp meter, never by shorting with meter leads', v: { u: 'A', ph: '9.1' } },
        { t: 'Insulation resistance test done per IEC 62446-1 and the equipment manuals (MLPE/surge devices isolated as instructed)', v: { u: 'MΩ', ph: '>40' } },
        { t: 'Equipment grounding continuity confirmed at the inverter and combiner' },
        { t: 'String fuses (if any) are the correct rating and the holders are torqued' },
        { t: 'All readings logged with time, irradiance and temperature on the commissioning sheet' }
      ],
      guideTitle: 'Taking a Voc reading',
      guide: [
        'Set the meter to DC volts. It must be rated CAT III 1000 V or higher (1500 V systems need a 1500 V meter).',
        'Red lead on PV+, black on PV−. A <b>negative</b> reading means reversed polarity.',
        'Compare with the expected Voc from your string-sizing sheet, corrected for module temperature.',
        'Keep the disconnect open and locked during the whole test. Close it only after the gate is passed.'
      ],
      gateText: 'do not close the DC disconnect until every string passes and the readings are logged.',
      mistakes: [
        'Testing with a CAT II or 600 V meter on a 600 V+ string.',
        'Comparing Voc to the STC datasheet value on a cold morning or a hot afternoon without correcting for temperature.',
        'Running an insulation test with MLPE or surge protection still connected when the manual says to isolate them.',
        'Testing and not writing it down. Unlogged readings don\'t count at inspection or for a warranty claim.'
      ],
      links: [['Ch 16 · Commissioning & inspection', '#/ch/ch16'], ['Ch 12 · Troubleshooting', '#/ch/ch12'], ['Ch 7 · String sizing', '#/ch/ch07'], ['Ch 2 · Safety (LOTO)', '#/ch/ch02']]
    },
    {
      t: 'Inverter, AC & interconnection', sub: 'Disconnect, OCPD, 120% rule',
      h: 'Inverter, AC wiring and interconnection: where the system meets the grid',
      why: 'This is where PV meets the building\'s wiring and the utility. A backfeed breaker in the wrong place can overload the busbar, and an undersized conductor overheats every sunny afternoon. Check each number against the approved single-line. Work in the panel only with the service de-energized or under qualified-person procedures.',
      checks: [
        { t: 'Inverter mounted per the manual: clearances, ventilation, and NEC 110.26 working space at the equipment' },
        { t: 'DC inputs landed with correct polarity and torqued', v: { u: 'in-lb', ph: '' } },
        { t: 'Inverter output conductors rated for at least 125% of the inverter continuous output current (705.28)', v: { u: 'A', ph: '40' } },
        { t: 'Output OCPD at least 125% of continuous output, rounded up to a standard size (240.6(A)) and no larger than the plan or the inverter maximum allows', v: { u: 'A', ph: '40' } },
        { t: '120% rule checked: main OCPD + 125% of inverter output ≤ 120% of busbar rating (NEC 705.12(B))', v: { u: 'A total', ph: '240' } },
        { t: 'Backfeed breaker at the opposite end of the busbar from the main, listed for the panel, and not marked "Line/Load"' },
        { t: 'AC disconnect installed where the plan/utility requires it, lockable and readily accessible' },
        { t: 'EGC landed at every enclosure; neutral-to-ground bond only at the service' },
        { t: 'All terminals torqued with a calibrated tool to the marked value (110.14(D)) and marked' },
        { t: 'Raceways supported, fittings tight, exterior entries sealed' },
        { t: 'Monitoring gateway installed and connected (production not exported before PTO unless the utility allows)' }
      ],
      guideTitle: 'Backfeed breaker placement',
      guide: [
        'The inverter\'s rated output current (here 32 A) sets everything downstream: 32 × 1.25 = 40 A.',
        'The AC disconnect gives a visible, lockable break, if the plan or utility requires one.',
        'Land the PV breaker at the <b>opposite end</b> of the busbar from the main breaker.',
        'Check: 200 A main + 40 A PV = 240 A ≤ 120% × 200 A bus = 240 A ✓.'
      ],
      mistakes: [
        'Putting the PV breaker right next to the main breaker, which breaks the 120% rule\'s conditions.',
        'Using the inverter\'s kW rating instead of its rated output current.',
        'Bonding neutral to ground in a subpanel or in the AC disconnect.',
        'Turning the system on before PTO and getting a letter from the utility.'
      ],
      links: [['Ch 11 · Interconnection', '#/ch/ch11'], ['Ch 10 · Inverters & rapid shutdown', '#/ch/ch10'], ['Ch 8 · Conductors & OCPD', '#/ch/ch08'], ['Formula sheet', '#/reference/formulas']]
    },
    {
      t: 'Labels & rapid shutdown test', sub: '690.12(D), 705.10 placards', gate: true,
      h: 'Labels and rapid shutdown: tell the firefighter, then prove it works',
      why: 'Labels tell firefighters, utility workers and future electricians what is energized and how to shut it off. Rapid shutdown limits the voltage on rooftop conductors after the initiator is operated. Testing it shows that the system does what the placard says. Label wording, size and color rules vary by NEC edition and AHJ: follow your approved label sheet.',
      checks: [
        { t: 'Rapid shutdown placard at the service equipment ("SOLAR PV SYSTEM IS EQUIPPED WITH RAPID SHUTDOWN"), NEC 2023 690.12(D)' },
        { t: 'Rapid shutdown initiator labeled "RAPID SHUTDOWN SWITCH FOR SOLAR PV SYSTEM" on or within 3 ft (1 m) of the switch' },
        { t: 'Directory/plaque showing every power source and disconnect location at the service (705.10)' },
        { t: 'Maximum DC voltage label in place (690.7(D) in NEC 2023; 690.53 in earlier editions)' },
        { t: 'PV system disconnect marked, including a warning where line and load terminals may both be energized (690.13(B))' },
        { t: 'Panel/busbar labels for the load-side connection in place per 705.12' },
        { t: 'Raceway and enclosure labels for PV circuits applied where 690.31 and the AHJ require them' },
        { t: 'Labels are durable and permanently attached as 110.21(B) requires (no handwriting unless the AHJ allows)' },
        { t: 'Rapid shutdown initiated: conductors outside the array boundary measured at 30 V or less within 30 s', v: { u: 'V @ 30 s', ph: '0.6' } },
        { t: 'Inside-array method verified per its listing (MLPE ≤ 80 V, or UL 3741 PVHCS per the manufacturer\'s instructions)' },
        { t: 'System restarted per the manual and returns to normal operation' },
        { t: 'Photo of every label taken for the permit record' }
      ],
      guideTitle: 'Label locations and the RSD test',
      guide: [
        'The rapid shutdown placard goes at the service equipment, where firefighters look first.',
        'The rapid shutdown switch has its own label on it or within 3 ft.',
        'Label PV raceways and enclosures where your AHJ requires it.',
        'Operate the initiator and time it: voltage on conductors outside the array boundary must fall to 30 V or less within 30 s.'
      ],
      gateText: 'do not call for final inspection until every label is installed and the rapid shutdown test passes.',
      mistakes: [
        'Printing labels from an old template that cites code sections your AHJ\'s edition has moved.',
        'Placing the RSD placard on the inverter instead of at the service.',
        'Testing rapid shutdown with the meter on the AC side instead of on the PV DC conductors.',
        'Adhesive labels on dirty or hot surfaces that fall off by summer.'
      ],
      links: [['Ch 10 · Inverters & rapid shutdown', '#/ch/ch10'], ['Ch 16 · Commissioning & inspection', '#/ch/ch16'], ['NEC quick reference', '#/reference/nec']]
    },
    {
      t: 'Inspection, PTO & handoff', sub: 'Commissioning report, customer walk-through',
      h: 'Inspection, PTO and handoff: finish the paperwork as carefully as the wiring',
      why: 'The system is not done when the last module goes down. It is done when the inspector signs off, the utility gives Permission to Operate (PTO) in writing, the system is producing what it should, and the owner knows how to shut it down. Energizing before PTO can violate the interconnection agreement.',
      checks: [
        { t: 'Final inspection scheduled; approved plans, datasheets and installation manuals on site' },
        { t: 'Access ready for the inspector: secured ladder, attic access, panel dead-front removable' },
        { t: 'Final inspection passed and sign-off recorded' },
        { t: 'Utility notified; bi-directional/net meter installed or programmed' },
        { t: 'PTO received in writing before the system is energized for export' },
        { t: 'Start-up sequence followed per the manual; inverter grid profile set as the utility requires (IEEE 1547 / UL 1741 settings)' },
        { t: 'AC output reasonable for current irradiance and system size', v: { u: 'kW', ph: '5.9' } },
        { t: 'Monitoring online and registered to the owner' },
        { t: 'Commissioning report completed: test results, as-built single-line, datasheets (IEC 62446-1 documentation)' },
        { t: 'Owner walk-through: how to use rapid shutdown, what normal looks like, who to call, warranties' },
        { t: 'Site cleaned: roof debris, packaging and offcuts removed; final photos taken' }
      ],
      guideTitle: 'From inspection to handoff',
      guide: [
        'Final inspection: have the approved plans, label photos and commissioning sheet ready.',
        'The utility sets or reprograms the meter for net metering or the applicable tariff.',
        'Wait for the <b>written</b> PTO before energizing for export.',
        'Energize in the manual\'s start-up order and confirm production and monitoring.',
        'Walk the owner through shutdown, monitoring and the documentation package.'
      ],
      mistakes: [
        'Turning the system on "just to test" before PTO and leaving it on.',
        'No commissioning report, so the first service call starts with nothing to compare against.',
        'Leaving the owner without the rapid shutdown and emergency instructions.',
        'Forgetting to register equipment warranties.'
      ],
      links: [['Ch 16 · Commissioning & inspection', '#/ch/ch16'], ['Ch 17 · O&M & monitoring', '#/ch/ch17'], ['Ch 11 · Interconnection', '#/ch/ch11']]
    }
  ];

  /* ------------------------------------------------------------------ state */
  function load() { var s = SH.store.get(KEY, null); if (!s || typeof s !== 'object' || !s.steps) s = { job: '', steps: {} }; return s; }
  function save(s) { SH.store.set(KEY, s); }
  function stepState(s, n) { if (!s.steps[n]) s.steps[n] = { c: {}, v: {} }; return s.steps[n]; }
  function remaining(s, n) { var st = s.steps[n] || { c: {} }, r = 0; STEPS[n - 1].checks.forEach(function (_, i) { if (!st.c[i]) r++; }); return r; }
  function isDone(s, n) { return remaining(s, n) === 0; }
  function firstOpen(s) { for (var n = 1; n <= 10; n++) if (!isDone(s, n)) return n; return 10; }

  /* ------------------------------------------------------------------ CSS (injected once) */
  var CSS = [
    '.ks{max-width:1200px;margin:0 auto;padding:36px 40px 80px;font-family:var(--sans)}',
    '.ks-head{display:flex;align-items:flex-end;gap:30px;margin-bottom:22px}',
    '.ks-head h1{margin:6px 0 8px;font-family:var(--serif)}',
    '.ks-dh h2{font-family:var(--serif)}',
    '.ks-grid>nav{min-width:0}',
    '.ks-head p{color:var(--ink2);margin:0;max-width:680px;font-family:var(--serif);font-size:19px;line-height:1.6}',
    '.ks-legend{margin-left:auto;display:flex;gap:14px;font-size:12.5px;color:var(--ink2);white-space:nowrap}',
    '.ks-legend span{display:flex;gap:6px;align-items:center}',
    '.ks-sw{width:12px;height:12px;border-radius:3px;display:inline-block}',
    '.ks-bar{display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:var(--card);border:1px solid var(--rule);border-radius:12px;padding:12px 16px;margin-bottom:24px;font-size:14px}',
    '.ks-bar .ks-count{font-weight:700;color:var(--heading);font-size:15px;white-space:nowrap}',
    '.ks-bar .ks-track{flex:1;min-width:120px;height:8px;background:var(--paper2);border-radius:9px;overflow:hidden}',
    '.ks-bar .ks-track i{display:block;height:100%;background:var(--green);transition:width .2s}',
    '.ks-bar .ks-job{display:flex;align-items:center;gap:8px;color:var(--ink2)}',
    '.ks-bar .ks-job input{border:1px solid var(--rule);border-radius:8px;background:var(--paper);color:var(--ink);font:500 14px var(--sans);padding:6px 10px;width:190px}',
    '.ks-bar .ks-job input:focus{outline:none;border-color:var(--navy);box-shadow:0 0 0 3px var(--navy-soft)}',
    '.ks-reset{border:1px solid var(--rule);background:var(--card);color:var(--ink);border-radius:8px;padding:6px 12px;font-size:13px;font-weight:600}',
    '.ks-reset:hover{border-color:var(--red);color:var(--red)}',
    '.ks-grid{display:grid;grid-template-columns:350px minmax(0,1fr);gap:28px;align-items:start}',
    '.ks-steps{position:relative;list-style:none;margin:0;padding:0}',
    '.ks-steps:before{content:"";position:absolute;left:22px;top:24px;bottom:24px;width:2px;background:var(--rule)}',
    '.ks-st{display:flex;gap:14px;align-items:center;padding:9px 12px 9px 0;position:relative;font-size:14.5px;border-radius:12px;text-decoration:none;color:var(--ink);line-height:1.35;margin-bottom:6px}',
    '.ks-st:hover{background:color-mix(in srgb,var(--card) 70%,transparent)}',
    '.ks-num{width:46px;height:46px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:700;background:var(--card);border:2px solid var(--rule);color:var(--ink2);z-index:1;font-size:15px}',
    '.ks-st.done .ks-num{background:var(--green);border-color:var(--green);color:var(--card)}',
    '.ks-st.cur{background:var(--card);box-shadow:0 0 0 1px var(--rule),0 6px 18px color-mix(in srgb,var(--navy) 10%,transparent)}',
    '.ks-st.cur .ks-num{background:var(--sun);border-color:var(--sun);color:var(--card)}',
    '.ks-st b{display:block;font-weight:600}',
    '.ks-st small{display:block;color:var(--ink2);font-size:12.5px;margin-top:2px}',
    '.ks-gate{margin-left:auto;font-size:10.5px;font-weight:700;letter-spacing:.05em;color:var(--red);background:var(--red-soft);padding:3px 7px;border-radius:5px;flex:none}',
    '.ks-detail{background:var(--card);border:1px solid var(--rule);border-radius:16px;overflow:hidden}',
    '.ks-dh{padding:22px 26px 18px;border-bottom:1px solid var(--rule)}',
    '.ks-dh h2{margin:6px 0 6px;font-size:28px}',
    '.ks-dh p{margin:0;color:var(--ink2);font-size:16.5px;font-family:var(--serif);line-height:1.6}',
    '.ks-body{display:grid;grid-template-columns:1.05fr .95fr}',
    '.ks-col{padding:20px 26px;min-width:0}',
    '.ks-col+.ks-col{border-left:1px solid var(--rule);background:var(--paper)}',
    '.ks-col h4,.ks-more h4{font-family:var(--sans);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2);margin:0 0 10px;font-weight:700}',
    '.ks-chk{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px dashed var(--rule);font-size:14px;line-height:1.45}',
    '.ks-chk label{display:flex;gap:10px;align-items:flex-start;flex:1;cursor:pointer}',
    '.ks-chk input[type=checkbox]{appearance:none;-webkit-appearance:none;width:18px;height:18px;border-radius:4px;border:1.5px solid var(--ink2);flex:none;margin:1px 0 0;display:grid;place-items:center;background:var(--card);cursor:pointer}',
    '.ks-chk input[type=checkbox]:checked{background:var(--green);border-color:var(--green)}',
    '.ks-chk input[type=checkbox]:checked:after{content:"";width:5px;height:9px;border:solid var(--card);border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg)}',
    '.ks-chk input[type=checkbox]:focus-visible{outline:2px solid var(--navy);outline-offset:2px}',
    '.ks-chk.y span.tx{color:var(--ink)}',
    '.ks-val{display:flex;align-items:center;gap:4px;flex:none;margin-left:6px}',
    '.ks-val input{width:62px;border:1px solid var(--rule);border-radius:6px;background:var(--card);color:var(--navy);font:600 12.5px var(--mono);padding:3px 6px;text-align:right}',
    '.ks-val input:focus{outline:none;border-color:var(--navy);box-shadow:0 0 0 2px var(--navy-soft)}',
    '.ks-val .u{font-family:var(--mono);font-size:11.5px;color:var(--ink2);white-space:nowrap}',
    '.ks-fig{background:var(--card);border-radius:10px}',
    '.ks-fig svg{display:block;width:100%;height:auto}',
    '.ks-guide{margin:12px 0 0;padding-left:0;list-style:none;font-size:13px;color:var(--ink2);line-height:1.55;counter-reset:g}',
    '.ks-guide li{display:flex;gap:8px;margin-bottom:6px;counter-increment:g}',
    '.ks-guide li:before{content:counter(g);flex:none;width:18px;height:18px;border-radius:50%;background:var(--sun);color:var(--card);font-weight:700;font-size:11px;display:grid;place-items:center;margin-top:1px}',
    '.ks-guide b{color:var(--ink)}',
    '.ks-more{display:grid;grid-template-columns:1.05fr .95fr;border-top:1px solid var(--rule)}',
    '.ks-more>div{padding:18px 26px;min-width:0}',
    '.ks-more>div+div{border-left:1px solid var(--rule)}',
    '.ks-more ul{margin:0;padding-left:18px;font-size:13.5px;line-height:1.55;color:var(--ink)}',
    '.ks-more li{margin-bottom:5px}',
    '.ks-links{display:flex;flex-wrap:wrap;gap:6px}',
    '.ks-links a{border:1px solid var(--rule);border-radius:999px;padding:5px 11px;background:var(--card);color:var(--navy);text-decoration:none;font-size:12.5px;font-weight:600}',
    '.ks-links a:hover{border-color:var(--navy)}',
    '.ks-gatebox{margin:16px 26px 22px;border:2px solid var(--red);border-radius:12px;padding:12px 16px;font-size:14px;display:flex;gap:12px;align-items:center;background:var(--red-soft);line-height:1.5}',
    '.ks-gatebox .ic{font-size:20px;flex:none}',
    '.ks-gatebox b{color:var(--red)}',
    '.ks-gatebox.ok{border-color:var(--green);background:var(--green-soft)}',
    '.ks-gatebox.ok b{color:var(--green)}',
    '.ks-go{margin-left:auto;border:0;border-radius:8px;padding:9px 14px;font-size:13px;font-weight:700;white-space:nowrap;background:var(--green);color:var(--card)}',
    '.ks-go:disabled{background:var(--ink2);opacity:.55;cursor:not-allowed}',
    '.ks-next{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 26px 20px;border-top:1px solid var(--rule);font-size:13.5px;color:var(--ink2)}',
    '.ks-next a{color:var(--navy);font-weight:600;text-decoration:none}',
    '.ks-note{font-size:12.5px;color:var(--ink2);margin-top:16px;line-height:1.5}',
    '@media (max-width:1100px){.ks-grid{grid-template-columns:290px minmax(0,1fr)}.ks-body,.ks-more{grid-template-columns:1fr}.ks-col+.ks-col,.ks-more>div+div{border-left:0;border-top:1px solid var(--rule)}}',
    '@media (max-width:900px){.ks{padding:24px 16px 60px}.ks-head{display:block}.ks-legend{margin:12px 0 0}.ks-head p{font-size:17px}',
    ' .ks-grid{grid-template-columns:minmax(0,1fr);gap:16px}.ks-next{flex-wrap:wrap}.ks-bar .ks-job input{width:100%}',
    ' .ks-steps{display:flex;gap:4px;overflow-x:auto;padding:4px 2px 8px;scrollbar-width:thin}',
    ' .ks-steps:before{left:24px;right:24px;top:27px;bottom:auto;width:auto;height:2px}',
    ' .ks-st{flex-direction:column;gap:4px;padding:4px;margin:0;min-width:56px;align-items:center;text-align:center}',
    ' .ks-st .ks-txt{display:none}.ks-st.cur{box-shadow:none;background:none}',
    ' .ks-gate{margin:0;font-size:9px;padding:1px 4px}',
    ' .ks-dh,.ks-col,.ks-more>div{padding-left:18px;padding-right:18px}.ks-gatebox{margin:14px 18px 18px;flex-wrap:wrap}.ks-go{margin-left:0;width:100%}.ks-dh h2{font-size:23px}}'
  ].join('\n');
  function injectCSS() { if (document.getElementById('sh-ks-css')) return; var st = document.createElement('style'); st.id = 'sh-ks-css'; st.textContent = CSS; document.head.appendChild(st); }

  /* ------------------------------------------------------------------ render */
  function timelineHTML(s, cur) {
    return STEPS.map(function (st, i) {
      var n = i + 1, d = isDone(s, n);
      return '<li><a class="ks-st' + (d ? ' done' : '') + (n === cur ? ' cur' : '') + '" href="#/keystone/' + n + '"' + (n === cur ? ' aria-current="step"' : '') +
        ' aria-label="Step ' + n + ': ' + esc(st.t) + (d ? ' (done)' : '') + (st.gate ? ' (gate)' : '') + '">' +
        '<span class="ks-num">' + (d && n !== cur ? '✓' : n) + '</span>' +
        '<span class="ks-txt"><b>' + esc(st.t) + '</b><small>' + esc(st.sub) + '</small></span>' +
        (st.gate ? '<span class="ks-gate">GATE</span>' : '') + '</a></li>';
    }).join('');
  }
  function doneCount(s) { var c = 0; for (var n = 1; n <= 10; n++) if (isDone(s, n)) c++; return c; }

  function gateHTML(s, n) {
    var st = STEPS[n - 1], r = remaining(s, n);
    if (!st.gate) return '';
    var nextLabel = n < 10 ? 'Gate passed ✓ — continue to step ' + (n + 1) : 'Gate passed ✓';
    return '<div class="ks-gatebox' + (r === 0 ? ' ok' : '') + '" role="group" aria-label="Gate">' +
      '<span class="ic" aria-hidden="true">' + (r === 0 ? '✅' : '⛔') + '</span>' +
      (function () { var p = st.gateText.split(' until '); return '<div><b>GATE — ' + esc(p[0]) + '</b>' + (p.length > 1 ? ' until ' + esc(p.slice(1).join(' until ')) : '') + '</div>'; })() +
      '<button class="ks-go" type="button" data-go="' + (n + 1) + '"' + (r ? ' disabled' : '') + '>' + (r ? r + ' check' + (r === 1 ? '' : 's') + ' remaining' : nextLabel) + '</button></div>';
  }

  function render(el, params) {
    injectCSS();
    var s = load();
    var n = parseInt(params && params[0], 10);
    if (!(n >= 1 && n <= 10)) n = firstOpen(s);
    var st = STEPS[n - 1], ss = stepState(s, n);
    var dc = doneCount(s);

    var checks = st.checks.map(function (c, i) {
      var id = 'ks-c' + n + '-' + i, on = !!ss.c[i];
      var val = c.v ? '<span class="ks-val"><input type="text" inputmode="decimal" data-v="' + i + '" value="' + esc(ss.v[i] || '') + '" placeholder="' + esc(c.v.ph || '—') + '" aria-label="Measured value for: ' + esc(c.t) + '"><span class="u">' + esc(c.v.u) + '</span></span>' : '';
      return '<div class="ks-chk' + (on ? ' y' : '') + '"><label for="' + id + '"><input type="checkbox" id="' + id + '" data-c="' + i + '"' + (on ? ' checked' : '') + '><span class="tx">' + esc(c.t) + '</span></label>' + val + '</div>';
    }).join('');

    var prev = n > 1 ? '<a href="#/keystone/' + (n - 1) + '">← Step ' + (n - 1) + ': ' + esc(STEPS[n - 2].t) + '</a>' : '<span></span>';
    var next = n < 10 ? '<a href="#/keystone/' + (n + 1) + '">Step ' + (n + 1) + ': ' + esc(STEPS[n].t) + ' →</a>' : '<span>Last step</span>';
    // Non-gate steps can move on freely; gate steps only via the gate button (the pager still allows review of later steps).

    el.innerHTML =
      '<div class="ks">' +
        '<div class="ks-head"><div><div class="eyebrow">Keystone Steps · Residential rooftop install</div>' +
          '<h1>The 10 steps that hold every install together</h1>' +
          '<p>Every job, in the same order, every time. A red <b>GATE</b> means stop: verify and record before you move on. Skipping a gate is how systems fail inspection, or how people get hurt.</p></div>' +
          '<div class="ks-legend" aria-hidden="true"><span><i class="ks-sw" style="background:var(--green)"></i>Done</span><span><i class="ks-sw" style="background:var(--sun)"></i>Current</span><span><i class="ks-sw" style="background:var(--red)"></i>Gate</span></div>' +
        '</div>' +
        '<div class="ks-bar"><span class="ks-count" id="ks-count">' + dc + ' / 10 steps done</span>' +
          '<span class="ks-track" role="progressbar" aria-valuemin="0" aria-valuemax="10" aria-valuenow="' + dc + '" aria-label="Steps done"><i id="ks-fill" style="width:' + dc * 10 + '%"></i></span>' +
          '<label class="ks-job">Job <input type="text" id="ks-job" placeholder="e.g. 14 Oak St, 7.6 kW" value="' + esc(s.job || '') + '"></label>' +
          '<button class="ks-reset" type="button" id="ks-reset" title="Clear every checklist and measured value to start a new job">↺ Reset job</button></div>' +
        '<div class="ks-grid">' +
          '<nav aria-label="Keystone steps"><ol class="ks-steps" id="ks-steps">' + timelineHTML(s, n) + '</ol></nav>' +
          '<article class="ks-detail" id="ks-detail">' +
            '<div class="ks-dh"><div class="eyebrow">Step ' + n + ' of 10' + (st.gate ? ' · Gate' : '') + '</div><h2>' + esc(st.h) + '</h2><p>' + st.why + '</p></div>' +
            '<div class="ks-body">' +
              '<div class="ks-col"><h4>Checklist · <span id="ks-rem">' + (st.checks.length - remaining(s, n)) + '/' + st.checks.length + '</span></h4>' + checks + '</div>' +
              '<div class="ks-col"><h4>Image guide · ' + esc(st.guideTitle) + '</h4><div class="ks-fig">' + SVG[n] + '</div>' +
                '<ol class="ks-guide">' + st.guide.map(function (g) { return '<li><span>' + g + '</span></li>'; }).join('') + '</ol></div>' +
            '</div>' +
            '<div id="ks-gatewrap">' + gateHTML(s, n) + '</div>' +
            '<div class="ks-more"><div><h4>Common mistakes</h4><ul>' + st.mistakes.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
              '<div><h4>Read more</h4><div class="ks-links">' + st.links.map(function (l) { return '<a href="' + l[1] + '">' + esc(l[0]) + '</a>'; }).join('') + '</div>' +
              '<p class="ks-note">This checklist supplements, and never replaces, the manufacturer\'s instructions, your approved plans, your AHJ\'s requirements and hands-on training under qualified supervision.</p></div></div>' +
            '<div class="ks-next">' + prev + next + '</div>' +
          '</article>' +
        '</div>' +
      '</div>';

    /* ---- events ---- */
    var detail = el.querySelector('#ks-detail');
    function refresh() {
      var cur = load();
      var d = doneCount(cur);
      el.querySelector('#ks-count').textContent = d + ' / 10 steps done';
      el.querySelector('#ks-fill').style.width = d * 10 + '%';
      el.querySelector('.ks-track').setAttribute('aria-valuenow', d);
      el.querySelector('#ks-steps').innerHTML = timelineHTML(cur, n);
      el.querySelector('#ks-rem').textContent = (st.checks.length - remaining(cur, n)) + '/' + st.checks.length;
      el.querySelector('#ks-gatewrap').innerHTML = gateHTML(cur, n);
    }
    detail.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('input[data-c]')) {
        var cur = load(), x = stepState(cur, n), i = t.getAttribute('data-c');
        if (t.checked) x.c[i] = true; else delete x.c[i];
        save(cur); t.closest('.ks-chk').classList.toggle('y', t.checked); refresh();
      }
    });
    detail.addEventListener('input', function (e) {
      var t = e.target;
      if (t.matches('input[data-v]')) { var cur = load(), x = stepState(cur, n); x.v[t.getAttribute('data-v')] = t.value.slice(0, 24); save(cur); }
    });
    detail.addEventListener('click', function (e) {
      var b = e.target.closest('.ks-go');
      if (b && !b.disabled) { var to = +b.getAttribute('data-go'); if (to <= 10) SH.go('#/keystone/' + to); }
    });
    el.querySelector('#ks-job').addEventListener('input', function (e) { var cur = load(); cur.job = e.target.value.slice(0, 80); save(cur); });
    // Two-click confirm (browser confirm() dialogs are blocked in sandboxed frames).
    var resetBtn = el.querySelector('#ks-reset'), resetTimer = null, resetLabel = resetBtn.innerHTML;
    resetBtn.addEventListener('click', function () {
      if (!resetBtn.getAttribute('data-armed')) {
        resetBtn.setAttribute('data-armed', '1');
        resetBtn.innerHTML = 'Click again to clear all 10 steps';
        resetBtn.style.color = 'var(--red)'; resetBtn.style.borderColor = 'var(--red)';
        resetTimer = setTimeout(function () { resetBtn.removeAttribute('data-armed'); resetBtn.innerHTML = resetLabel; resetBtn.style.color = ''; resetBtn.style.borderColor = ''; }, 4000);
        return;
      }
      clearTimeout(resetTimer);
      save({ job: '', steps: {} }); SH.go('#/keystone/1'); render(el, ['1']);
    });
    // On narrow screens, keep the current step visible in the horizontal timeline.
    var curEl = el.querySelector('.ks-st.cur');
    if (curEl && window.matchMedia && window.matchMedia('(max-width:900px)').matches) { try { curEl.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { } }
  }

  SH.pages.keystone = { title: 'Keystone Steps', render: render, steps: STEPS };
})();
