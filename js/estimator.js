/* The Solar Installer's Handbook — Sun & Energy tab (SH.pages.sun) and the 'sun-angle' chapter widget.
   Routes: #/sun (estimator) · #/sun/math (show the math) · #/sun/tilt (best tilt) · #/sun/year (monthly / annual).
   Plain ES2019, classic script, no network calls. All colors come from css/app.css variables.

   Model (clear sky, the same chain as the "show the math" page):
     declination (Cooper 1969) → hour angle → elevation & azimuth (PVEducation) → Kasten–Young air mass →
     Meinel clear-sky DNI = 1353 × 0.7^(AM^0.678), DHI ≈ 10% of DNI (PVEducation) → angle of incidence →
     POA = beam + isotropic sky diffuse + ground reflected (Sandia PVPMC) → NOCT cell temperature →
     P = Pstc · POA/1000 · [1 + γ(Tc − 25)] · (1 − L), with L = 14% default (NREL PVWatts V5 manual). */
(function () {
  'use strict';
  var SH = window.SH = window.SH || { widgets: {}, pages: {} };
  SH.widgets = SH.widgets || {}; SH.pages = SH.pages || {};
  var mem = {};
  var store = SH.store || { get: function (k, d) { return k in mem ? mem[k] : d; }, set: function (k, v) { mem[k] = v; } };

  /* =====================================================================================
     1. MATH
     ===================================================================================== */
  var RAD = Math.PI / 180;
  function sind(x) { return Math.sin(x * RAD); }
  function cosd(x) { return Math.cos(x * RAD); }
  function tand(x) { return Math.tan(x * RAD); }
  function asind(x) { return Math.asin(clamp(x, -1, 1)) / RAD; }
  function acosd(x) { return Math.acos(clamp(x, -1, 1)) / RAD; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function wrap360(x) { return ((x % 360) + 360) % 360; }

  var MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var MNAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MCUM = [0]; for (var mi = 0; mi < 11; mi++) MCUM.push(MCUM[mi] + MDAYS[mi]);
  /* Klein (1977) "recommended average day" for each month, as tabulated in Duffie & Beckman. */
  var REPDAY = [17, 47, 75, 105, 135, 162, 198, 228, 258, 288, 318, 344];
  function doy(m, d) { return MCUM[m - 1] + d; }
  function fromDoy(n) { var m = 0; while (m < 11 && n > MCUM[m + 1]) m++; return { m: m + 1, d: n - MCUM[m] }; }

  /* Cooper (1969): δ = 23.45° · sin[360/365 · (284 + n)] */
  function decl(n) { return 23.45 * sind(360 / 365 * (284 + n)); }

  /* Sun position. t = local solar time in hours. Azimuth: degrees clockwise from north (180 = south). */
  function sunPos(lat, n, t) {
    var d = decl(n), w = 15 * (t - 12);
    var a = asind(sind(lat) * sind(d) + cosd(lat) * cosd(d) * cosd(w));
    var ca = cosd(a), A;
    if (ca < 1e-6) A = lat >= d ? 180 : 0; /* sun at the zenith: azimuth undefined */
    else {
      A = acosd((sind(d) * cosd(lat) - cosd(d) * sind(lat) * cosd(w)) / ca);
      if (w > 0) A = 360 - A;
    }
    return { d: d, w: w, a: a, A: A, z: 90 - a, t: t };
  }

  /* Sunrise / sunset hour angle: cos ωs = −tan φ · tan δ */
  function dayLen(lat, n) {
    var d = decl(n), x = -tand(clamp(lat, -89.9, 89.9)) * tand(d), ws, polar = null;
    if (x <= -1) { ws = 180; polar = 'day'; } else if (x >= 1) { ws = 0; polar = 'night'; } else ws = acosd(x);
    return { d: d, x: x, ws: ws, rise: 12 - ws / 15, set: 12 + ws / 15, hours: 2 * ws / 15, polar: polar };
  }

  /* Kasten & Young (1989) relative air mass, z in degrees */
  function airMass(z) { return 1 / (cosd(z) + 0.50572 * Math.pow(96.07995 - z, -1.6364)); }

  /* Clear-sky irradiance (PVEducation): DNI = 1353 · 0.7^(AM^0.678); diffuse ≈ 10% of direct */
  function clearSky(s) {
    if (!(s.a > 0)) return { AM: Infinity, DNI: 0, DHI: 0, GHI: 0 };
    var AM = airMass(s.z), DNI = 1353 * Math.pow(0.7, Math.pow(AM, 0.678)), DHI = 0.1 * DNI;
    return { AM: AM, DNI: DNI, DHI: DHI, GHI: DNI * sind(s.a) + DHI };
  }

  /* Equation of time (minutes), PVEducation: B = 360/365 (n − 81) */
  function eot(n) { var B = 360 / 365 * (n - 81); return 9.87 * sind(2 * B) - 7.53 * cosd(B) - 1.5 * sind(B); }
  /* Time correction (minutes): TC = 4(λ − LSTM) + EoT, LSTM = 15° × ΔT_UTC. Solar = clock(standard) + TC/60 */
  function timeCorr(lon, tz, n) {
    var B = 360 / 365 * (n - 81), lstm = 15 * tz, e = eot(n);
    return { B: B, lstm: lstm, eot: e, tc: 4 * (lon - lstm) + e };
  }
  function clockToSolar(clock, o) { return clock - (o.dst ? 1 : 0) + timeCorr(o.lon, o.tz, o.n).tc / 60; }
  function solarToClock(solar, o) { return solar + (o.dst ? 1 : 0) - timeCorr(o.lon, o.tz, o.n).tc / 60; }

  /* PV chain for one instant: o = {az, rho, noct, g (%/°C), P (kW), L (%)} */
  function pv(o, s, c, tilt, Ta) {
    var ct = cosd(s.a) * sind(tilt) * cosd(s.A - o.az) + sind(s.a) * cosd(tilt);
    var r = { ct: ct, th: acosd(ct), tilt: tilt, Ta: Ta, Eb: 0, Ed: 0, Eg: 0, POA: 0, Tc: Ta, Pdc: 0, Pac: 0, P25: 0 };
    r.f = 1 + o.g / 100 * (Ta - 25);
    if (!(s.a > 0)) return r;
    r.Eb = c.DNI * Math.max(ct, 0);
    r.Ed = c.DHI * (1 + cosd(tilt)) / 2;
    r.Eg = c.GHI * o.rho * (1 - cosd(tilt)) / 2;
    r.POA = r.Eb + r.Ed + r.Eg;
    r.Tc = Ta + (o.noct - 20) / 800 * r.POA;
    r.f = 1 + o.g / 100 * (r.Tc - 25);
    r.Pdc = Math.max(0, o.P * r.POA / 1000 * r.f);
    r.Pac = r.Pdc * (1 - o.L / 100);
    r.P25 = o.P * r.POA / 1000 * (1 - o.L / 100); /* same light, cells held at 25 °C */
    return r;
  }

  /* Everything for one instant. o = full inputs incl. lat, n */
  function calc(o, t, tilt, Ta) {
    tilt = tilt == null ? o.tilt : tilt; Ta = Ta == null ? o.Ta : Ta;
    var s = sunPos(o.lat, o.n, t), c = clearSky(s), r = pv(o, s, c, tilt, Ta);
    r.s = s; r.AM = c.AM; r.DNI = c.DNI; r.DHI = c.DHI; r.GHI = c.GHI; r.ok = s.a > 0;
    return r;
  }

  /* Sun + clear-sky samples for a day, every 5 minutes (cached: independent of the array) */
  var STEPS = 288, DT = 24 / STEPS, dayCache = {}, dayCacheN = 0;
  function daySun(lat, n) {
    var key = lat.toFixed(4) + '|' + n;
    if (dayCache[key]) return dayCache[key];
    if (++dayCacheN > 400) { dayCache = {}; dayCacheN = 1; }
    var arr = [];
    for (var k = 0; k <= STEPS; k++) { var s = sunPos(lat, n, k * DT); s.c = clearSky(s); arr.push(s); }
    return (dayCache[key] = arr);
  }
  /* Daily totals. Energy = Σ P·Δt (Δt = 5 min). e: kWh AC, e25: kWh if cells stayed at 25 °C, ins: kWh/m² POA */
  function dayEnergy(o, lat, n, tilt, Ta, withPts) {
    var S = daySun(lat, n), e = 0, e25 = 0, ins = 0, pk = 0, pts = withPts ? [] : null;
    for (var k = 0; k <= STEPS; k++) {
      var s = S[k], p = 0;
      if (s.a > 0) {
        var r = pv(o, s, s.c, tilt, Ta); p = r.Pac;
        if (k < STEPS) { e += r.Pac * DT; e25 += r.P25 * DT; ins += r.POA / 1000 * DT; }
      }
      if (p > pk) pk = p;
      if (pts) pts.push([k * DT, p]);
    }
    return { e: e, e25: e25, ins: ins, peak: pk, pts: pts };
  }
  /* 12 representative days × days in month */
  function yearEnergy(o, temps, tilt) {
    var months = [], tot = 0;
    for (var i = 0; i < 12; i++) {
      var d = dayEnergy(o, o.lat, REPDAY[i], tilt, temps[i]);
      var m = { i: i, n: REPDAY[i], day: d.e, month: d.e * MDAYS[i], ins: d.ins * MDAYS[i], Ta: temps[i] };
      months.push(m); tot += m.month;
    }
    return { months: months, total: tot };
  }
  function tiltSweep(fn, max) {
    var pts = [], best = [0, -1];
    for (var b = 0; b <= max; b++) { var e = fn(b); pts.push([b, e]); if (e > best[1] + 1e-9) best = [b, e]; }
    return { pts: pts, best: best };
  }

  SH.sunMath = { decl: decl, sunPos: sunPos, dayLen: dayLen, airMass: airMass, clearSky: clearSky, eot: eot, timeCorr: timeCorr,
    clockToSolar: clockToSolar, solarToClock: solarToClock, calc: calc, dayEnergy: dayEnergy, yearEnergy: yearEnergy, doy: doy, REPDAY: REPDAY };

  /* =====================================================================================
     2. FORMATTING + SMALL HELPERS
     ===================================================================================== */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fx(x, d) {
    if (!isFinite(x)) return '—';
    var s = Math.abs(x).toFixed(d);
    if (+s === 0) return s;
    return (x < 0 ? '−' : '') + s;
  }
  function f0(x) { return isFinite(x) ? (x < 0 ? '−' : '') + Math.round(Math.abs(x)).toLocaleString('en-US') : '—'; }
  function f1(x) { return fx(x, 1); } function f2(x) { return fx(x, 2); } function f3(x) { return fx(x, 3); }
  function pm(x, d) { return (x < 0 ? '(' + fx(x, d) + ')' : fx(x, d)); } /* parenthesise negatives inside formulas */
  function hm(h) {
    if (!isFinite(h)) return '—';
    var m = Math.round(h * 60); m = ((m % 1440) + 1440) % 1440;
    var hh = Math.floor(m / 60), mm = m % 60;
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }
  var COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  function compass(a) { return COMPASS[Math.round(wrap360(a) / 22.5) % 16]; }
  function latLab(v) { return f2(Math.abs(v)) + '° ' + (v < 0 ? 'S' : 'N'); }
  function lonLab(v) { return f2(Math.abs(v)) + '° ' + (v < 0 ? 'W' : 'E'); }
  function num(v, d) { var x = parseFloat(v); return isFinite(x) ? x : d; }
  function niceStep(max, n) {
    var raw = max / (n || 5), p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), m = raw / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  }
  function ticks(max, n) {
    if (!(max > 0)) max = 1;
    var st = niceStep(max, n || 5), top = Math.ceil(max / st - 1e-9) * st, out = [];
    for (var v = 0; v <= top + st / 2; v += st) out.push(+v.toFixed(6));
    return { step: st, max: top, list: out };
  }
  function interp(pts, x) {
    if (!pts.length) return 0;
    if (x <= pts[0][0]) return pts[0][1];
    for (var i = 1; i < pts.length; i++) if (pts[i][0] >= x) {
      var a = pts[i - 1], b = pts[i], u = (x - a[0]) / ((b[0] - a[0]) || 1);
      return a[1] + u * (b[1] - a[1]);
    }
    return pts[pts.length - 1][1];
  }

  /* =====================================================================================
     3. INPUTS: presets, defaults, persistence
     ===================================================================================== */
  /* Presets set latitude, longitude (east +) and the standard-time UTC offset only.
     Coordinates are city centres (rounded). No climate data is preset: temperatures are user inputs. */
  var SITES = [
    ['phx', 'Phoenix, AZ', 33.45, -112.07, -7], ['tus', 'Tucson, AZ', 32.22, -110.97, -7], ['lax', 'Los Angeles, CA', 34.05, -118.24, -8],
    ['san', 'San Diego, CA', 32.72, -117.16, -8], ['sfo', 'San Francisco, CA', 37.77, -122.42, -8], ['sac', 'Sacramento, CA', 38.58, -121.49, -8],
    ['las', 'Las Vegas, NV', 36.17, -115.14, -8], ['den', 'Denver, CO', 39.74, -104.99, -7], ['abq', 'Albuquerque, NM', 35.08, -106.65, -7],
    ['slc', 'Salt Lake City, UT', 40.76, -111.89, -7], ['sea', 'Seattle, WA', 47.61, -122.33, -8], ['pdx', 'Portland, OR', 45.52, -122.68, -8],
    ['dfw', 'Dallas, TX', 32.78, -96.80, -6], ['hou', 'Houston, TX', 29.76, -95.37, -6], ['aus', 'Austin, TX', 30.27, -97.74, -6],
    ['chi', 'Chicago, IL', 41.88, -87.63, -6], ['msp', 'Minneapolis, MN', 44.98, -93.27, -6], ['mci', 'Kansas City, MO', 39.10, -94.58, -6],
    ['atl', 'Atlanta, GA', 33.75, -84.39, -5], ['mia', 'Miami, FL', 25.76, -80.19, -5], ['orl', 'Orlando, FL', 28.54, -81.38, -5],
    ['clt', 'Charlotte, NC', 35.23, -80.84, -5], ['dca', 'Washington, DC', 38.91, -77.04, -5], ['nyc', 'New York, NY', 40.71, -74.01, -5],
    ['bos', 'Boston, MA', 42.36, -71.06, -5], ['det', 'Detroit, MI', 42.33, -83.05, -5], ['hnl', 'Honolulu, HI', 21.31, -157.86, -10],
    ['anc', 'Anchorage, AK', 61.22, -149.90, -9],
    ['yyz', 'Toronto, Canada', 43.65, -79.38, -5], ['mex', 'Mexico City, Mexico', 19.43, -99.13, -6], ['lon', 'London, UK', 51.51, -0.13, 0],
    ['ber', 'Berlin, Germany', 52.52, 13.40, 1], ['nbo', 'Nairobi, Kenya', -1.29, 36.82, 3], ['sin', 'Singapore', 1.35, 103.82, 8],
    ['jnb', 'Johannesburg, South Africa', -26.20, 28.05, 2], ['syd', 'Sydney, Australia', -33.87, 151.21, 10], ['mel', 'Melbourne, Australia', -37.81, 144.96, 10]
  ];
  var SITE = {}; SITES.forEach(function (s) { SITE[s[0]] = s; });
  var ALBEDO = [[0.10, 'Asphalt / dark roof (≈0.10)'], [0.20, 'Grass or soil, common default (0.20)'], [0.30, 'Concrete (≈0.30)'],
    [0.60, 'Old or wet snow (≈0.60)'], [0.80, 'Fresh snow (≈0.80)']];

  var DEF = { site: 'phx', lat: 33.45, lon: -112.07, tz: -7, dst: false, month: 6, day: 21, t: 12, tilt: 20, az: 180, rho: 0.2,
    Ta: 38, noct: 45, g: -0.35, P: 7.2, L: 14, sumT: 30, winT: 10, temps: null, tempsEdited: false };

  function seasonTemps(sumT, winT, lat) {
    var mid = (sumT + winT) / 2, amp = (sumT - winT) / 2, peak = lat < 0 ? 0 : 6; /* July north, January south */
    return MNAMES.map(function (_, i) { return Math.round(mid + amp * Math.cos(2 * Math.PI * (i - peak) / 12)); });
  }
  function loadState() {
    var s = {}, saved = store.get('sun.inputs', {}) || {};
    Object.keys(DEF).forEach(function (k) {
      var v = saved[k];
      s[k] = (v === undefined || v === null || (typeof DEF[k] === 'number' && !isFinite(v))) ? DEF[k] : v;
    });
    if (!Array.isArray(s.temps) || s.temps.length !== 12) s.temps = seasonTemps(s.sumT, s.winT, s.lat);
    s.month = clamp(Math.round(s.month), 1, 12); s.day = clamp(Math.round(s.day), 1, MDAYS[s.month - 1]);
    return s;
  }
  var S = loadState(), saveTimer = 0;
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(function () { store.set('sun.inputs', S); }, 250); }
  function model() { var o = {}; for (var k in S) o[k] = S[k]; o.n = doy(S.month, S.day); return o; }

  /* =====================================================================================
     4. CSS (injected once)
     ===================================================================================== */
  function injectCSS() {
    if (document.getElementById('sh-sun-css')) return;
    var css = [
      '.sh-sun .side{padding:22px 18px 40px}',
      '.sh-sun-h{display:flex;align-items:center;gap:6px}',
      '.sh-sun-h i{font-style:normal;width:18px;height:18px;border-radius:50%;background:var(--navy);color:var(--paper);display:grid;place-items:center;font-size:10px;letter-spacing:0}',
      '.sh-sun-f2{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
      '.sh-sun .field{margin-bottom:8px}',
      '.sh-sun .inp input,.sh-sun .inp select{padding:7px 0;font-size:14px}',
      '.sh-sun .inp select{cursor:pointer}',
      '.sh-sun-srow{display:flex;justify-content:space-between;align-items:baseline;gap:6px;font-size:12px;color:var(--ink2);font-family:var(--sans)}',
      '.sh-sun-srow b{color:var(--ink);font-size:13.5px;font-variant-numeric:tabular-nums}',
      '.sh-sun-srow.sm{font-size:11.5px;margin:-2px 0 10px}',
      '.sh-sun input[type=range]{margin:4px 0 6px;display:block}',
      '.sh-sun-note{font-family:var(--sans);font-size:11.5px;color:var(--ink2);line-height:1.45;margin:2px 0 10px}',
      '.sh-sun-det{border:1px solid var(--rule);border-radius:10px;background:var(--card);margin:6px 0 4px;font-size:13px}',
      '.sh-sun-det>summary{cursor:pointer;padding:8px 11px;font-weight:600;color:var(--heading);font-size:13px}',
      '.sh-sun-det>div{padding:2px 11px 10px}',
      '.sh-sun-chk{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink2);margin:20px 0 0}',
      '.sh-sun-fx{font-family:var(--mono);font-size:11.5px;line-height:1.6;background:var(--navy-soft);color:var(--navy);border-radius:8px;padding:8px 10px;white-space:pre-wrap;word-break:break-word}',
      '.sh-sun-fx b{color:var(--ink)}',
      '.sh-sun-mini{border:1px solid var(--rule);background:var(--card);color:var(--ink2);border-radius:7px;padding:3px 9px;font-size:12px;font-family:var(--sans)}',
      '.sh-sun-mini:hover{border-color:var(--ink2);color:var(--ink)}',
      '.sh-sun-main{max-width:1180px}',
      '.sh-sun-jump{display:none;margin:-4px 0 6px}',
      '.sh-sun-head{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px 20px;margin-bottom:16px}',
      '.sh-sun-head h1{font-size:34px;margin:4px 0 4px}',
      '.sh-sun-head p{margin:0;color:var(--ink2);font-size:16px;max-width:640px;line-height:1.55}',
      '.sh-sun-nav{margin:0 0 18px}',
      '.sh-sun-nav a{font-weight:500}',
      '.sh-sun-row{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:18px}',
      '.sh-sun .card h5 .r{margin-left:auto;text-transform:none;letter-spacing:0;font-weight:500;font-size:12px}',
      '.sh-sun .card{margin-bottom:18px;min-width:0}',
      '.sh-sun-row>.card{margin-bottom:0}',
      '.sh-sun-cap{font-family:var(--sans);font-size:12.5px;color:var(--ink2);line-height:1.5;margin:8px 0 0}',
      '.sh-sun-cap.warn{color:var(--red);font-weight:600}',
      '.sh-sun-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
      '.sh-sun-tile{border:1px solid var(--rule);border-radius:11px;padding:10px 12px;font-family:var(--sans);background:var(--paper);min-width:0}',
      '.sh-sun-tile small{display:block;font-size:11.5px;color:var(--ink2);line-height:1.3}',
      '.sh-sun-tile b{display:block;font-size:24px;color:var(--heading);margin-top:2px;font-variant-numeric:tabular-nums;line-height:1.25;white-space:nowrap}',
      '.sh-sun-tile b span{font-size:13px;color:var(--ink2);font-weight:500}',
      '.sh-sun-tile em{display:block;font-style:normal;font-size:11px;color:var(--ink2);font-family:var(--mono);line-height:1.4}',
      '.sh-sun-tile.sh-sun-hero{background:var(--navy);border-color:var(--navy)}',
      '.sh-sun-tile.sh-sun-hero small,.sh-sun-tile.sh-sun-hero em,.sh-sun-tile.sh-sun-hero b span{color:var(--paper);opacity:.8}',
      '.sh-sun-tile.sh-sun-hero b{color:var(--paper)}',
      '.sh-sun-tile.sh-sun-hot b{color:var(--red)}',
      '.sh-sun-tile.sh-sun-dim b{color:var(--ink2)}',
      '.sh-sun-heat{margin-top:12px;font-family:var(--sans);font-size:13px;color:var(--ink2);line-height:1.55;background:var(--red-soft);border-radius:8px;padding:9px 11px}',
      '.sh-sun-heat.cool{background:var(--green-soft)}',
      '.sh-sun-heat b.k{color:var(--red)} .sh-sun-heat.cool b.k{color:var(--green)} .sh-sun-heat b{color:var(--ink)}',
      '.sh-sun-legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-family:var(--sans);font-size:12.5px;color:var(--ink2);margin:2px 0 6px}',
      '.sh-sun-legend span{display:flex;align-items:center;gap:6px}',
      '.sh-sun-legend i{width:16px;height:3px;border-radius:2px;display:inline-block}',
      '.sh-sun-chart{position:relative;min-height:60px;touch-action:pan-y}',
      '.sh-sun-chart svg{display:block;width:100%;height:auto;overflow:visible}',
      '.sh-sun-svg text{font-family:var(--sans)}',
      '.sh-sun-tip{position:absolute;z-index:5;pointer-events:none;background:var(--card);border:1px solid var(--rule);border-radius:8px;padding:7px 10px;font-family:var(--sans);font-size:12.5px;line-height:1.5;color:var(--ink);box-shadow:0 6px 20px rgba(0,0,0,.14);white-space:nowrap}',
      '.sh-sun-tip b{font-weight:700}',
      '.sh-sun-tip i{display:inline-block;width:10px;height:3px;border-radius:2px;margin-right:6px;vertical-align:middle}',
      '.sh-sun-next{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}',
      '.sh-sun-next a{display:block;background:var(--card);border:1px solid var(--rule);border-radius:12px;padding:12px 14px;font-family:var(--sans);text-decoration:none;color:var(--ink)}',
      '.sh-sun-next a:hover{border-color:var(--ink2)}',
      '.sh-sun-next b{display:block;color:var(--heading);font-size:14.5px;margin-bottom:2px}',
      '.sh-sun-next span{font-size:12.5px;color:var(--ink2);line-height:1.45;display:block}',
      /* math steps */
      '.sh-sun-mstep{display:grid;grid-template-columns:34px minmax(0,1fr) minmax(0,440px);gap:14px;padding:14px 0;border-top:1px solid var(--rule);align-items:start}',
      '.sh-sun-mstep:first-child{border-top:0;padding-top:4px}',
      '.sh-sun-mstep .k{width:30px;height:30px;border-radius:50%;background:var(--sun-soft);color:var(--sun-ink);font-family:var(--sans);font-weight:700;display:grid;place-items:center;font-size:13px}',
      '.sh-sun-mstep h6{font-family:var(--sans);font-size:15px;margin:3px 0 4px;color:var(--ink)}',
      '.sh-sun-mstep p{font-size:15px;line-height:1.6;color:var(--ink2);margin:0 0 6px}',
      '.sh-sun-mstep .src{margin:4px 0 0;padding:0;background:none;border:0;font-family:var(--sans);font-size:12px;color:var(--ink2);line-height:1.5}',
      '.sh-sun-mstep .src a{color:var(--ink2)}',
      '.sh-sun-mfx{font-family:var(--mono);font-size:12.5px;background:var(--navy-soft);border-radius:8px;padding:9px 11px;line-height:1.7;color:var(--navy);overflow-x:auto}',
      '.sh-sun-mfx .s{color:var(--ink);display:block;border-top:1px dashed var(--rule);margin-top:6px;padding-top:6px}',
      '.sh-sun-mfx b{color:var(--ink)}',
      '.sh-sun-srcline{font-family:var(--sans);font-size:12.5px;color:var(--ink2);margin-top:12px;line-height:1.6;border-top:1px solid var(--rule);padding-top:12px}',
      '.sh-sun-srcline a{color:var(--ink2)}',
      '.sh-sun-sum{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}',
      '.sh-sun .callout{font-family:var(--sans);font-size:14px}',
      '.sh-sun .callout a{color:inherit}',
      /* year */
      '.sh-sun-temps{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:6px;margin:8px 0 6px}',
      '.sh-sun-temps label{display:block;font-family:var(--sans);font-size:11px;color:var(--ink2);text-align:center;margin-bottom:2px}',
      '.sh-sun-temps input{width:100%;border:1px solid var(--rule);border-radius:7px;background:var(--card);color:var(--ink);font:500 13.5px var(--sans);padding:6px 2px;text-align:center;min-width:0}',
      '.sh-sun-temps input:focus{outline:none;border-color:var(--navy);box-shadow:0 0 0 3px var(--navy-soft)}',
      '.sh-sun-fill{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px;font-family:var(--sans);font-size:12.5px;color:var(--ink2)}',
      '.sh-sun-fill .inp{width:96px}',
      '.sh-sun-tbl{font-size:13px;margin:12px 0 0}',
      '.sh-sun-tbl td,.sh-sun-tbl th{padding:6px 10px;text-align:right;font-variant-numeric:tabular-nums}',
      '.sh-sun-tbl td:first-child,.sh-sun-tbl th:first-child{text-align:left}',
      /* widget */
      '.sh-sun-w .wout .sh-sun-wrow{display:flex;justify-content:space-between;font-size:13.5px;padding:4px 0;border-bottom:1px solid var(--rule);color:var(--ink2)}',
      '.sh-sun-w .wout .sh-sun-wrow b{color:var(--ink);font-variant-numeric:tabular-nums}',
      '.sh-sun-w .wout svg{display:block;width:100%;height:auto;margin-top:8px}',
      '.sh-sun-w .wlink{display:inline-block;margin-top:10px;font-size:13.5px;font-weight:600;color:var(--navy);text-decoration:none}',
      '.sh-sun-w .wlink:hover{text-decoration:underline}',
      '.sh-sun-w .field{margin-bottom:8px}',
      '.sh-sun-w .inp input,.sh-sun-w .inp select{padding:7px 0;font-size:14px}',
      /* responsive */
      '@media (max-width:1180px){.sh-sun-row{grid-template-columns:1fr}.sh-sun-next{grid-template-columns:repeat(2,minmax(0,1fr))}.sh-sun-mstep{grid-template-columns:34px minmax(0,1fr)}.sh-sun-mstep .sh-sun-mfx{grid-column:2}}',
      '@media (max-width:900px){.sh-sun.split .side{display:block;position:static;width:auto;height:auto;box-shadow:none;border-right:0;border-bottom:1px solid var(--rule);overflow:visible;z-index:auto}',
      '.sh-sun-head h1{font-size:28px}.sh-sun-temps{grid-template-columns:repeat(6,minmax(0,1fr))}.sh-sun-jump{display:inline-block}}',
      '@media (max-width:560px){.sh-sun-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.sh-sun-tile b{font-size:21px}.sh-sun-next{grid-template-columns:1fr}',
      '.sh-sun-diag text{font-size:17px}.sh-sun-diag text.sm{font-size:13px}.sh-sun-mstep{grid-template-columns:1fr;gap:6px}.sh-sun-mstep .k{width:26px;height:26px}.sh-sun-mstep .sh-sun-mfx{grid-column:1}.sh-sun-head h1{font-size:25px}}'
    ].join('\n');
    var st = document.createElement('style'); st.id = 'sh-sun-css'; st.textContent = css; document.head.appendChild(st);
  }

  /* =====================================================================================
     5. SVG: side-view sun diagram (+ top-view inset)
     ===================================================================================== */
  var uidN = 0;
  function sv(cls, extra) { return 'class="' + cls + '"' + (extra ? ' ' + extra : ''); }
  /* Class → color map lives in CSS so dark mode works */
  var SVG_CSS = '.sh-sun-svg .fsun{fill:var(--sun)}.sh-sun-svg .fsunink{fill:var(--sun-ink)}.sh-sun-svg .fnavy{fill:var(--navy)}' +
    '.sh-sun-svg .fink{fill:var(--ink)}.sh-sun-svg .fink2{fill:var(--ink2)}.sh-sun-svg .fred{fill:var(--red)}.sh-sun-svg .fgnd{fill:var(--paper2)}' +
    '.sh-sun-svg .froof{fill:var(--sun-soft)}.sh-sun-svg .fcard{fill:var(--card)}.sh-sun-svg .fnone{fill:none}' +
    '.sh-sun-svg .ssun{stroke:var(--sun)}.sh-sun-svg .snavy{stroke:var(--navy)}.sh-sun-svg .sred{stroke:var(--red)}.sh-sun-svg .srule{stroke:var(--rule)}' +
    '.sh-sun-svg .sink2{stroke:var(--ink2)}.sh-sun-svg .sink{stroke:var(--ink)}.sh-sun-svg .snavysoft{stroke:var(--navy-soft)}.sh-sun-svg .scard{stroke:var(--card)}';

  function sunDiagram(o, r, opt) {
    opt = opt || {};
    var id = 'shs' + (++uidN), b = o.tilt, s = r.s, a = s.a, dA = s.A - o.az, up = a > 0;
    var ap = Math.atan2(sind(a), cosd(a) * cosd(dA)) / RAD;        /* projected elevation in the array's vertical plane */
    var off = asind(cosd(a) * sind(dA));                             /* how far the sun is out of that plane */
    var inPlane = Math.abs(off) < 2, behind = up && r.ct < 0;
    var W = 520, GY = 248, H = 316, O = [338, GY], L = 196;
    var P = [O[0] - L * cosd(b), O[1] - L * sind(b)], C = [(O[0] + P[0]) / 2, (O[1] + P[1]) / 2];
    var cp = cosd(ap), sp = sind(ap), dist = 150;
    if (up) {
      if (sp > 0.01) dist = Math.min(dist, (C[1] - 38) / sp);
      if (cp > 0.01) dist = Math.min(dist, (W - 38 - C[0]) / cp);
      if (cp < -0.01) dist = Math.min(dist, (C[0] - 38) / -cp);
      dist = Math.max(dist, 64);
    }
    var SUN = up ? [C[0] + dist * cp, C[1] - dist * sp] : [cosd(dA) >= 0 ? W - 170 : 170, GY + 36];
    function pt(c, rr, t) { return [c[0] + rr * cosd(t), c[1] - rr * sind(t)]; }
    function arc(c, rr, t1, t2) { var p1 = pt(c, rr, t1), p2 = pt(c, rr, t2); return 'M' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' A' + rr + ' ' + rr + ' 0 0 0 ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1); }
    function txt(x, y, t, cls, anchor, size, weight) {
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" ' + sv(cls) + ' font-size="' + (size || 13.5) + '" font-weight="' + (weight || 700) + '" text-anchor="' + (anchor || 'start') + '">' + t + '</text>';
    }
    function line(x1, y1, x2, y2, cls, extra) { return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" ' + sv(cls, extra) + '/>'; }
    var g = '<style>' + SVG_CSS + '</style>';
    g += '<defs><marker id="' + id + 'r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="' + (behind ? 'fred' : 'fsun') + '"/></marker>' +
      '<marker id="' + id + 'n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="fnavy"/></marker></defs>';
    /* ground, roof wedge, horizon */
    g += '<rect x="0" y="' + GY + '" width="' + W + '" height="' + (H - GY) + '" class="fgnd"/>';
    g += '<polygon points="' + P[0].toFixed(1) + ',' + (P[1] + 7).toFixed(1) + ' ' + O[0] + ',' + (O[1]) + ' ' + P[0].toFixed(1) + ',' + GY + '" class="froof"/>';
    g += line(14, GY, W - 14, GY, 'sink2', 'stroke-dasharray="4 4" opacity=".6"');
    g += line(C[0], C[1], C[0] + 150, C[1], 'sink2', 'stroke-dasharray="4 4" opacity=".45"');
    /* array */
    g += line(P[0], P[1], O[0], O[1], 'snavy', 'stroke-width="11" stroke-linecap="round"');
    g += line(P[0], P[1], O[0], O[1], 'snavysoft', 'stroke-width="2" stroke-dasharray="14 6"');
    /* sun */
    var rays = '';
    for (var k = 0; k < 8; k++) { var t = k * 45; rays += line(SUN[0] + 22 * cosd(t), SUN[1] + 22 * sind(t), SUN[0] + 29 * cosd(t), SUN[1] + 29 * sind(t), up ? 'ssun' : 'sink2', 'stroke-width="3" stroke-linecap="round"' + (up ? '' : ' opacity=".5"')); }
    g += '<circle cx="' + SUN[0].toFixed(1) + '" cy="' + SUN[1].toFixed(1) + '" r="16" class="' + (up ? 'fsun' : 'fink2') + '"' + (up ? '' : ' opacity=".45"') + '/>' + rays;
    if (!up) g += cosd(dA) >= 0 ? txt(SUN[0] - 36, SUN[1] + 5, 'sun below horizon', 'fink2', 'end', 12, 600) : txt(SUN[0] + 36, SUN[1] + 5, 'sun below horizon', 'fink2', 'start', 12, 600);
    /* normal */
    var nx = sind(b), ny = -cosd(b);
    g += line(C[0], C[1], C[0] + 118 * nx, C[1] + 118 * ny, 'snavy', 'stroke-width="2" stroke-dasharray="5 4" marker-end="url(#' + id + 'n)"');
    var nl = [C[0] + 118 * nx + 8, C[1] + 118 * ny - 4];
    if (!opt.compact) g += txt(nl[0], nl[1], 'panel normal', 'fnavy', 'start', 12, 600);
    if (up) {
      /* ray */
      g += line(SUN[0] - 30 * cp, SUN[1] + 30 * sp, C[0] + 6 * cp, C[1] - 6 * sp, behind ? 'sred' : 'ssun', 'stroke-width="3" marker-end="url(#' + id + 'r)"' + (behind ? ' stroke-dasharray="7 5"' : ''));
      /* α arc */
      var aLab = inPlane ? 'α ' + f1(a) + '°' : 'α′ ' + f1(ap) + '°';
      g += '<path d="' + arc(C, 46, 0, ap) + '" class="ssun fnone" stroke-width="2"/>';
      var la = pt(C, 58, Math.min(ap * 0.5, 40));
      g += txt(la[0] + 2, la[1] + 5, aLab, 'fsunink', 'start');
      /* θ arc */
      var nA = 90 - b, t1 = Math.min(ap, nA), t2 = Math.max(ap, nA);
      if (t2 - t1 > 0.3) {
        g += '<path d="' + arc(C, 90, t1, t2) + '" class="sred fnone" stroke-width="2.5"/>';
        var thLab = inPlane ? 'θ ' + f1(r.th) + '°' : 'θ′ ' + f1(Math.abs(ap - nA)) + '°';
        if (t2 - t1 < 34) { /* narrow arc: label beside it, away from the two rays */
          /* put it on the normal's side, away from the sun ray */
          var la2 = ap >= nA ? nA - 10 : nA + 10, lt2 = pt(C, 100, la2);
          g += txt(lt2[0], lt2[1] + 5, thLab, 'fred', cosd(la2) > 0.3 ? 'start' : cosd(la2) < -0.3 ? 'end' : (ap >= nA ? 'start' : 'end'));
        } else {
          var mid = (t1 + t2) / 2, lt = pt(C, 104, mid);
          g += txt(lt[0], lt[1] + 5, thLab, 'fred', cosd(mid) >= 0.2 ? 'start' : cosd(mid) <= -0.2 ? 'end' : 'middle');
        }
      }
    }
    /* β arc */
    if (b > 0.5) {
      g += '<path d="' + arc(O, 58, 180 - b, 180) + '" class="snavy fnone" stroke-width="2"/>';
      var lb = pt(O, 70, 180 - Math.max(b, 12) / 2);
      g += txt(lb[0], lb[1] + 5, 'β ' + f0(b) + '°', 'fnavy', 'end');
    }
    /* compass labels on the ground */
    g += txt(14, GY + 26, '← ' + compass(o.az + 180) + ' (back)', 'fink2', 'start', 12, 500);
    g += txt(W - 14, GY + 26, '(facing) ' + compass(o.az) + ' →', 'fink2', 'end', 12, 500);
    /* top-view inset */
    if (!opt.noInset) {
      var cx = 52, cy = 52, rr = 34;
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '" class="fcard srule" stroke-width="1.5"/>';
      g += txt(cx, cy - rr - 4, 'N', 'fink2 sm', 'middle', 10.5, 700) + txt(cx + rr + 4, cy + 4, 'E', 'fink2 sm', 'start', 10.5, 600) +
        txt(cx, cy + rr + 12, 'S', 'fink2 sm', 'middle', 10.5, 600) + txt(cx - rr - 4, cy + 4, 'W', 'fink2 sm', 'end', 10.5, 600);
      var fxp = cx + (rr - 6) * sind(o.az), fyp = cy - (rr - 6) * cosd(o.az);
      g += line(cx - 9 * cosd(o.az), cy - 9 * sind(o.az), cx + 9 * cosd(o.az), cy + 9 * sind(o.az), 'snavy', 'stroke-width="5" stroke-linecap="round"');
      g += line(cx, cy, fxp, fyp, 'snavy', 'stroke-width="1.6" marker-end="url(#' + id + 'n)"');
      if (up) {
        var sr = rr * (90 - a) / 90, sx2 = cx + sr * sind(s.A), sy2 = cy - sr * cosd(s.A);
        g += '<circle cx="' + sx2.toFixed(1) + '" cy="' + sy2.toFixed(1) + '" r="5" class="fsun"/>';
      }
      g += txt(cx, cy + rr + 26, 'top view', 'fink2 sm', 'middle', 10.5, 500);
    }
    return '<svg class="sh-sun-svg sh-sun-diag" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Side view of the array: sun elevation ' + f1(a) + ' degrees, angle of incidence ' + f1(r.th) + ' degrees">' + g + '</svg>';
  }
  function diagramCaption(o, r, dl) {
    var s = r.s, a = s.a, dA = s.A - o.az, off = asind(cosd(a) * sind(dA));
    if (!(a > 0)) {
      if (dl.polar === 'night') return { warn: true, html: 'Polar night: the sun does not rise on this date at this latitude. No power.' };
      return { warn: true, html: 'The sun is below the horizon at ' + hm(s.t) + ' solar time (sunrise ' + hm(dl.rise) + ', sunset ' + hm(dl.set) + '). No power.' };
    }
    if (r.ct < 0) return { warn: true, html: 'The sun is behind the plane of the array (cos θ = ' + f3(r.ct) + ' &lt; 0). No direct beam reaches the front of the modules; only sky and ground light does.' };
    if (Math.abs(off) >= 2) return { warn: false, html: 'The sun is ' + f0(Math.abs(off)) + '° off to the ' + (off > 0 ? 'right' : 'left') + ' of the direction the array faces, so the drawing shows it projected onto this side view (α′, θ′). True values: elevation α = <b>' + f1(a) + '°</b>, incidence θ = <b>' + f1(r.th) + '°</b>.' };
    return { warn: false, html: 'θ = 0° means the sun hits the panel straight on. The usable direct light scales with cos θ.' };
  }

  /* =====================================================================================
     6. CHARTS (line + bar) with crosshair/tooltip that follows the pointer
     ===================================================================================== */
  function chartFrame(host, cfg) {
    var W = Math.max(280, Math.round(host.clientWidth || 700)), H = cfg.h || 250;
    var Lm = cfg.left || (cfg.ylabel ? 58 : 50), Rm = 14, Tm = 12, Bm = 30, pw = W - Lm - Rm, ph = H - Tm - Bm;
    return { W: W, H: H, L: Lm, R: Rm, T: Tm, B: Bm, pw: pw, ph: ph };
  }
  function gridSvg(F, cfg, X, Y) {
    var g = '';
    cfg.yt.list.forEach(function (v) {
      g += '<line x1="' + F.L + '" x2="' + (F.W - F.R) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" class="srule"/>' +
        '<text x="' + (F.L - 7) + '" y="' + (Y(v) + 4).toFixed(1) + '" class="fink2" font-size="11.5" text-anchor="end">' + (cfg.yfmt ? cfg.yfmt(v) : v) + '</text>';
    });
    if (cfg.ylabel) g += '<text x="12" y="' + (F.T + F.ph / 2) + '" class="fink2" font-size="11.5" text-anchor="middle" transform="rotate(-90 12 ' + (F.T + F.ph / 2) + ')">' + cfg.ylabel + '</text>';
    return g;
  }
  function lineChart(host, cfg) {
    var F = chartFrame(host, cfg), x0 = cfg.x0, x1 = cfg.x1;
    var yt = ticks(cfg.ymax || 1, F.ph < 150 ? 4 : 5); cfg.yt = yt;
    var X = function (x) { return F.L + (x - x0) / (x1 - x0) * F.pw; }, Y = function (y) { return F.T + F.ph - (y / yt.max) * F.ph; };
    var g = '<style>' + SVG_CSS + '</style>' + gridSvg(F, cfg, X, Y);
    var xt = cfg.xticks.filter(function (v) { return v >= x0 - 1e-9 && v <= x1 + 1e-9; });
    var every = Math.max(1, Math.ceil(xt.length * 46 / F.pw));
    xt.forEach(function (v, i) { if (i % every === 0) g += '<text x="' + X(v).toFixed(1) + '" y="' + (F.H - 9) + '" class="fink2" font-size="11.5" text-anchor="middle">' + cfg.xfmt(v) + '</text>'; });
    g += '<line x1="' + F.L + '" x2="' + (F.W - F.R) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" class="sink2" opacity=".55"/>';
    cfg.series.forEach(function (s) {
      var pts = s.pts.filter(function (p) { return p[0] >= x0 - 1e-9 && p[0] <= x1 + 1e-9; });
      if (!pts.length) return;
      var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ');
      if (s.fill) g += '<path d="' + d + ' L' + X(pts[pts.length - 1][0]).toFixed(1) + ' ' + Y(0) + ' L' + X(pts[0][0]).toFixed(1) + ' ' + Y(0) + 'Z" style="fill:' + s.color + '" opacity=".08"/>';
      g += '<path d="' + d + '" fill="none" style="stroke:' + s.color + '" stroke-width="2" stroke-linejoin="round"/>';
    });
    (cfg.markers || []).forEach(function (m) {
      if (m.x < x0 || m.x > x1) return;
      g += '<line x1="' + X(m.x).toFixed(1) + '" x2="' + X(m.x).toFixed(1) + '" y1="' + F.T + '" y2="' + Y(0) + '" class="sink" stroke-dasharray="3 3" opacity=".55"/>';
      (m.dots || []).forEach(function (d) { g += '<circle cx="' + X(m.x).toFixed(1) + '" cy="' + Y(d.y).toFixed(1) + '" r="4.5" style="fill:' + d.c + '" class="scard" stroke-width="2"/>'; });
      if (m.label) {
        var right = X(m.x) < F.L + F.pw * 0.7;
        g += '<text x="' + (X(m.x) + (right ? 6 : -6)).toFixed(1) + '" y="' + (F.T + 11) + '" class="fink" font-size="11.5" font-weight="600" text-anchor="' + (right ? 'start' : 'end') + '">' + m.label + '</text>';
      }
    });
    var hov = '<g class="hv" style="display:none"><line x1="0" x2="0" y1="' + F.T + '" y2="' + Y(0) + '" class="sink2" stroke-width="1"/>' +
      cfg.series.map(function (s) { return '<circle r="4.5" cx="0" cy="0" style="fill:' + s.color + '" class="scard" stroke-width="2"/>'; }).join('') + '</g>';
    host.innerHTML = '<svg class="sh-sun-svg" viewBox="0 0 ' + F.W + ' ' + F.H + '" width="' + F.W + '" height="' + F.H + '" role="img" aria-label="' + esc(cfg.aria || 'chart') + '">' + g + hov +
      '<rect x="' + F.L + '" y="' + F.T + '" width="' + F.pw + '" height="' + F.ph + '" fill="transparent" class="hit"' + (cfg.onClick ? ' style="cursor:crosshair"' : '') + '/></svg><div class="sh-sun-tip" hidden></div>';
    var svg = host.querySelector('svg'), hv = svg.querySelector('.hv'), tip = host.querySelector('.sh-sun-tip'), hit = svg.querySelector('.hit');
    var hl = hv.querySelector('line'), dots = hv.querySelectorAll('circle');
    function xAt(ev) { var bb = svg.getBoundingClientRect(); var px = (ev.clientX - bb.left) * F.W / bb.width; return { x: clamp(x0 + (px - F.L) / F.pw * (x1 - x0), x0, x1), px: ev.clientX - bb.left, py: ev.clientY - bb.top, k: F.W / bb.width }; }
    function move(ev) {
      var p = xAt(ev), xv = cfg.snap ? cfg.snap(p.x) : p.x, X0 = X(xv);
      hv.style.display = '';
      hl.setAttribute('x1', X0); hl.setAttribute('x2', X0);
      var vals = cfg.series.map(function (s, i) { var y = interp(s.pts, xv); dots[i].setAttribute('cx', X0); dots[i].setAttribute('cy', Y(y)); return y; });
      tip.innerHTML = cfg.tip(xv, vals); tip.hidden = false;
      var hw = host.clientWidth, tw = tip.offsetWidth, th = tip.offsetHeight;
      var lx = p.px + 14; if (lx + tw > hw) lx = p.px - tw - 14; if (lx < 0) lx = 0;
      var ly = p.py - th - 12; if (ly < 0) ly = p.py + 16;
      tip.style.left = lx + 'px'; tip.style.top = ly + 'px';
    }
    function leave() { hv.style.display = 'none'; tip.hidden = true; }
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); hit.addEventListener('pointerleave', leave);
    if (cfg.onClick) hit.addEventListener('click', function (ev) { cfg.onClick(cfg.snap ? cfg.snap(xAt(ev).x) : xAt(ev).x); });
  }
  function barChart(host, cfg) {
    var F = chartFrame(host, cfg), n = cfg.vals.length, yt = ticks(cfg.ymax || Math.max.apply(null, cfg.vals) || 1, 5); cfg.yt = yt;
    var bw = F.pw / n, X = function (i) { return F.L + i * bw; }, Y = function (y) { return F.T + F.ph - (y / yt.max) * F.ph; };
    var g = '<style>' + SVG_CSS + '</style>' + gridSvg(F, cfg, X, Y);
    var every = bw < 26 ? 2 : 1;
    cfg.vals.forEach(function (v, i) {
      var h = Math.max(0, Y(0) - Y(v)), pad = Math.min(10, bw * 0.18);
      g += '<rect class="sh-sun-bar" data-i="' + i + '" x="' + (X(i) + pad).toFixed(1) + '" y="' + Y(v).toFixed(1) + '" width="' + (bw - 2 * pad).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3" style="fill:' + cfg.color + '"/>';
      if (i % every === 0) g += '<text x="' + (X(i) + bw / 2).toFixed(1) + '" y="' + (F.H - 9) + '" class="fink2" font-size="11.5" text-anchor="middle">' + cfg.cats[i] + '</text>';
    });
    g += '<line x1="' + F.L + '" x2="' + (F.W - F.R) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" class="sink2" opacity=".55"/>';
    host.innerHTML = '<svg class="sh-sun-svg" viewBox="0 0 ' + F.W + ' ' + F.H + '" width="' + F.W + '" height="' + F.H + '" role="img" aria-label="' + esc(cfg.aria || 'bar chart') + '">' + g +
      '<rect x="' + F.L + '" y="' + F.T + '" width="' + F.pw + '" height="' + F.ph + '" fill="transparent" class="hit"/></svg><div class="sh-sun-tip" hidden></div>';
    var svg = host.querySelector('svg'), tip = host.querySelector('.sh-sun-tip'), hit = svg.querySelector('.hit'), bars = svg.querySelectorAll('.sh-sun-bar');
    function move(ev) {
      var bb = svg.getBoundingClientRect(), px = (ev.clientX - bb.left) * F.W / bb.width, i = clamp(Math.floor((px - F.L) / bw), 0, n - 1);
      for (var j = 0; j < bars.length; j++) bars[j].setAttribute('opacity', j === i ? '1' : '.55');
      tip.innerHTML = cfg.tip(i); tip.hidden = false;
      var mx = ev.clientX - bb.left, my = ev.clientY - bb.top, hw = host.clientWidth, tw = tip.offsetWidth, th = tip.offsetHeight;
      var lx = mx + 14; if (lx + tw > hw) lx = mx - tw - 14; if (lx < 0) lx = 0;
      var ly = my - th - 12; if (ly < 0) ly = my + 16;
      tip.style.left = lx + 'px'; tip.style.top = ly + 'px';
    }
    function leave() { for (var j = 0; j < bars.length; j++) bars[j].removeAttribute('opacity'); tip.hidden = true; }
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); hit.addEventListener('pointerleave', leave);
  }
  function legend(items) { return items.map(function (it) { return '<span><i style="background:' + it.color + '"></i>' + it.label + '</span>'; }).join(''); }
  function tipDot(color) { return '<i style="background:' + color + '"></i>'; }

  /* =====================================================================================
     7. SIDE PANEL (inputs, shared by all four views)
     ===================================================================================== */
  function opt(v, label, sel) { return '<option value="' + esc(v) + '"' + (sel ? ' selected' : '') + '>' + esc(label) + '</option>'; }
  function field(label, inner, unit, cls) { return '<div class="field' + (cls ? ' ' + cls : '') + '"><label>' + label + '</label><div class="inp">' + inner + (unit != null ? '<span class="u" data-o="' + unit + '"></span>' : '') + '</div></div>'; }
  function sideHTML() {
    var sites = '<optgroup label="United States">' + SITES.slice(0, 28).map(function (s) { return opt(s[0], s[1], S.site === s[0]); }).join('') + '</optgroup>' +
      '<optgroup label="International">' + SITES.slice(28).map(function (s) { return opt(s[0], s[1], S.site === s[0]); }).join('') + '</optgroup>' +
      opt('custom', 'Custom location', S.site === 'custom');
    return '<aside class="side">' +
      '<h3>☀ Sun &amp; Energy Estimator</h3>' +
      '<div class="sub">Work out where the sun is, how much light reaches the panels, how much heat costs you, and what the system makes on a clear day.</div>' +
      '<button type="button" class="sh-sun-mini sh-sun-jump" data-act="jump">Jump to results ↓</button>' +
      '<h4 class="sh-sun-h"><i>1</i>Location &amp; time</h4>' +
      field('Site preset', '<select data-k="site" aria-label="Site preset">' + sites + '</select>') +
      '<div class="sh-sun-f2">' +
      field('Latitude φ', '<input data-k="lat" type="number" step="0.01" min="-80" max="80" inputmode="decimal" aria-label="Latitude in degrees, north positive">', 'latu') +
      field('Longitude λ', '<input data-k="lon" type="number" step="0.01" min="-180" max="180" inputmode="decimal" aria-label="Longitude in degrees, east positive">', 'lonu') +
      '</div>' +
      '<div class="sh-sun-note">South latitudes and west longitudes are negative. Presets fill in latitude, longitude and time zone only; you enter the temperatures.</div>' +
      '<div class="sh-sun-f2">' +
      field('Month', '<select data-k="month" aria-label="Month">' + MNAMES.map(function (m, i) { return opt(i + 1, m, S.month === i + 1); }).join('') + '</select>') +
      field('Day', '<input data-k="day" type="number" min="1" max="31" step="1" inputmode="numeric" aria-label="Day of month">', 'doy') +
      '</div>' +
      '<div class="sh-sun-srow"><span>Solar time</span><b data-o="tlab"></b></div>' +
      '<input type="range" data-k="tmin" min="0" max="1440" step="5" aria-label="Solar time">' +
      '<div class="sh-sun-srow sm"><span data-o="rise"></span><span data-o="dlen"></span><span data-o="set"></span></div>' +
      '<details class="sh-sun-det"><summary>Clock time ↔ solar time</summary><div>' +
      '<div class="sh-sun-f2">' +
      field('UTC offset (standard)', '<input data-k="tz" type="number" step="0.5" min="-12" max="14" aria-label="UTC offset in hours, standard time">', 'tzu') +
      '<label class="sh-sun-chk"><input type="checkbox" data-k="dst"> Daylight saving</label>' +
      '</div>' +
      field('Clock time on the wall', '<input data-k="clock" type="time" step="300" aria-label="Clock time">') +
      '<div class="sh-sun-fx" data-o="clockfx"></div>' +
      '<div class="sh-sun-note" style="margin-top:6px">Tick daylight saving only if it is in effect on this date (in most of the US: second Sunday in March to first Sunday in November; Arizona and Hawaii don\'t use it).</div>' +
      '</div></details>' +

      '<h4 class="sh-sun-h"><i>2</i>Array orientation</h4>' +
      '<div class="sh-sun-srow"><span>Tilt β (roof pitch)</span><b data-o="tiltlab"></b></div>' +
      '<input type="range" data-k="tilt" min="0" max="60" step="1" aria-label="Tilt in degrees">' +
      '<div class="sh-sun-srow"><span>Azimuth γ (direction it faces)</span><b data-o="azlab"></b></div>' +
      '<input type="range" data-k="az" min="0" max="355" step="5" aria-label="Azimuth in degrees clockwise from north">' +
      '<div class="sh-sun-srow sm"><span>0° N</span><span>90° E</span><span>180° S</span><span>270° W</span></div>' +
      '<div style="margin:-4px 0 10px"><button type="button" class="sh-sun-mini" data-act="equator">Face the equator</button></div>' +
      field('Ground albedo ρ', '<select data-k="rho" aria-label="Ground albedo">' + ALBEDO.map(function (a) { return opt(a[0], a[1], Math.abs(S.rho - a[0]) < 1e-9); }).join('') + '</select>') +

      '<h4 class="sh-sun-h"><i>3</i>Heat</h4>' +
      '<div class="sh-sun-srow"><span>Ambient (air) temp Tₐ</span><b data-o="talab"></b></div>' +
      '<input type="range" data-k="Ta" min="-20" max="50" step="1" aria-label="Ambient temperature in degrees Celsius">' +
      '<div class="sh-sun-f2">' +
      field('Module NOCT', '<input data-k="noct" type="number" step="0.5" min="30" max="60" aria-label="NOCT in degrees Celsius">', 'cu') +
      field('Temp. coeff. γ', '<input data-k="g" type="number" step="0.01" min="-1" max="0" aria-label="Temperature coefficient of Pmax, percent per degree">', 'pcu') +
      '</div>' +
      '<div class="sh-sun-note">Both are on the module datasheet (γ is the temperature coefficient of Pmax). Typical crystalline modules: NOCT 42–48 °C, γ about −0.3 to −0.45 %/°C.</div>' +

      '<h4 class="sh-sun-h"><i>4</i>System</h4>' +
      '<div class="sh-sun-f2">' +
      field('DC system size', '<input data-k="P" type="number" step="0.1" min="0.1" max="10000" aria-label="DC system size in kilowatts">', 'kwu') +
      field('System losses L', '<input data-k="L" type="number" step="0.5" min="0" max="60" aria-label="System losses in percent">', 'pctu') +
      '</div>' +
      '<div class="sh-sun-note">14% is the default loss in NREL PVWatts V5 (soiling, shading, mismatch, wiring, connections, light-induced degradation, nameplate rating, age, availability).</div>' +
      '<button type="button" class="sh-sun-mini" data-act="reset">Reset all inputs</button>' +
      '</aside>';
  }
  var UNITS = { cu: '°C', pcu: '%/°C', kwu: 'kW', pctu: '%' };
  function setVal(side, k, v) {
    var el = side.querySelector('[data-k="' + k + '"]');
    if (!el || el === document.activeElement) return;
    if (el.type === 'checkbox') el.checked = !!v; else if (String(el.value) !== String(v)) el.value = v;
  }
  function out(root, k, html) { var els = root.querySelectorAll('[data-o="' + k + '"]'); for (var i = 0; i < els.length; i++) els[i].innerHTML = html; }

  function syncSide(side) {
    var o = model(), dl = dayLen(S.lat, o.n), tc = timeCorr(S.lon, S.tz, o.n);
    setVal(side, 'site', S.site); setVal(side, 'lat', S.lat); setVal(side, 'lon', S.lon); setVal(side, 'month', S.month); setVal(side, 'day', S.day);
    setVal(side, 'tmin', Math.round(S.t * 60)); setVal(side, 'tz', S.tz); setVal(side, 'dst', S.dst); setVal(side, 'clock', hm(solarToClock(S.t, o)));
    setVal(side, 'tilt', S.tilt); setVal(side, 'az', S.az); setVal(side, 'rho', S.rho); setVal(side, 'Ta', S.Ta);
    setVal(side, 'noct', S.noct); setVal(side, 'g', S.g); setVal(side, 'P', S.P); setVal(side, 'L', S.L);
    var dayEl = side.querySelector('[data-k="day"]'); if (dayEl) dayEl.max = MDAYS[S.month - 1];
    Object.keys(UNITS).forEach(function (k) { out(side, k, UNITS[k]); });
    out(side, 'latu', S.lat < 0 ? '°S' : '°N'); out(side, 'lonu', S.lon < 0 ? '°W' : '°E'); out(side, 'doy', 'day ' + o.n);
    out(side, 'tzu', 'h'); out(side, 'tlab', hm(S.t) + ' <span style="font-weight:400;color:var(--ink2)">(' + hm(solarToClock(S.t, o)) + ' clock)</span>');
    if (dl.polar === 'day') { out(side, 'rise', '24 h daylight'); out(side, 'dlen', 'midnight sun'); out(side, 'set', ''); }
    else if (dl.polar === 'night') { out(side, 'rise', 'no sunrise'); out(side, 'dlen', 'polar night'); out(side, 'set', ''); }
    else { out(side, 'rise', '↑ ' + hm(dl.rise)); out(side, 'dlen', f1(dl.hours) + ' h daylight'); out(side, 'set', hm(dl.set) + ' ↓'); }
    out(side, 'tiltlab', f0(S.tilt) + '°'); out(side, 'azlab', f0(S.az) + '° ' + compass(S.az)); out(side, 'talab', f0(S.Ta) + ' °C');
    out(side, 'clockfx',
      'LSTM = 15° × ΔT<sub>UTC</sub> = 15 × ' + pm(S.tz, 1) + ' = ' + f1(tc.lstm) + '°\n' +
      'B = 360/365 × (n − 81) = ' + f1(tc.B) + '°\n' +
      'EoT = 9.87 sin 2B − 7.53 cos B − 1.5 sin B\n    = <b>' + f1(tc.eot) + ' min</b>\n' +
      'TC = 4 × (λ − LSTM) + EoT\n   = 4 × (' + f2(S.lon) + ' − ' + pm(tc.lstm, 1) + ') + ' + pm(tc.eot, 1) + '\n   = <b>' + f1(tc.tc) + ' min</b>\n' +
      'solar = clock + TC/60' + (S.dst ? ' − 1 h (DST)' : '') + '\n' +
      '<b>' + hm(S.t) + ' solar = ' + hm(solarToClock(S.t, o)) + ' clock</b>\n' +
      (dl.polar ? '' : 'sunrise ' + hm(solarToClock(dl.rise, o)) + ' · solar noon ' + hm(solarToClock(12, o)) + ' · sunset ' + hm(solarToClock(dl.set, o)) + ' clock'));
  }

  function flipAzForHemisphere(oldLat, newLat) {
    if ((oldLat < 0) === (newLat < 0)) return;
    if (newLat < 0 && S.az === 180) S.az = 0; else if (newLat >= 0 && S.az === 0) S.az = 180;
    if (!S.tempsEdited) S.temps = seasonTemps(S.sumT, S.winT, newLat);
  }

  function onSideInput(ev, side, refresh) {
    var el = ev.target, k = el.getAttribute('data-k'); if (!k) return;
    var v = el.type === 'checkbox' ? el.checked : el.value, x = parseFloat(v), oldLat = S.lat;
    switch (k) {
      case 'site':
        if (v !== 'custom' && SITE[v]) { var s = SITE[v]; S.lat = s[2]; S.lon = s[3]; S.tz = s[4]; flipAzForHemisphere(oldLat, S.lat); }
        S.site = v; break;
      case 'lat': if (!isFinite(x)) return; S.lat = clamp(x, -80, 80); S.site = 'custom'; flipAzForHemisphere(oldLat, S.lat); break;
      case 'lon': if (!isFinite(x)) return; S.lon = clamp(x, -180, 180); S.site = 'custom'; break;
      case 'tz': if (!isFinite(x)) return; S.tz = clamp(x, -12, 14); break;
      case 'dst': S.dst = !!v; break;
      case 'month': S.month = clamp(Math.round(x), 1, 12); S.day = Math.min(S.day, MDAYS[S.month - 1]); break;
      case 'day': if (!isFinite(x)) return; S.day = clamp(Math.round(x), 1, MDAYS[S.month - 1]); break;
      case 'tmin': S.t = x / 60; break;
      case 'clock': {
        var m = /^(\d{1,2}):(\d{2})/.exec(v); if (!m) return;
        var st = clockToSolar(+m[1] + m[2] / 60, model()); S.t = clamp(Math.round(st * 12) / 12, 0, 24); break;
      }
      case 'rho': S.rho = x; break;
      case 'tilt': S.tilt = x; break;
      case 'az': S.az = x; break;
      case 'Ta': S.Ta = x; break;
      case 'noct': if (!isFinite(x)) return; S.noct = clamp(x, 20, 80); break;
      case 'g': if (!isFinite(x)) return; S.g = clamp(x, -2, 0.5); break;
      case 'P': if (!isFinite(x) || x <= 0) return; S.P = clamp(x, 0.01, 100000); break;
      case 'L': if (!isFinite(x)) return; S.L = clamp(x, 0, 99); break;
      default: return;
    }
    save(); syncSide(side); refresh();
  }

  /* =====================================================================================
     8. VIEWS
     ===================================================================================== */
  var SRC = {
    decl: ['PVEducation: Declination angle', 'https://www.pveducation.org/pvcdrom/properties-of-sunlight/declination-angle'],
    time: ['PVEducation: Solar time', 'https://www.pveducation.org/pvcdrom/properties-of-sunlight/solar-time'],
    elev: ['PVEducation: Elevation angle', 'https://www.pveducation.org/pvcdrom/properties-of-sunlight/elevation-angle'],
    azim: ['PVEducation: Azimuth angle', 'https://www.pveducation.org/pvcdrom/properties-of-sunlight/azimuth-angle'],
    am: ['PVEducation: Air mass', 'https://www.pveducation.org/pvcdrom/properties-of-sunlight/air-mass'],
    amSandia: ['Sandia PVPMC: Air mass (Kasten–Young)', 'https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/irradiance-insolation/air-mass/'],
    tilted: ['PVEducation: Solar radiation on a tilted surface', 'https://www.pveducation.org/pvcdrom/properties-of-sunlight/solar-radiation-on-a-tilted-surface'],
    poa: ['Sandia PVPMC: Plane-of-array irradiance', 'https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/plane-of-array-poa-irradiance/'],
    noct: ['Sandia PVPMC: NOCT cell temperature', 'https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/cell-temperature/noct-cell-temperature/'],
    pvw: ['NREL: PVWatts Version 5 Manual (Dobos 2014)', 'https://www.nrel.gov/docs/fy14osti/62641.pdf'],
    pvwatts: ['NREL PVWatts Calculator', 'https://pvwatts.nrel.gov/']
  };
  function srcLink(k) { return '<a href="' + SRC[k][1] + '" target="_blank" rel="noopener">' + SRC[k][0] + '</a>'; }

  function headHTML(view, eyebrow, title, lede) {
    var tabs = [['', 'Estimator'], ['math', 'Show the math'], ['tilt', 'Best tilt'], ['year', 'Year']];
    return '<div class="sh-sun-head"><div><div class="eyebrow">' + eyebrow + '</div><h1>' + title + '</h1><p>' + lede + '</p></div></div>' +
      '<nav class="chips sh-sun-nav" aria-label="Estimator sections">' +
      tabs.map(function (t) { return '<a href="#/sun' + (t[0] ? '/' + t[0] : '') + '" class="' + (t[0] === view ? 'on' : '') + '"' + (t[0] === view ? ' aria-current="page"' : '') + '>' + t[1] + '</a>'; }).join('') +
      '<a href="#/refresher/kwh">✎ Try a practice problem →</a></nav>';
  }
  function tile(label, val, unit, em, cls) { return '<div class="sh-sun-tile ' + (cls || '') + '"><small>' + label + '</small><b>' + val + '<span>' + unit + '</span></b><em>' + em + '</em></div>'; }
  function timeRange(dl) {
    if (dl.polar) return [0, 24];
    return [Math.max(0, Math.floor(dl.rise - 0.5)), Math.min(24, Math.ceil(dl.set + 0.5))];
  }
  function snap5(x) { return Math.round(x * 12) / 12; }
  function cmpTemp() { return S.Ta > 15 ? 10 : 35; }

  /* ---------- estimator ---------- */
  var VIEWS = {};
  VIEWS[''] = {
    build: function (main) {
      main.innerHTML = headHTML('', 'Tools · Sun &amp; Energy', 'How much power will this array make?',
        'Move any input. Every result is calculated live from standard solar geometry and PV temperature formulas, and you can open the math step by step.') +
        '<div class="sh-sun-row">' +
        '<div class="card"><h5>Sun angle on the array <span class="r" data-o="diagsub"></span></h5><div data-o="diag"></div><p class="sh-sun-cap" data-o="diagcap"></p></div>' +
        '<div class="card"><h5>Results at <span data-o="tnow"></span><span class="r">clear sky</span></h5><div class="sh-sun-tiles" data-o="tiles"></div><div class="sh-sun-heat" data-o="heat"></div></div>' +
        '</div>' +
        '<div class="card" style="margin-top:18px"><h5>Power through the day: heat effect <span class="r" data-o="daysum"></span></h5>' +
        '<div class="sh-sun-legend" data-o="legend"></div><div class="sh-sun-chart" data-o="daychart"></div>' +
        '<p class="sh-sun-cap">Hover to read values; click or tap the chart to move the solar time. Assumes a cloudless sky and the same air temperature all day.</p></div>' +
        '<div class="sh-sun-next">' +
        '<a href="#/sun/math"><b>Show the math →</b><span>The 8 steps from sun position to kWh, with your numbers filled in.</span></a>' +
        '<a href="#/sun/tilt"><b>Best tilt →</b><span>kWh vs. tilt for this date and for the whole year.</span></a>' +
        '<a href="#/sun/year"><b>Year →</b><span>Monthly clear-sky kWh, annual total and specific yield.</span></a>' +
        '<a href="#/refresher/kwh"><b>✎ Try a practice problem →</b><span>kWh and production estimates in the Refresher.</span></a>' +
        '</div>';
    },
    update: function (main) {
      var o = model(), r = calc(o, S.t), dl = dayLen(S.lat, o.n), s = r.s;
      var you = dayEnergy(o, S.lat, o.n, S.tilt, S.Ta, true), ct = cmpTemp(), cmp = dayEnergy(o, S.lat, o.n, S.tilt, ct, true);
      var e10 = ct === 10 ? cmp : dayEnergy(o, S.lat, o.n, S.tilt, 10);
      out(main, 'diag', sunDiagram(o, r));
      var cap = diagramCaption(o, r, dl), capEl = main.querySelector('[data-o="diagcap"]');
      capEl.innerHTML = cap.html; capEl.className = 'sh-sun-cap' + (cap.warn ? ' warn' : '');
      out(main, 'diagsub', 'side view · ' + hm(S.t) + ' solar time');
      out(main, 'tnow', hm(S.t) + ' solar');
      var up = r.ok, hot = r.Tc >= 45;
      out(main, 'tiles', [
        tile('Sun elevation α', up ? f1(s.a) : f1(s.a), '°', 'azimuth ' + f0(s.A) + '° ' + compass(s.A), up ? '' : 'sh-sun-dim'),
        tile('Angle of incidence θ', f1(r.th), '°', 'cos θ = ' + f3(r.ct), r.ct < 0 || !up ? 'sh-sun-dim' : ''),
        tile('Light on panels (POA)', f0(r.POA), ' W/m²', up ? 'DNI ' + f0(r.DNI) + ' W/m²' : 'sun down', up ? '' : 'sh-sun-dim'),
        tile('Cell temperature', f1(r.Tc), ' °C', 'ambient ' + f0(S.Ta) + ' °C', hot ? 'sh-sun-hot' : ''),
        tile('AC power now', f2(r.Pac), ' kW', 'of ' + f1(S.P) + ' kW DC', up ? '' : 'sh-sun-dim'),
        tile('Energy today', f1(you.e), ' kWh', 'clear sky · ' + f1(you.e / S.P) + ' kWh/kW', 'sh-sun-hero')
      ].join(''));
      /* heat note */
      var heat = main.querySelector('[data-o="heat"]');
      if (up) {
        var lossPct = (1 - r.f) * 100;
        var cool = lossPct < 0;
        heat.className = 'sh-sun-heat' + (cool ? ' cool' : '');
        heat.innerHTML = (cool ? '❄ <b class="k">Cool cells are adding ' + f1(-lossPct) + '% right now.</b> ' : '🌡 <b class="k">Heat is costing you ' + f1(lossPct) + '% right now.</b> ') +
          'The cells run at ' + f1(r.Tc) + ' °C, ' + f1(Math.abs(r.Tc - 25)) + ' °C ' + (r.Tc >= 25 ? 'above' : 'below') + ' the 25 °C test condition (γ = ' + f2(S.g) + ' %/°C). ' +
          'Today at ' + f0(S.Ta) + ' °C: <b>' + f1(you.e) + ' kWh</b>. On a 10 °C day: <b>' + f1(e10.e) + ' kWh</b>. If the cells stayed at 25 °C: <b>' + f1(you.e25) + ' kWh</b>.';
      } else {
        heat.className = 'sh-sun-heat cool';
        heat.innerHTML = 'The sun is down at this time, so there is no heat loss to show. Move the solar time between sunrise and sunset. Today at ' + f0(S.Ta) + ' °C the array makes <b>' + f1(you.e) + ' kWh</b>; at 10 °C it would make <b>' + f1(e10.e) + ' kWh</b>.';
      }
      out(main, 'daysum', 'You: <b style="color:var(--ink)">' + f1(you.e) + ' kWh</b> · ' + ct + ' °C day: <b style="color:var(--ink)">' + f1(cmp.e) + ' kWh</b>');
      var c1 = 'var(--series-1)', c2 = 'var(--series-2)', lab1 = (ct === 10 ? 'Cool' : 'Hot') + ' day · ' + ct + ' °C', lab2 = 'Your day · ' + f0(S.Ta) + ' °C';
      out(main, 'legend', legend([{ color: c1, label: lab1 }, { color: c2, label: lab2 }]));
      var tr = timeRange(dl), ymax = Math.max(you.peak, cmp.peak, 0.01) * 1.08, xt = [];
      for (var h = 0; h <= 24; h += (tr[1] - tr[0] > 14 ? 2 : 1)) xt.push(h);
      var rc = calc(o, S.t, S.tilt, ct);
      lineChart(main.querySelector('[data-o="daychart"]'), {
        h: 260, x0: tr[0], x1: tr[1], xticks: xt, xfmt: function (v) { return hm(v); }, ymax: ymax, yfmt: function (v) { return v.toFixed(niceStep(ymax) < 1 ? 1 : 0); },
        ylabel: 'AC power (kW)', aria: 'AC power through the day for your temperature and a ' + ct + ' degree day',
        series: [{ pts: cmp.pts, color: c1, fill: true }, { pts: you.pts, color: c2, fill: true }],
        markers: [{ x: S.t, dots: [{ y: rc.Pac, c: c1 }, { y: r.Pac, c: c2 }], label: hm(S.t) + ' (now)' }],
        snap: snap5,
        tip: function (x, v) { return '<b>' + hm(x) + ' solar time</b> (' + hm(solarToClock(x, o)) + ' clock)<br>' + tipDot(c1) + lab1 + ': <b>' + f2(v[0]) + ' kW</b><br>' + tipDot(c2) + lab2 + ': <b>' + f2(v[1]) + ' kW</b>'; },
        onClick: function (x) { S.t = clamp(x, 0, 24); save(); CUR.refreshAll(); }
      });
    }
  };

  /* ---------- show the math ---------- */
  VIEWS.math = {
    build: function (main) {
      main.innerHTML = headHTML('math', 'Estimator › Show the math', 'From sun position to kilowatt-hours, in 8 steps',
        'Each step shows the formula, then the same formula with your numbers filled in. Everything recalculates live as you change the inputs in the estimator panel.') +
        '<div class="sh-sun-sum" data-o="summary"></div>' +
        '<div class="card"><div data-o="steps"></div>' +
        '<div class="sh-sun-srcline"><b>Sources:</b> ' + srcLink('decl') + ' · ' + srcLink('elev') + ' · ' + srcLink('azim') + ' · ' + srcLink('am') + ' · ' + srcLink('tilted') + ' · ' +
        srcLink('amSandia') + ' · ' + srcLink('poa') + ' · ' + srcLink('noct') + ' · ' + srcLink('pvw') + '. Declination: Cooper (1969); air mass: Kasten &amp; Young (1989).</div></div>' +
        '<div class="callout note"><div class="ic">i</div><div><span class="t">What this simple model leaves out</span>' +
        'Clouds and haze (this is a clear-sky upper bound), shading, reflection losses at steep incidence angles, inverter efficiency and clipping (PVWatts models the inverter separately, with a 96% nominal efficiency by default), wind cooling, and changes in air temperature through the day. ' +
        'The NOCT formula is the simple textbook form; the NOCT model in Sandia PVPMC and NREL SAM adds wind, mounting and efficiency corrections. For a customer proposal, use ' + srcLink('pvwatts') + ' or SAM with typical-year (TMY) weather data.</div></div>';
    },
    update: function (main) {
      var o = model(), r = calc(o, S.t), s = r.s, dl = dayLen(S.lat, o.n), day = dayEnergy(o, S.lat, o.n, S.tilt, S.Ta), up = r.ok;
      var site = S.site !== 'custom' && SITE[S.site] ? SITE[S.site][1] : 'Custom site';
      out(main, 'summary', [site + ' · ' + latLab(S.lat), MNAMES[S.month - 1] + ' ' + S.day + ' (day ' + o.n + ')', hm(S.t) + ' solar time', 'tilt ' + f0(S.tilt) + '° · azimuth ' + f0(S.az) + '° ' + compass(S.az),
        f0(S.Ta) + ' °C · NOCT ' + f1(S.noct) + ' °C · γ ' + f2(S.g) + ' %/°C', f1(S.P) + ' kW DC · ' + f1(S.L) + '% losses'].map(function (t, i) { return '<span class="tag' + (i % 2 ? ' s' : '') + '">' + esc(t) + '</span>'; }).join(''));
      var na = '<b>sun below horizon → 0</b>';
      var sunriseTxt = dl.polar === 'day' ? 'cos ω<sub>s</sub> = ' + f3(dl.x) + ' ≤ −1 → <b>sun never sets (24 h)</b>' : dl.polar === 'night' ? 'cos ω<sub>s</sub> = ' + f3(dl.x) + ' ≥ 1 → <b>sun never rises</b>' :
        'cos ω<sub>s</sub> = −tan ' + pm(S.lat, 2) + ' · tan ' + pm(s.d, 2) + ' = ' + f3(dl.x) + '<br>ω<sub>s</sub> = ' + f1(dl.ws) + '° → sunrise <b>' + hm(dl.rise) + '</b>, sunset <b>' + hm(dl.set) + '</b> solar';
      var azNote = S.lat < 0 ? ' In the southern hemisphere the midday sun is in the <b>north</b> (azimuth near 0°), so arrays face north.' : ' In the northern hemisphere (outside the tropics) the midday sun is due south, azimuth 180°.';
      var steps = [
        ['Solar declination δ', 'The angle between the sun\'s rays and the plane of the equator. It swings from −23.45° in late December to +23.45° in late June because Earth\'s axis is tilted. n is the day of the year (Jan 1 = 1).',
          'δ = 23.45° × sin[360/365 × (284 + n)]', '= 23.45 × sin[360/365 × (284 + ' + o.n + ')]<br>= <b>' + f2(s.d) + '°</b>', ['decl']],
        ['Hour angle ω and day length', 'How far the sun has turned from solar noon: 15° per hour, negative in the morning and positive in the afternoon. Setting the elevation to zero gives the sunrise and sunset hour angle ω<sub>s</sub>. Solar time is not clock time: use the "Clock time ↔ solar time" converter in the input panel.',
          'ω = 15° × (t<sub>solar</sub> − 12)<br>cos ω<sub>s</sub> = −tan φ · tan δ', '= 15 × (' + f2(S.t) + ' − 12) = <b>' + f1(s.w) + '°</b><br>' + sunriseTxt, ['time', 'elev']],
        ['Sun elevation α and azimuth A', 'Elevation is how high the sun is above the horizon; the zenith angle is z = 90° − α. Azimuth is the compass direction of the sun, measured clockwise from north. The arccos only gives 0–180°, so after solar noon (ω &gt; 0) use 360° − A.' + azNote,
          'sin α = sin φ·sin δ + cos φ·cos δ·cos ω<br>cos A = (sin δ·cos φ − cos δ·sin φ·cos ω) / cos α',
          '= sin ' + pm(S.lat, 2) + '·sin ' + pm(s.d, 2) + ' + cos ' + pm(S.lat, 2) + '·cos ' + pm(s.d, 2) + '·cos ' + pm(s.w, 1) + '<br>= ' + f3(sind(s.a)) + ' → α = <b>' + f1(s.a) + '°</b>, z = ' + f1(s.z) + '°<br>A = <b>' + f1(s.A) + '° (' + compass(s.A) + ')</b>', ['elev', 'azim']],
        ['Air mass and clear-sky sunlight', 'Air mass (AM) is how many "atmospheres" of air the light passes through: 1 with the sun overhead, about 2 at 30° elevation. More air, less light. DNI is the direct beam on a surface facing the sun; DHI is diffuse light from the rest of the sky, roughly 10% of the direct beam on a clear day; GHI is the total on flat ground.',
          'AM = 1 / [cos z + 0.50572·(96.07995 − z)<sup>−1.6364</sup>]<br>DNI = 1353 × 0.7<sup>AM^0.678</sup> · DHI ≈ 0.1·DNI<br>GHI = DNI·sin α + DHI',
          up ? 'AM = <b>' + f2(r.AM) + '</b><br>DNI = 1353 × 0.7^(' + f2(r.AM) + '^0.678) = <b>' + f0(r.DNI) + ' W/m²</b><br>DHI = ' + f0(r.DHI) + ' W/m² · GHI = ' + f0(r.DNI) + '·' + f3(sind(s.a)) + ' + ' + f0(r.DHI) + ' = <b>' + f0(r.GHI) + ' W/m²</b>' : na, ['am', 'amSandia']],
        ['Angle of incidence θ', 'The angle between the sun\'s rays and a line sticking straight out of the panel (the panel normal). θ = 0° is straight on. The direct beam that lands on the panel is DNI × cos θ. If cos θ is negative the sun is behind the panel.',
          'cos θ = cos α·sin β·cos(A − γ) + sin α·cos β',
          '= cos ' + pm(s.a, 1) + '·sin ' + f0(S.tilt) + '·cos(' + f1(s.A) + ' − ' + f0(S.az) + ') + sin ' + pm(s.a, 1) + '·cos ' + f0(S.tilt) + '<br>= <b>' + f3(r.ct) + '</b> → θ = <b>' + f1(r.th) + '°</b>' + (r.ct < 0 ? '<br><b>cos θ &lt; 0: sun is behind the array</b>' : ''), ['tilted']],
        ['Plane-of-array irradiance (POA)', 'The total light landing on the tilted panels: the direct beam, plus the part of the sky dome the panel can see (isotropic sky model: (1 + cos β)/2), plus light reflected off the ground in front of it ((1 − cos β)/2 × albedo ρ).',
          'POA = DNI·max(cos θ, 0) + DHI·(1 + cos β)/2 + GHI·ρ·(1 − cos β)/2',
          up ? '= ' + f0(r.DNI) + '·' + f3(Math.max(r.ct, 0)) + ' + ' + f0(r.DHI) + '·' + f3((1 + cosd(S.tilt)) / 2) + ' + ' + f0(r.GHI) + '·' + f2(S.rho) + '·' + f3((1 - cosd(S.tilt)) / 2) +
            '<br>= ' + f0(r.Eb) + ' + ' + f0(r.Ed) + ' + ' + f1(r.Eg) + ' = <b>' + f0(r.POA) + ' W/m²</b>' : na, ['poa', 'tilted']],
        ['Cell temperature (the heat)', 'Modules run much hotter than the air. NOCT (nominal operating cell temperature) is measured at 800 W/m², 20 °C air and 1 m/s wind, and it\'s on every datasheet. This simple form scales the temperature rise with the light.',
          'T<sub>cell</sub> = T<sub>a</sub> + (NOCT − 20)/800 × POA',
          '= ' + pm(S.Ta, 0) + ' + (' + f1(S.noct) + ' − 20)/800 × ' + f0(r.POA) + '<br>= <b>' + f1(r.Tc) + ' °C</b>', ['noct']],
        ['Power and energy', 'Scale the module rating by the light (STC is 1000 W/m² at 25 °C cells), correct for heat with the temperature coefficient of Pmax, subtract system losses, then add up the power every 5 minutes from sunrise to sunset.',
          'P = P<sub>STC</sub>·(POA/1000)·[1 + γ(T<sub>cell</sub> − 25)]·(1 − L)<br>E<sub>day</sub> = Σ P·Δt, Δt = 5 min',
          '= ' + f1(S.P) + '·' + f3(r.POA / 1000) + '·[1 + (' + f2(S.g) + '/100)(' + f1(r.Tc) + ' − 25)]·(1 − ' + f1(S.L) + '/100)<br>= ' + f1(S.P) + '·' + f3(r.POA / 1000) + '·' + f3(r.f) + '·' + f2(1 - S.L / 100) + ' = <b>' + f2(r.Pac) + ' kW</b><br>Σ over the day = <b>' + f1(day.e) + ' kWh</b> (' + f2(day.ins) + ' kWh/m² of sunlight on the array)', ['pvw']]
      ];
      out(main, 'steps', steps.map(function (st, i) {
        return '<div class="sh-sun-mstep"><div class="k">' + (i + 1) + '</div><div><h6>' + st[0] + '</h6><p>' + st[1] + '</p><p class="src">Source: ' + st[4].map(srcLink).join(' · ') + '</p></div>' +
          '<div class="sh-sun-mfx">' + st[2] + '<span class="s">' + st[3] + '</span></div></div>';
      }).join(''));
    }
  };

  /* ---------- best tilt ---------- */
  VIEWS.tilt = {
    build: function (main) {
      main.innerHTML = headHTML('tilt', 'Estimator › Best tilt', 'What tilt makes the most energy?',
        'Steeper is better for a low winter sun, flatter for a high summer sun. These charts sweep the tilt from 0° (flat) to 90° (a wall) with everything else held at your inputs.') +
        '<div class="card"><h5>This date <span class="r" data-o="dsub"></span></h5><div class="sh-sun-tiles" data-o="dtiles" style="margin-bottom:12px"></div><div class="sh-sun-chart" data-o="dchart"></div>' +
        '<div style="margin-top:8px"><button type="button" class="sh-sun-mini" data-act="tilt-day">Set my tilt to the best for this date</button></div></div>' +
        '<div class="card"><h5>Whole year (12 representative days) <span class="r">clear-sky kWh/year vs. tilt</span></h5><div class="sh-sun-tiles" data-o="ytiles" style="margin-bottom:12px"></div><div class="sh-sun-chart" data-o="ychart"></div>' +
        '<div style="margin-top:8px"><button type="button" class="sh-sun-mini" data-act="tilt-year">Set my tilt to the best for the year</button></div>' +
        '<p class="sh-sun-cap">Uses one representative day per month (Klein\'s recommended average days) × days in the month, with the monthly temperatures from the <a href="#/sun/year">Year</a> view.</p></div>' +
        '<div class="callout tip"><div class="ic">✓</div><div><span class="t">The latitude rule of thumb</span><div data-o="rule"></div></div></div>';
    },
    update: function (main) {
      var o = model(), dsw = tiltSweep(function (b) { return dayEnergy(o, S.lat, o.n, b, S.Ta).e; }, 90);
      var ysw = tiltSweep(function (b) { return yearEnergy(o, S.temps, b).total; }, 90);
      var curD = dayEnergy(o, S.lat, o.n, S.tilt, S.Ta).e, curY = yearEnergy(o, S.temps, S.tilt).total;
      VIEWS.tilt._best = { day: dsw.best[0], year: ysw.best[0] };
      out(main, 'dsub', MNAMES[S.month - 1] + ' ' + S.day + ' · clear-sky kWh/day vs. tilt');
      function pct(a, b) { return b > 0 ? a / b * 100 : 0; }
      out(main, 'dtiles', tile('Best tilt for ' + MNAMES[S.month - 1] + ' ' + S.day, f0(dsw.best[0]), '°', f1(dsw.best[1]) + ' kWh/day', 'sh-sun-hero') +
        tile('Your tilt ' + f0(S.tilt) + '°', f1(curD), ' kWh', f1(pct(curD, dsw.best[1])) + '% of best') +
        tile('Flat (0°)', f1(dsw.pts[0][1]), ' kWh', f1(pct(dsw.pts[0][1], dsw.best[1])) + '% of best'));
      out(main, 'ytiles', tile('Best tilt for the year', f0(ysw.best[0]), '°', f0(ysw.best[1]) + ' kWh/yr', 'sh-sun-hero') +
        tile('Your tilt ' + f0(S.tilt) + '°', f0(curY), ' kWh', f1(pct(curY, ysw.best[1])) + '% of best') +
        tile('Latitude tilt ' + f0(Math.abs(S.lat)) + '°', f0(yearEnergy(o, S.temps, Math.min(90, Math.abs(S.lat))).total), ' kWh', f1(pct(yearEnergy(o, S.temps, Math.min(90, Math.abs(S.lat))).total, ysw.best[1])) + '% of best'));
      var c1 = 'var(--series-1)';
      function chart(host, sw, cur, unit, dec, aria) {
        var ymax = sw.best[1] * 1.1 || 1;
        lineChart(host, {
          h: 230, x0: 0, x1: 90, xticks: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90], xfmt: function (v) { return v + '°'; }, ymax: ymax, ylabel: unit, aria: aria,
          yfmt: function (v) { return v >= 1000 ? (v / 1000).toLocaleString('en-US') + 'k' : (niceStep(ymax) < 1 ? v.toFixed(1) : v); },
          series: [{ pts: sw.pts, color: c1, fill: true }],
          markers: [{ x: S.tilt, dots: [{ y: cur, c: c1 }], label: 'your tilt ' + f0(S.tilt) + '°' }, { x: sw.best[0], dots: [{ y: sw.best[1], c: 'var(--sun)' }], label: sw.best[0] !== S.tilt ? 'best ' + sw.best[0] + '°' : '' }],
          snap: function (x) { return Math.round(x); },
          tip: function (x, v) { return '<b>Tilt ' + x + '°</b><br>' + tipDot(c1) + (dec ? f1(v[0]) : f0(v[0])) + ' ' + unit.replace(' / ', '/') + '<br><span style="color:var(--ink2)">' + f1(pct(v[0], sw.best[1])) + '% of best</span>'; },
          onClick: function (x) { S.tilt = clamp(Math.round(x), 0, 60); save(); CUR.refreshAll(); }
        });
      }
      chart(main.querySelector('[data-o="dchart"]'), dsw, curD, 'kWh / day', true, 'Daily energy versus tilt');
      chart(main.querySelector('[data-o="ychart"]'), ysw, curY, 'kWh / year', false, 'Annual energy versus tilt');
      var lat = Math.abs(S.lat), season = (S.lat >= 0) === (S.month >= 4 && S.month <= 9) ? 'summer' : 'winter';
      out(main, 'rule', '<p style="margin:0 0 8px">For the most energy over a whole year, a fixed array facing the equator does best tilted at <b>roughly the site latitude</b>, here about <b>' + f0(lat) + '°</b>. ' +
        'This clear-sky model puts the annual best at <b>' + ysw.best[0] + '°</b>. Clear-sky sums often come out a little flatter than latitude because long, bright summer days carry a lot of weight; real weather (cloudy winters or cloudy summers) shifts it again, which is why PVWatts with TMY data is the real check.</p>' +
        '<p style="margin:0 0 8px">A common seasonal version: tilt flatter than latitude (about latitude − 15°) for summer and steeper (about latitude + 15°) for winter. On ' + MNAMES[S.month - 1] + ' ' + S.day + ' (' + season + ' here) the best tilt is <b>' + dsw.best[0] + '°</b>.</p>' +
        '<p style="margin:0">On most homes the roof pitch decides the tilt, and the curve is flat near the top: your ' + f0(S.tilt) + '° tilt gets ' + f1(pct(curY, ysw.best[1])) + '% of the best annual clear-sky energy. Shading and azimuth usually matter more. The tilt slider stops at 60°; the charts go to 90° (a wall).</p>');
    },
    act: function (a) {
      var b = VIEWS.tilt._best; if (!b) return;
      if (a === 'tilt-day') S.tilt = clamp(b.day, 0, 60); else if (a === 'tilt-year') S.tilt = clamp(b.year, 0, 60); else return;
      save(); CUR.refreshAll();
    }
  };

  /* ---------- year ---------- */
  VIEWS.year = {
    build: function (main) {
      main.innerHTML = headHTML('year', 'Estimator › Year', 'Month by month: the clear-sky ceiling',
        'One representative clear day per month, multiplied by the days in that month. Real production is lower because real skies have clouds.') +
        '<div class="card"><h5>Typical daytime air temperature by month <span class="r">°C · your input</span></h5>' +
        '<div class="sh-sun-note" style="font-size:12.5px">The model doesn\'t include climate data. Type your site\'s typical daytime temperatures for each month (for example from NOAA climate normals), or fill a smooth curve from a summer and a winter value.</div>' +
        '<div class="sh-sun-temps" data-o="temps"></div>' +
        '<div class="sh-sun-fill"><div class="field" style="margin:0"><label>Summer</label><div class="inp"><input data-y="sumT" type="number" step="1" aria-label="Summer daytime temperature"><span class="u">°C</span></div></div>' +
        '<div class="field" style="margin:0"><label>Winter</label><div class="inp"><input data-y="winT" type="number" step="1" aria-label="Winter daytime temperature"><span class="u">°C</span></div></div>' +
        '<button type="button" class="sh-sun-mini" data-act="fill" style="margin-bottom:6px">Fill months from these</button></div></div>' +
        '<div class="card"><h5>Monthly energy <span class="r" data-o="ysub"></span></h5><div class="sh-sun-tiles" data-o="ytiles" style="margin-bottom:12px"></div>' +
        '<div class="sh-sun-legend">' + legend([{ color: 'var(--series-1)', label: 'Clear-sky kWh per month (upper bound)' }]) + '</div>' +
        '<div class="sh-sun-chart" data-o="ychart"></div><div class="tablewrap" data-o="ytable"></div></div>' +
        '<div class="callout warning"><div class="ic">!</div><div><span class="t">Clear sky is an upper bound, not a proposal</span>' +
        'This page assumes every day is cloudless, so real annual production will be lower, often by a lot in cloudy climates. Real proposals use ' + srcLink('pvwatts') +
        ' or NREL SAM, which run hour by hour through a typical meteorological year (TMY) of measured weather for the site and model the inverter, shading and soiling. Use this page to understand the shape of the year, not to promise a number.</div></div>';
      VIEWS.year._temps(main);
      main.addEventListener('input', function (ev) {
        var el = ev.target, x = parseFloat(el.value);
        if (el.hasAttribute('data-m')) { if (!isFinite(x)) return; S.temps[+el.getAttribute('data-m')] = clamp(x, -40, 60); S.tempsEdited = true; save(); VIEWS.year.update(main); }
        else if (el.hasAttribute('data-y')) { if (!isFinite(x)) return; S[el.getAttribute('data-y')] = clamp(x, -40, 60); save(); }
      });
    },
    _temps: function (main) {
      out(main, 'temps', MNAMES.map(function (m, i) { return '<div><label>' + m + '</label><input data-m="' + i + '" type="number" step="1" value="' + S.temps[i] + '" aria-label="' + m + ' temperature"></div>'; }).join(''));
      var a = main.querySelector('[data-y="sumT"]'), b = main.querySelector('[data-y="winT"]');
      if (a && a !== document.activeElement) a.value = S.sumT; if (b && b !== document.activeElement) b.value = S.winT;
    },
    update: function (main) {
      var o = model(), y = yearEnergy(o, S.temps, S.tilt), vals = y.months.map(function (m) { return m.month; });
      /* temps may have been regenerated (hemisphere flip): refresh inputs that aren't being edited */
      var ins = main.querySelectorAll('[data-m]');
      for (var i = 0; i < ins.length; i++) if (ins[i] !== document.activeElement && +ins[i].value !== S.temps[i]) ins[i].value = S.temps[i];
      var best = y.months.reduce(function (a, b) { return b.month > a.month ? b : a; }), worst = y.months.reduce(function (a, b) { return b.month < a.month ? b : a; });
      out(main, 'ysub', 'tilt ' + f0(S.tilt) + '° · azimuth ' + f0(S.az) + '° ' + compass(S.az) + ' · ' + f1(S.P) + ' kW');
      out(main, 'ytiles', tile('Annual total (clear sky)', f0(y.total), ' kWh', 'upper bound', 'sh-sun-hero') +
        tile('Specific yield', f0(y.total / S.P), ' kWh/kWp', 'annual kWh ÷ DC kW') +
        tile('Best / worst month', MNAMES[best.i] + ' / ' + MNAMES[worst.i], '', f0(best.month) + ' / ' + f0(worst.month) + ' kWh'));
      var c1 = 'var(--series-1)';
      barChart(main.querySelector('[data-o="ychart"]'), {
        h: 240, cats: MNAMES, vals: vals, color: c1, ylabel: 'kWh / month', aria: 'Monthly clear-sky energy',
        yfmt: function (v) { return v >= 10000 ? (v / 1000) + 'k' : v.toLocaleString('en-US'); },
        tip: function (i) { var m = y.months[i]; return '<b>' + MNAMES[i] + '</b> · day ' + m.n + ' · ' + m.Ta + ' °C<br>' + tipDot(c1) + '<b>' + f0(m.month) + ' kWh</b> (' + f1(m.day) + ' kWh/day × ' + MDAYS[i] + ')'; }
      });
      out(main, 'ytable', '<table class="sh-sun-tbl"><thead><tr><th>Month</th><th>Rep. day</th><th>Temp °C</th><th>kWh/m² on array</th><th>kWh/day</th><th>kWh/month</th></tr></thead><tbody>' +
        y.months.map(function (m) { var dd = fromDoy(m.n); return '<tr><td>' + MNAMES[m.i] + '</td><td>' + MNAMES[dd.m - 1] + ' ' + dd.d + '</td><td>' + m.Ta + '</td><td>' + f0(m.ins) + '</td><td>' + f1(m.day) + '</td><td>' + f0(m.month) + '</td></tr>'; }).join('') +
        '<tr><td><b>Year</b></td><td></td><td></td><td><b>' + f0(y.months.reduce(function (a, m) { return a + m.ins; }, 0)) + '</b></td><td></td><td><b>' + f0(y.total) + '</b></td></tr></tbody></table>');
    },
    act: function (a, main) {
      if (a !== 'fill') return;
      S.temps = seasonTemps(S.sumT, S.winT, S.lat); S.tempsEdited = true; save();
      VIEWS.year._temps(main); VIEWS.year.update(main);
    }
  };

  /* =====================================================================================
     9. PAGE
     ===================================================================================== */
  var CUR = { root: null, view: null, refreshAll: function () { } };
  var resizeTimer = 0, resizeBound = false;
  function bindResize() {
    if (resizeBound) return; resizeBound = true;
    var lastW = window.innerWidth;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.innerWidth === lastW) return; lastW = window.innerWidth;
        if (CUR.root && CUR.root.isConnected) CUR.refreshAll();
      }, 150);
    });
  }

  SH.pages.sun = {
    title: 'Sun & Energy',
    render: function (el, params) {
      injectCSS(); bindResize();
      var view = (params && params[0]) || '';
      if (!VIEWS[view]) view = '';
      var root = el.querySelector('.sh-sun');
      if (!root) {
        el.innerHTML = '<div class="split sh-sun">' + sideHTML() + '<div class="content"><div class="sh-sun-main"></div></div></div>';
        root = el.querySelector('.sh-sun');
        var side = root.querySelector('.side');
        var refresh = function () { var v = VIEWS[CUR.view]; if (v) v.update(root.querySelector('.sh-sun-main')); };
        side.addEventListener('input', function (ev) { onSideInput(ev, side, refresh); });
        side.addEventListener('change', function (ev) { onSideInput(ev, side, refresh); syncSide(side); });
        side.addEventListener('focusout', function () { setTimeout(function () { syncSide(side); }, 0); });
        root.addEventListener('click', function (ev) {
          var b = ev.target.closest('[data-act]'); if (!b) return;
          var a = b.getAttribute('data-act');
          if (a === 'jump') { var mm = root.querySelector('.content'); if (mm) mm.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
          else if (a === 'equator') { S.az = S.lat < 0 ? 0 : 180; save(); CUR.refreshAll(); }
          else if (a === 'reset') {
            var keep = S.tempsEdited ? { temps: S.temps, tempsEdited: true, sumT: S.sumT, winT: S.winT } : {};
            Object.keys(DEF).forEach(function (k) { S[k] = DEF[k]; });
            S.temps = seasonTemps(S.sumT, S.winT, S.lat);
            for (var k in keep) S[k] = keep[k];
            save(); CUR.refreshAll();
          }
          else { var v = VIEWS[CUR.view]; if (v && v.act) v.act(a, root.querySelector('.sh-sun-main')); }
        });
      }
      var main = root.querySelector('.sh-sun-main'), sideEl = root.querySelector('.side');
      CUR.root = root; CUR.view = view;
      if (main.getAttribute('data-view') !== view || !main.firstChild) {
        var fresh = main.cloneNode(false); main.parentNode.replaceChild(fresh, main); main = fresh; /* drop old listeners */
        main.setAttribute('data-view', view);
        VIEWS[view].build(main);
      }
      CUR.refreshAll = function () { syncSide(sideEl); VIEWS[CUR.view].update(main); };
      CUR.refreshAll();
    }
  };

  /* =====================================================================================
     10. WIDGET: sun-angle (compact, for chapters)
     ===================================================================================== */
  SH.widgets['sun-angle'] = function (el, opts) {
    injectCSS();
    opts = opts || {};
    var lat0 = clamp(num(opts.lat, 33.45), -80, 80);
    var w = { lat: lat0, month: clamp(Math.round(num(opts.month, 6)), 1, 12), day: 21, t: clamp(num(opts.time, 12), 0, 24), tilt: clamp(num(opts.tilt, 20), 0, 90), az: clamp(num(opts.az, lat0 < 0 ? 0 : 180), 0, 359) };
    w.day = clamp(Math.round(num(opts.day, 21)), 1, MDAYS[w.month - 1]);
    el.classList.add('sh-sun-w');
    el.innerHTML = '<header>☀ Sun angle calculator<small>clear-sky geometry</small></header><div class="wbody"><div class="win">' +
      '<div class="sh-sun-f2">' + field('Latitude φ (S is −)', '<input data-w="lat" type="number" step="0.01" min="-80" max="80" value="' + w.lat + '" aria-label="Latitude">', 'latu') +
      field('Date', '<select data-w="month" aria-label="Month">' + MNAMES.map(function (m, i) { return opt(i + 1, m, w.month === i + 1); }).join('') + '</select>' +
        '<input data-w="day" type="number" min="1" max="31" value="' + w.day + '" aria-label="Day of month" style="width:44px;margin-left:6px">') + '</div>' +
      '<div class="sh-sun-srow"><span>Solar time</span><b data-o="tlab"></b></div><input type="range" data-w="tmin" min="0" max="1440" step="5" value="' + Math.round(w.t * 60) + '" aria-label="Solar time">' +
      '<div class="sh-sun-srow sm"><span data-o="rise"></span><span data-o="set"></span></div>' +
      '<div class="sh-sun-srow"><span>Tilt β</span><b data-o="tiltlab"></b></div><input type="range" data-w="tilt" min="0" max="90" step="1" value="' + w.tilt + '" aria-label="Tilt">' +
      '<div class="sh-sun-srow"><span>Azimuth γ (faces)</span><b data-o="azlab"></b></div><input type="range" data-w="az" min="0" max="355" step="5" value="' + w.az + '" aria-label="Azimuth">' +
      '</div><div class="wout"><div class="big" data-o="bigel"></div><div style="font-size:12.5px;color:var(--ink2);margin-bottom:8px">sun elevation α</div>' +
      '<div class="sh-sun-wrow"><span>Sun azimuth A</span><b data-o="saz"></b></div>' +
      '<div class="sh-sun-wrow"><span>Angle of incidence θ</span><b data-o="th"></b></div>' +
      '<div class="sh-sun-wrow"><span>cos θ (share of direct beam used)</span><b data-o="ct"></b></div>' +
      '<div data-o="msg" class="sh-sun-cap"></div><div data-o="svg"></div>' +
      '<a class="wlink" data-o="link" href="#/sun">Open the full estimator →</a></div></div>';
    function upd() {
      var n = doy(w.month, w.day), o = { lat: w.lat, n: n, tilt: w.tilt, az: w.az, rho: 0.2, Ta: 25, noct: 45, g: -0.35, P: 1, L: 14 };
      var r = calc(o, w.t), dl = dayLen(w.lat, n), s = r.s;
      out(el, 'latu', w.lat < 0 ? '°S' : '°N');
      out(el, 'tlab', hm(w.t)); out(el, 'tiltlab', f0(w.tilt) + '°'); out(el, 'azlab', f0(w.az) + '° ' + compass(w.az));
      out(el, 'rise', dl.polar ? (dl.polar === 'day' ? '24 h daylight' : 'polar night') : 'sunrise ' + hm(dl.rise)); out(el, 'set', dl.polar ? '' : 'sunset ' + hm(dl.set));
      out(el, 'bigel', f1(s.a) + '<small>°</small>');
      out(el, 'saz', f1(s.A) + '° ' + compass(s.A)); out(el, 'th', f1(r.th) + '°'); out(el, 'ct', f3(r.ct));
      var cap = diagramCaption(o, r, dl), m = el.querySelector('[data-o="msg"]');
      m.innerHTML = cap.warn ? cap.html : ''; m.className = 'sh-sun-cap' + (cap.warn ? ' warn' : '');
      out(el, 'svg', sunDiagram(o, r, { compact: true }));
    }
    el.addEventListener('input', function (ev) {
      var k = ev.target.getAttribute('data-w'), x = parseFloat(ev.target.value); if (!k || !isFinite(x)) return;
      if (k === 'lat') { var old = w.lat; w.lat = clamp(x, -80, 80); if ((old < 0) !== (w.lat < 0)) { if (w.lat < 0 && w.az === 180) w.az = 0; else if (w.lat >= 0 && w.az === 0) w.az = 180; el.querySelector('[data-w="az"]').value = w.az; } }
      else if (k === 'month') { w.month = x; w.day = Math.min(w.day, MDAYS[x - 1]); }
      else if (k === 'day') w.day = clamp(Math.round(x), 1, MDAYS[w.month - 1]);
      else if (k === 'tmin') w.t = x / 60;
      else w[k] = x;
      upd();
    });
    upd();
  };
})();
