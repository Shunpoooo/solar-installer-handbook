---
id: formulas
title: Formula sheet
lede: Every formula a PV installer reaches for on the roof, in the plan set and on the NABCEP exam, with units, a worked one-liner and where to learn it.
---

Every example below uses real numbers you can check with a calculator. NEC section numbers refer to the **2023** edition unless noted. Your AHJ may enforce 2017, 2020, 2023 or 2026, so check which edition is adopted before you rely on a section number. Formulas tell you *how to calculate*. The code and the manufacturer's instructions tell you *what limit applies*.

:::note How to read the tables
**Symbol key:** V = volts, I = amps, R = ohms, P = watts, G = irradiance (W/m²), T = temperature (°C), n = number of modules in series. Temperature coefficients are given on datasheets in %/°C. Convert them to a decimal before multiplying (−0.27 %/°C = −0.0027 /°C).
:::

## Electrical basics

| Formula | Units | One-line example | Learn more |
|---|---|---|---|
| **Ohm's law:** V = I × R, I = V ÷ R, R = V ÷ I | V, A, Ω | 8 A through 0.25 Ω → V = 8 × 0.25 = **2 V** | [Ch 5](#/ch/ch05) · [Refresher](#/refresher) |
| **Power:** P = V × I = I² × R = V² ÷ R | W | 40 V × 10 A = **400 W** | [Ch 5](#/ch/ch05) |
| **Energy:** E = P × t | Wh, kWh | 400 W × 5 h = 2,000 Wh = **2 kWh** | [Ch 5](#/ch/ch05) |
| **Series string:** V_string = n × V_module; I_string = I_module | V, A | 10 modules × 49.5 V Voc = **495 V**, current unchanged | [Ch 6](#/ch/ch06) |
| **Parallel strings:** I_total = sum of string currents; V unchanged | A | 2 strings × 11.5 A Isc = **23 A** at the same voltage | [Ch 6](#/ch/ch06) |
| **Array power (STC):** P_array = modules × module Pmax | W | 20 × 400 W = **8,000 W = 8 kWdc** | [Ch 6](#/ch/ch06) |
| **Efficiency:** η = P_out ÷ P_in | % | 7,300 W AC ÷ 7,600 W DC = **96 %** | [Ch 10](#/ch/ch10) |

## String sizing (temperature-corrected voltage)

Module voltage rises as the cells get colder and falls as they heat up. Use cold Voc to stay under the equipment's maximum voltage (NEC 690.7). Use hot Vmp to stay inside the inverter's MPPT window.

| Formula | Units | One-line example | Learn more |
|---|---|---|---|
| **Cold Voc (690.7(A), manufacturer coefficient method):** Voc_max = Voc_STC × [1 + (T_min − 25) × β_Voc] | V | 49.5 V, β = −0.27 %/°C, T_min = −15 °C → 49.5 × [1 + (−40)(−0.0027)] = 49.5 × 1.108 = **54.8 V** | [Ch 7](#/ch/ch07) · [Refresher](#/refresher) |
| **Max string voltage:** V_string,max = n × Voc_max | V | 10 × 54.8 V = **548 V** (OK under a 600 V inverter) | [Ch 7](#/ch/ch07) |
| **Max modules per string:** n_max = round **down**(V_max,equipment ÷ Voc_max) | modules | 600 V ÷ 54.8 V = 10.9 → **10** | [Ch 7](#/ch/ch07) |
| **Table 690.7(A) method (crystalline silicon, when no coefficient is given):** Voc_max = Voc_STC × factor | V | Factor for −11 to −15 °C is 1.16 → 49.5 × 1.16 = **57.4 V** (more conservative) | [Ch 7](#/ch/ch07) |
| **Hot cell temperature (estimate):** T_cell ≈ T_high,ambient + temperature rise for the mounting type | °C | 38 °C + 30 °C rise (a common flush-roof assumption; check your design method) = **68 °C** | [Ch 7](#/ch/ch07) |
| **Hot Vmp:** Vmp_hot = Vmp_STC × [1 + (T_cell − 25) × β_Vmp] | V | 41.6 V, β = −0.34 %/°C, 68 °C → 41.6 × [1 + 43 × (−0.0034)] = 41.6 × 0.854 = **35.5 V** | [Ch 7](#/ch/ch07) |
| **Min modules per string:** n_min = round **up**(V_MPPT,min ÷ Vmp_hot) | modules | 200 V ÷ 35.5 V = 5.6 → **6** | [Ch 7](#/ch/ch07) |

{{widget:string-sizing voc=49.5 coeff=-0.27 tmin=-15 vmax=600}}

:::warning Datasheet coefficients
Some datasheets list the Vmp coefficient. Others give only the Pmax coefficient (γ), and designers often use γ as a stand-in for β_Vmp. Use whatever your design standard or software specifies. NEC 690.7 also lets a licensed professional engineer use an industry-standard method for systems of 100 kW or more.
:::

## Conductor current and ampacity (NEC 690.8, 310.15, 310.16)

| Formula | Units | One-line example | Learn more |
|---|---|---|---|
| **PV source circuit maximum current (690.8(A)):** I_max = Isc × 1.25 (Isc of the parallel modules in the circuit) | A | Isc 11.5 A × 1.25 = **14.4 A** | [Ch 8](#/ch/ch08) · [Refresher: ampacity](#/refresher/ampacity) |
| **PV output circuit (combined strings):** I_max = (sum of parallel Isc) × 1.25 | A | 2 × 11.5 A × 1.25 = **28.75 A** | [Ch 8](#/ch/ch08) |
| **Inverter output circuit maximum current:** I_max = inverter continuous output current rating (nameplate) | A | 7.6 kW inverter at 240 V lists **32 A** max continuous output | [Ch 8](#/ch/ch08) |
| **Minimum ampacity and OCPD rating (690.8(B), 690.9(B)):** ≥ I_max × 1.25 → for PV source circuits, Isc × 1.25 × 1.25 = Isc × 1.56 | A | 11.5 A × 1.56 = **17.97 A** → a 20 A fuse and conductor rated at least 18 A after corrections | [Ch 8](#/ch/ch08) |
| **Ampacity after correction and adjustment:** I_allowed = Table 310.16 ampacity × temperature correction (Table 310.15(B)(1)(1)) × more-than-3-conductor adjustment (Table 310.15(C)(1)) | A | 10 AWG Cu THWN-2 (90 °C column, 40 A) × 0.87 (41–45 °C) × 0.80 (4–6 conductors) = **27.8 A** | [Ch 8](#/ch/ch08) |
| **Rooftop raceway temperature adder (310.15(B)(2)):** add 33 °C to ambient for raceways or cables less than 7/8 in. (22 mm) above the roof | °C | 38 °C design ambient + 33 °C = **71 °C** → use the correction factor for 71 °C | [Ch 8](#/ch/ch08) |
| **Terminal check (110.14(C)):** the current must also fit the terminal temperature column (usually 75 °C) of the *unadjusted* table | A | 10 AWG Cu at 75 °C = **35 A** ≥ 17.97 A ✓ | [Ch 8](#/ch/ch08) |
| **Small-conductor OCPD limit (240.4(D)):** 14 AWG Cu ≤ 15 A, 12 AWG Cu ≤ 20 A, 10 AWG Cu ≤ 30 A (unless a specific article allows otherwise) | A | A 32 A × 1.25 = 40 A inverter circuit **cannot** use 10 AWG on a 40 A breaker | [Ch 8](#/ch/ch08) |
| **Conduit fill (Chapter 9, Table 1):** total conductor area ≤ 40 % of conduit area for 3 or more conductors (53 % for one, 31 % for two); areas from Tables 4 and 5 | in² | 6 × 10 AWG THWN-2 (0.0211 in² each) = 0.1266 in² ≤ 40 % of 3/4 in. EMT (0.213 in²) ✓ | [Ch 8](#/ch/ch08) |

{{widget:ampacity isc=11.5 strings=1}}

### Common ampacity values (Table 310.16, copper, 30 °C ambient, ≤ 3 current-carrying conductors)

| Size (AWG) | 60 °C | 75 °C | 90 °C |
|---|---|---|---|
| 14 | 15 | 20 | 25 |
| 12 | 20 | 25 | 30 |
| 10 | 30 | 35 | 40 |
| 8 | 40 | 50 | 55 |
| 6 | 55 | 65 | 75 |
| 4 | 70 | 85 | 95 |
| 3 | 85 | 100 | 115 |
| 2 | 95 | 115 | 130 |
| 1 | 110 | 130 | 145 |
| 1/0 | 125 | 150 | 170 |

The 240.4(D) small-conductor limits above still apply to 14–10 AWG. Always confirm against your code book.

### Temperature correction factors (Table 310.15(B)(1)(1), 30 °C base)

| Ambient °C | 75 °C conductor | 90 °C conductor |
|---|---|---|
| 31–35 | 0.94 | 0.96 |
| 36–40 | 0.88 | 0.91 |
| 41–45 | 0.82 | 0.87 |
| 46–50 | 0.75 | 0.82 |
| 51–55 | 0.67 | 0.76 |
| 56–60 | 0.58 | 0.71 |
| 61–65 | 0.47 | 0.65 |
| 66–70 | 0.33 | 0.58 |
| 71–75 | — | 0.50 |

**Adjustment for more than three current-carrying conductors (Table 310.15(C)(1)):** 4–6 → 80 %, 7–9 → 70 %, 10–20 → 50 %, 21–30 → 45 %, 31–40 → 40 %, 41 and above → 35 %.

## Voltage drop (Chapter 9, Table 8)

| Formula | Units | One-line example | Learn more |
|---|---|---|---|
| **DC or single-phase AC:** VD = 2 × L × I × R ÷ 1,000 (L = one-way length in ft, R = Ω per 1,000 ft) | V | 10 AWG Cu (1.24 Ω/kft), 80 ft, 10 A → 2 × 80 × 10 × 1.24 ÷ 1,000 = **1.98 V** | [Ch 8](#/ch/ch08) |
| **Percent drop:** %VD = VD ÷ V_circuit × 100 | % | 1.98 V ÷ 400 V × 100 = **0.50 %** | [Ch 8](#/ch/ch08) |
| **Three-phase AC:** VD = 1.732 × L × I × R ÷ 1,000 | V | 6 AWG Cu (0.491), 150 ft, 40 A → 1.732 × 150 × 40 × 0.491 ÷ 1,000 = **5.1 V** (2.5 % of 208 V) | [Ch 8](#/ch/ch08) |
| **Size for a target drop:** R_max = (%VD_target × V) ÷ (100 × 2 × L × I) × 1,000 | Ω/kft | 2 % of 240 V, 100 ft, 32 A → 4.8 V ÷ 6.4 = **0.75 Ω/kft** → 8 AWG Cu (0.778) is just over; choose **6 AWG** (0.491) | [Ch 8](#/ch/ch08) |
| **Circular-mil method (alternative):** VD = 2 × K × I × L ÷ CM (K ≈ 12.9 Ω·cmil/ft copper, ≈ 21.2 aluminum) | V | 2 × 12.9 × 10 × 80 ÷ 10,380 cmil (10 AWG) = **1.99 V** | [Ch 8](#/ch/ch08) |

{{widget:voltage-drop amps=10 length=80 volts=400 awg=10}}

**DC resistance, uncoated stranded conductors at 75 °C (Chapter 9, Table 8), Ω per 1,000 ft**

| Size | Copper | Aluminum |
|---|---|---|
| 14 AWG | 3.14 | — |
| 12 AWG | 1.98 | 3.25 |
| 10 AWG | 1.24 | 2.04 |
| 8 AWG | 0.778 | 1.28 |
| 6 AWG | 0.491 | 0.808 |
| 4 AWG | 0.308 | 0.508 |
| 3 AWG | 0.245 | 0.403 |
| 2 AWG | 0.194 | 0.319 |
| 1 AWG | 0.154 | 0.253 |
| 1/0 | 0.122 | 0.201 |
| 2/0 | 0.0967 | 0.159 |
| 4/0 | 0.0608 | 0.100 |

:::code Voltage drop is design guidance, not a hard limit
The NEC doesn't set a mandatory voltage-drop limit for PV circuits. Informational notes elsewhere in the code suggest about 3 % for a branch circuit and 5 % total. Many PV designers aim for 1–2 % on DC and AC runs to protect energy production. Follow the limit in your plan set or your company's standard.
:::

## Interconnection and OCPD (NEC 705, 240.6)

| Formula | Units | One-line example | Learn more |
|---|---|---|---|
| **Inverter output OCPD (705.30 with 705.28):** OCPD ≥ inverter max continuous output current × 1.25, rounded up to the next standard size | A | 32 A × 1.25 = 40 A → **40 A breaker** | [Ch 11](#/ch/ch11) |
| **Standard OCPD sizes (240.6(A)):** 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200 A … | A | 24.2 A required → next standard size **25 A** | [Ch 8](#/ch/ch08) |
| **120 % rule (NEC 705.12(B); (B)(3)(2) in 2020):** main OCPD + 1.25 × inverter output current ≤ 1.20 × busbar rating (PV breaker at the opposite end of the bus from the main) | A | 200 A bus, 200 A main: 200 + 1.25 × 32 = 240 ≤ 240 ✓ | [Ch 11](#/ch/ch11) · [Keystone step 8](#/keystone/8) |
| **Max inverter current allowed by the 120 % rule:** I_inv,max = (1.2 × bus − main) ÷ 1.25 | A | (240 − 200) ÷ 1.25 = **32 A** → about 7.68 kW at 240 V | [Ch 11](#/ch/ch11) |
| **Sum rule (705.12(B)(3)(3)):** sum of all breakers on the bus (loads + sources, excluding the main) ≤ busbar rating | A | 125 A bus panel with 120 A of breakers including PV ✓ | [Ch 11](#/ch/ch11) |
| **Inverter AC current from power:** I = P ÷ V (split-phase); I = P ÷ (1.732 × V_LL) (three-phase) | A | 7,600 W ÷ 240 V = **31.7 A**; 30 kW ÷ (1.732 × 480 V) = **36.1 A** | [Ch 10](#/ch/ch10) |

{{widget:busbar-120 bus=200 main=200 inverter=32}}

:::tip Use the nameplate current
Size with the inverter's listed maximum continuous output **current**. Don't calculate it from kW. Many inverters list a slightly higher current than P ÷ V because they're rated across a voltage range.
:::

## Energy production and system sizing

| Formula | Units | One-line example | Learn more |
|---|---|---|---|
| **Peak sun hours:** PSH = daily insolation (kWh/m²/day) ÷ 1 kW/m² | h/day | 5.5 kWh/m²/day → **5.5 PSH** | [Ch 13](#/ch/ch13) · [Sun & Energy](#/sun) |
| **Daily energy estimate:** E_day = kWdc × PSH × derate | kWh/day | 8 kW × 5 PSH × 0.80 = **32 kWh/day** | [Sun & Energy](#/sun) |
| **Annual energy estimate:** E_year = kWdc × PSH × 365 × derate | kWh/yr | 8 × 5 × 365 × 0.80 = **11,680 kWh/yr** | [Sun & Energy](#/sun) |
| **System size for a target:** kWdc = annual kWh ÷ (PSH × 365 × derate) | kWdc | 9,000 ÷ (4.6 × 365 × 0.80) = **6.7 kWdc** | [Ch 13](#/ch/ch13) |
| **Specific yield:** Y = annual kWh ÷ kWdc | kWh/kWp | 11,680 ÷ 8 = **1,460 kWh/kWp** | [Ch 17](#/ch/ch17) |
| **Performance ratio:** PR = measured kWh ÷ (kWdc × POA insolation in kWh/m²) | — | 1,000 kWh ÷ (8 × 150) = **0.83** | [Ch 17](#/ch/ch17) |
| **DC/AC (inverter loading) ratio:** DC/AC = array kWdc ÷ inverter kWac | — | 9.6 kWdc ÷ 7.6 kWac = **1.26** (1.1–1.3 is common; higher means more clipping) | [Ch 10](#/ch/ch10) |
| **Expected Isc at test irradiance:** Isc ≈ Isc_STC × G ÷ 1,000 | A | 11.5 A × 820 ÷ 1,000 = **9.4 A** | [Ch 16](#/ch/ch16) |
| **Power at operating conditions:** P ≈ P_STC × (G ÷ 1,000) × [1 + γ × (T_cell − 25)] | W | 400 W × 0.9 × [1 + (−0.0035)(55 − 25)] = 400 × 0.9 × 0.895 = **322 W** | [Ch 3](#/ch/ch03) |
| **Payback (simple):** years = net cost ÷ annual savings | years | $18,000 ÷ $1,500/yr = **12 years** | [Ch 13](#/ch/ch13) |

The derate (also called system losses) bundles soiling, wiring, mismatch, inverter efficiency, shading and availability. 0.75–0.85 is a common rough range. NREL's [PVWatts](https://pvwatts.nrel.gov/) uses 14 % default system losses, plus separate inverter efficiency, so use it for a real estimate.

## Batteries and storage

| Formula | Units | One-line example | Learn more |
|---|---|---|---|
| **Energy ↔ amp-hours:** Wh = V × Ah; Ah = Wh ÷ V | Wh, Ah | 48 V × 100 Ah = **4,800 Wh** | [Ch 15](#/ch/ch15) |
| **Usable energy:** E_usable = E_nameplate × DoD (or use the manufacturer's usable-energy rating) | kWh | 10 kWh × 0.90 = **9 kWh** | [Ch 15](#/ch/ch15) |
| **Required capacity:** E_battery = daily load × days of autonomy ÷ (DoD × round-trip or inverter efficiency) | kWh | 8 kWh × 1 day ÷ (0.9 × 0.95) = **9.4 kWh** | [Ch 15](#/ch/ch15) |
| **Runtime:** t = usable kWh ÷ average load kW | h | 9 kWh ÷ 1.5 kW = **6 h** | [Ch 15](#/ch/ch15) |
| **C-rate:** I = C-rate × Ah; C-rate = I ÷ Ah | A, C | 0.5C on a 100 Ah battery = **50 A** | [Ch 15](#/ch/ch15) |
| **Power limit check:** sum of critical-load running watts ≤ battery/inverter continuous kW (surge ≤ peak rating) | kW | 4.2 kW of loads ≤ 5 kW continuous ✓ | [Ch 15](#/ch/ch15) |

## Sun angles and cell temperature

Angles are in degrees. φ = latitude (positive north), δ = solar declination, ω = hour angle, α = solar elevation, β = module tilt, Ψ = module azimuth, A = sun azimuth (both measured clockwise from north, south = 180°).

| Formula | Units | One-line example | Learn more |
|---|---|---|---|
| **Declination (Cooper's equation):** δ = 23.45° × sin[360/365 × (284 + n)], n = day of year | ° | June 21 (n = 172): 23.45 × sin(360/365 × 456) ≈ **+23.45°** | [Sun math](#/sun/math) |
| **Hour angle:** ω = 15° × (solar time − 12) | ° | 2 pm solar time → **+30°** | [Sun math](#/sun/math) |
| **Solar elevation:** sin α = sin φ sin δ + cos φ cos δ cos ω | ° | Solar noon (ω = 0) gives α = 90° − φ + δ | [Sun math](#/sun/math) |
| **Noon elevation (northern hemisphere):** α_noon = 90° − φ + δ | ° | 40° N on June 21: 90 − 40 + 23.45 = **73.45°**; Dec 21: 90 − 40 − 23.45 = **26.55°** | [Sun math](#/sun/math) |
| **Zenith angle:** θ_z = 90° − α | ° | α = 73.45° → **16.55°** | [Sun math](#/sun/math) |
| **Sun azimuth:** cos A = (sin δ cos φ − cos δ sin φ cos ω) ÷ cos α (use A for morning; 360° − A after solar noon) | ° | Solar noon → **180°** (due south) | [Sun math](#/sun/math) |
| **Angle of incidence on a tilted module:** cos θ = sin α cos β + cos α sin β cos(Ψ − A) | ° | 40° N, June 21 noon, β = 30°, facing south: 0.9586 × 0.866 + 0.2849 × 0.5 = 0.9726 → θ = **13.4°** | [Sun math](#/sun/math) |
| **Direct beam on the module:** G_module = G_beam × cos θ | W/m² | 900 × 0.9726 = **875 W/m²** | [Sun math](#/sun/math) |
| **Air mass (simple):** AM = 1 ÷ cos θ_z | — | θ_z = 48.2° → **AM 1.5** (the STC spectrum) | [Ch 3](#/ch/ch03) |
| **Cell temperature (NOCT model):** T_cell = T_amb + (NOCT − 20) ÷ 800 × G | °C | NOCT 45 °C, 30 °C ambient, 1,000 W/m²: 30 + 25 ÷ 800 × 1,000 = **61.3 °C** | [Ch 7](#/ch/ch07) |
| **Same model with NMOT:** replace NOCT with the datasheet NMOT (IEC 61215 nominal module operating temperature) | °C | NMOT 43 °C → 30 + 23 ÷ 800 × 1,000 = **58.8 °C** | [Ch 4](#/ch/ch04) |
| **Row-to-row shadow length (ground mount):** L = h ÷ tan α × cos(A − Ψ) | ft | 3 ft high edge, α = 26.55°, sun due south: 3 ÷ 0.4996 = **6.0 ft** | [Ch 13](#/ch/ch13) |

{{widget:sun-angle lat=40 tilt=30}}

:::field Rule of thumb vs. calculation
A tilt near your latitude roughly maximizes annual energy for a fixed array. On most homes, though, the roof pitch decides the tilt, and an east or west roof often loses only a modest share of annual output compared with south. Model it in [PVWatts](https://pvwatts.nrel.gov/) or the [Sun & Energy estimator](#/sun) instead of guessing.
:::
