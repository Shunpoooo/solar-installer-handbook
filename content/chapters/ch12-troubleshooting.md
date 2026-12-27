---
id: ch12
number: 12
part: 2
title: Electrical Problem Solving & Troubleshooting
lede: Good troubleshooters aren't lucky. They follow a method, know what the numbers should be before they measure, and let the difference point to the cause.
minutes: 28
nec: 690.11 · 690.41(B) · 690.12
sources:
  - Fluke: Insulation resistance testing in solar installations | IEC 62446-1 test voltages (500 V / 1000 V / 1500 V) | https://www.fluke.com/en/learn/blog/renewable-energy/insulation-resistance-testing-in-solar
  - Hioki: Maintenance of solar PV systems according to IEC 62446-1 | Voc, Isc and insulation tests | https://www.hioki.com/in-en/learning/common-devices/PV-test-standard.html
  - NRECA/NREL: Guide to IEEE 1547-2018 | Default voltage trip settings (OV1 1.10 pu, OV2 1.20 pu) | https://www.cooperative.com/programs-services/bts/Documents/Reports/NRECA-Guide-to-IEEE-1547-2018-March-2019.pdf
  - PVEducation: Temperature effects and bypass diodes | Voc vs. temperature, Isc vs. irradiance | https://www.pveducation.org/pvcdrom/modules-and-arrays/bypass-diodes
  - NFPA 70 (NEC) 2023 | 690.11 arc-fault protection, 690.41(B) ground-fault detection | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - EC&M: NEC requirements for solar, Part 1 | GFDI on PV dc circuits | https://www.ecmweb.com/national-electrical-code/code-basics/article/55042240/nec-requirements-for-solar-part-1
  - OSHA: 29 CFR 1910.333 Selection and use of work practices | De-energizing and lockout/tagout | https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333
---

The customer calls: "My solar app says I made nothing yesterday." A beginner drives out, opens the inverter, and starts measuring whatever is closest. A professional asks questions first, checks the monitoring from the truck, knows what the string voltage *should* be before opening anything, and makes the job safe before touching it. This chapter gives you two methods. One is for **calculation problems** like the ones on exams and in design. The other is for **field troubleshooting**. Then come symptom tables and worked scenarios you'll see again and again.

:::danger Troubleshooting is energized work until proven otherwise
PV conductors are live whenever light hits the array, even with every breaker and disconnect open. Troubleshooting often requires live measurements. Use a meter and leads with a [[CAT rating]] of CAT III 1000 V DC (or higher) for PV work, wear the PPE your employer's electrical safety program requires, never open PV connectors under load, and work under qualified supervision until you're trained and authorized. See [Chapter 2](#/ch/ch02).
:::

## The 5-step method for calculation problems

Whether it's a NABCEP exam question or a real design check, the same five steps prevent most mistakes:

1. **Known:** write down every given value *with units*. Convert units now (°F → °C, ft → m, W → kW).
2. **Find:** state exactly what's being asked, with its unit.
3. **Rule:** name the formula or code rule that connects them (Ohm's law, 690.7 temperature correction, Table 250.122…).
4. **Solve:** substitute and calculate, one step per line. Keep extra digits until the end.
5. **Check:** does the answer make sense? Right unit? Right size? Compare with a rule of thumb, or work it backwards.

### Calculation 1: expected string Voc on a cold morning

**Known:** 12 modules in series; [[Voc]] (STC) = 40.2 V; temperature coefficient of Voc = −0.27 %/°C; cell temperature at dawn = 5 °C.
**Find:** expected string Voc (V).
**Rule:** Voc(T) = Voc(STC) × [1 + β × (T − 25 °C)].
**Solve:**
- ΔT = 5 − 25 = −20 °C
- Correction = 1 + (−0.0027)(−20) = 1.054
- Module Voc = 40.2 × 1.054 = 42.37 V
- String Voc = 12 × 42.37 = **508.4 V**

**Check:** colder means higher voltage, and 508 V > 12 × 40.2 = 482 V. ✔ It's below a 600 V inverter maximum. ✔

### Calculation 2: expected Isc at the time of the test

[[Isc|Short-circuit current]] is almost directly proportional to irradiance, and it rises slightly with temperature.

**Known:** Isc (STC) = 11.5 A at 1,000 W/m²; measured plane-of-array irradiance = 820 W/m²; cell temperature = 45 °C; temperature coefficient of Isc = +0.05 %/°C.
**Find:** expected Isc (A).
**Rule:** Isc ≈ Isc(STC) × (G ÷ 1,000) × [1 + α × (T − 25)].
**Solve:**
- Irradiance factor = 820 ÷ 1,000 = 0.82
- Temperature factor = 1 + 0.0005 × 20 = 1.01
- Isc = 11.5 × 0.82 × 1.01 = **9.52 A**

**Check:** 82% of 11.5 A is 9.43 A; the small temperature bump gives 9.52 A. ✔ A string measuring 9.4 A is within about 1.3% of expected, which is healthy.

### Calculation 3: is production reasonable?

**Known:** array = 9.6 kW DC (STC); irradiance = 820 W/m²; cell temperature = 45 °C; power coefficient = −0.35 %/°C; inverter efficiency ≈ 97%. Monitoring shows **4.2 kW AC**.
**Find:** expected AC power and whether 4.2 kW is plausible.
**Solve:**
- DC estimate = 9.6 × 0.82 × [1 − 0.0035 × 20] = 9.6 × 0.82 × 0.93 = **7.32 kW**
- AC estimate ≈ 7.32 × 0.97 = **7.1 kW** (real wiring and mismatch losses take it a bit lower)

**Check:** 4.2 kW is about 59% of expected. That gap is too big for normal losses, so something is wrong. If the array has two equal strings, losing one string would give roughly half, which is close to what we see. That's the next thing to check.

Practice more of these in the [Refresher tab](#/refresher).

## A systematic field troubleshooting method

![Vertical flowchart with seven numbered boxes connected by arrows: 1 Observe and gather info (customer interview, when did it start, weather, recent work); 2 Check monitoring and error codes (inverter display, app, production graph shape); 3 Make it safe and isolate (shutdown sequence, lockout/tagout, verify with meter, PPE); 4 Measure (Voc, Isc, polarity, AC voltage, insulation resistance); 5 Compare to expected (temperature-corrected Voc, irradiance-scaled Isc, datasheet limits); 6 Fix the root cause (repair, replace, re-terminate, adjust settings); 7 Verify and document (restart, confirm production, photos, notes, monitoring check next day). A side loop arrow from step 5 back to step 4 reads 'doesn't match? narrow it down: string, then module, then connector.'](images/ch12-troubleshooting-flowchart.svg "Figure 12.1 · Field troubleshooting flowchart. Gather information before you open anything, and always compare measurements to calculated expected values.")

### 1. Observe and gather information

Ask the customer and your records:
- **When** did it start? Suddenly (a failure) or gradually (soiling, degradation, new shade)?
- **What changed?** Storm, roof work, new Wi-Fi router, utility work on the street, a breaker trip?
- **Is it all day or only at certain times?** Morning-only problems often point to low voltage or moisture. Midday-only problems point to clipping, heat or grid voltage.

### 2. Check monitoring and error codes

Monitoring often solves the problem before you leave the shop. Look for:
- The **error code** and the manufacturer's troubleshooting guide for it.
- The **shape of the production curve**: flat-topped (clipping), sudden drop to zero (trip), sawtooth (repeated trips and reconnects), one microinverter or optimizer at zero.
- **Per-string or per-module data** if MLPE or multi-MPPT data is available.

### 3. Make it safe and isolate

Follow the manufacturer's shutdown sequence (typically AC off, then DC off, wait the specified discharge time), apply your company's **[[lockout/tagout]]** procedure, and **verify absence of voltage** with a tested meter where the work requires de-energized conditions. Remember: opening disconnects doesn't de-energize the array conductors.

### 4. Measure

Typical measurements: string **Voc** and **polarity** at the inverter or combiner (with the string isolated), string **Isc** with a clamp meter or PV tester, AC **grid voltage** at the inverter and service, and **[[insulation resistance]]** for ground faults.

### 5. Compare to expected

A reading means nothing without an expected value. Correct Voc for cell temperature, scale Isc to measured irradiance, and compare strings with each other: **identical strings in the same conditions should read within a few percent of each other.**

### 6. Fix the root cause

Replace the failed component, re-terminate a bad connection, correct a setting. And ask *why* it failed: a melted connector may be a symptom of mismatched connector brands or poor crimping elsewhere.

### 7. Verify and document

Restart, confirm production matches expectations, check monitoring the next day, and document everything: readings, photos, parts replaced, settings changed. Your notes help the next technician, support warranty claims, and protect you.

## Symptom → likely cause tables

### DC side: voltage and current

| Symptom | Likely causes | What to check |
|---|---|---|
| **Zero production** | AC breaker or disconnect off/tripped; DC disconnect off; inverter fault; grid outage; rapid shutdown initiated; after-hours | Inverter display; AC voltage at inverter; rapid shutdown switch position; breaker |
| **One string Voc low by ~one module's worth** | Shorted or failed module, all [[bypass diode|bypass diodes]] in one module shorted, string miscounted (one module short) | Count modules; compare to expected; IR camera or module-by-module checks |
| **Voc low by ~1/3 module** | One **shorted bypass diode** (most modules have 3 diodes, each covering 1/3 of the cells) | Thermal image (hot substring); module Voc vs. neighbors |
| **Voc about half of expected** | Miswiring (e.g., two half-strings paralleled instead of series); measuring at the wrong point; half the string disconnected and jumpered | Trace wiring; verify home-run labels; compare to as-built |
| **Negative Voc reading** | **Reversed polarity** (PV+ and PV− swapped) | Don't connect! Correct before energizing; reversed polarity can damage equipment |
| **Voc normal, Isc low** | Shading, soiling, snow, wrong irradiance assumption, degraded modules | Irradiance meter; visual; compare strings |
| **Voc 0 V** | Open circuit: disconnected or damaged connector, blown fuse, broken conductor, MLPE in shutdown | Fuses; connectors; MLPE status (optimizer/RSD devices read low until the inverter signals them) |

:::note MLPE changes the readings
With **DC optimizers** or **module-level rapid shutdown devices**, string Voc reads low (often about 1 V per module) until the inverter sends its "keep-alive" signal. That's normal, not a fault. Follow the MLPE manufacturer's testing procedure instead of classic Voc expectations.
:::

### Faults, trips and system behavior

| Symptom | Likely causes | What to check |
|---|---|---|
| **Ground fault / isolation fault (Riso low)** | Damaged conductor insulation (pinched under a rail, chewed by critters), water in a junction box or connector, failed module backsheet | Often worse in morning dew or rain; insulation resistance test per string |
| **Arc fault (690.11)** | Loose or poorly crimped connector, mismatched connector brands, damaged conductor, loose terminal | Inspect connectors; IR scan under load; requires manual reset |
| **Inverter won't start in the morning, or starts late** | String too short (below start-up voltage), very low light, moisture-related isolation fault at dawn | Compare string voltage to start-up/MPPT minimum; check isolation alarms |
| **Flat-topped production curve at midday** | **Clipping** (DC/AC ratio > 1), or power limited by export limit or temperature derating | DC/AC ratio; inverter temperature; export-limit settings |
| **Trips on "grid overvoltage," often sunny afternoons** | High utility voltage plus voltage rise in the inverter's AC conductors | Measure AC voltage at service and inverter; calculate voltage rise; contact utility |
| **Communications or monitoring loss** | New router or Wi-Fi password, gateway unplugged, cellular modem failure, CT wiring changed | Production may be fine; check gateway power and network |
| **Backfed PV breaker tripped** | Undersized breaker, loose/overheated terminal, actual fault, nuisance tripping on wrong breaker type | Inspect for heat damage before resetting; verify breaker size vs. 1.25 × inverter current |

## Worked troubleshooting scenarios

### Scenario 1: one string low

**Observe:** A 9.6 kW system with two identical strings of 12 modules (Voc 40.2 V, β = −0.27 %/°C). Production has been about 30% lower than last year's same month since a hailstorm.

**Measure:** With the inverter safely shut down and strings isolated, cell temperature measured on the module backsheet ≈ 45 °C. String 1 Voc = **455 V**. String 2 Voc = **418 V**.

**Compare:**
- Expected module Voc at 45 °C = 40.2 × [1 + (−0.0027)(20)] = 40.2 × 0.946 = **38.03 V**
- Expected string Voc = 12 × 38.03 = **456.4 V**: String 1 matches. ✔
- String 2 is low by 456.4 − 418 = **38.4 V**, almost exactly **one module's worth** (38.0 V).

![Two strings of 12 modules with meters. String 1 reads 455 V, matching the expected 456 V at 45 °C. String 2 has one module crossed out in red and reads 418 V, 38 V low, about one module. Three boxes below show other Voc patterns: about 443 V means one shorted bypass diode (a drop of about 12.7 V, a third of a module); about 228 V (half) means likely miswiring; minus 456 V means reversed polarity, so don't connect.](images/ch12-voc-testing.svg "Figure 12.2 · Reading Voc measurements against the expected value. The size of the shortfall points to the cause.")

**Conclusion:** One module in String 2 is producing no voltage. A cracked module from hail with all its bypass diodes conducting, or a shorted module, fits. A thermal camera under load will show the bad module (often uniformly warmer, or with hot substrings). If the drop had been about **12.7 V** (38.03 ÷ 3), a single shorted bypass diode would have been the prime suspect.

**Fix and verify:** Replace the module with an electrically compatible one (check the racking listing and the module datasheet), re-measure String 2 (expect ≈ 456 V at the same temperature), and document the hail damage for the warranty or insurance claim.

### Scenario 2: isolation fault on wet mornings

**Observe:** The inverter shows "Isolation fault / Riso low" most mornings, then clears by 10 a.m. and runs normally.

**Think:** Moisture plus damaged insulation. Dew bridges the damaged spot to grounded metal until the sun dries it.

**Measure:** With the strings disconnected from the inverter, use an **insulation resistance tester** suitable for PV (IEC 62446-1 uses a **500 V DC** test voltage for arrays from 120 V to 500 V, and **1,000 V DC** for arrays from 500 V to 1,000 V). Test each string, conductors to ground, ideally in the early morning while it's still wet. String A reads very high (healthy). String B reads far lower than String A.

**Narrow it down:** Split String B at a module connector (with no current flowing) and test each half. Repeat until the fault is between two points. The culprit is a home-run conductor pinched under a rail edge, its insulation cut through to the copper.

**Fix:** Replace the damaged conductor section with proper connectors (same brand and type, factory-specified crimp tool), protect it from the rail edge with listed wire management, and re-test. Compare your readings with the inverter manufacturer's isolation threshold and the minimum values in the applicable test standard.

:::warning Insulation testing on PV is not ordinary megger work
PV strings are a live current source. Shorting PV+ to PV− for a combined test, or disconnecting a string under load, can draw a sustained DC arc. Use a tester and method designed for PV (many testers handle the string safely), follow the manufacturer's procedure, and only test isolated circuits. Never connect an insulation tester to a circuit still connected to the inverter.
:::

### Scenario 3: grid overvoltage trips on sunny afternoons

**Observe:** The inverter trips "AC overvoltage" around 1–3 p.m. on sunny days, reconnects 5 minutes later, then trips again.

**Measure:** At the main service: **252 V** line-to-line with the inverter off (240 V nominal, so 1.05 per unit). ANSI C84.1 Range A allows service voltage up to +5%, so the utility voltage is at the top of its normal range.

**Calculate the voltage rise:** The inverter is 120 ft (one way) from the panel on 10 AWG copper (≈ 1.24 Ω per 1,000 ft), exporting 32 A.
- V_rise = 2 × L × I × R ÷ 1,000 = 2 × 120 × 32 × 1.24 ÷ 1,000 = **9.5 V**
- Voltage at the inverter ≈ 252 + 9.5 = **261.5 V**, which is 1.09 per unit
- The IEEE 1547-2018 default OV1 trip is 1.10 pu = **264 V** (2 s). Normal afternoon swings push the inverter over it.

![One-line diagram showing utility transformer, service panel, 120 ft of 10 AWG copper and an exporting inverter, with export current flowing toward the grid. Below, a voltage profile rises from 252 V at the service to 261.5 V at the inverter, only 2.5 V below the dashed red IEEE 1547-2018 default OV1 trip line at 264 V (1.10 pu). A dotted line marks the ANSI C84.1 Range A upper limit of 252 V (1.05 pu).](images/ch12-voltage-rise.svg "Figure 12.3 · Voltage rise on the inverter's AC circuit. Export current raises the voltage the inverter sees above the service voltage.")

**Fix:** Report the high service voltage to the utility (they can adjust transformer taps). Reduce the voltage rise by upsizing the AC conductors (8 AWG copper, about 0.78 Ω per 1,000 ft, would cut the rise to about 6 V). If the utility approves, enable grid-support functions such as volt-VAR or volt-watt. Never raise trip settings without utility authorization.

### Scenario 4: the inverter is late to wake up

**Observe:** A small string inverter (MPPT range 270–480 V, start-up 150 V) on a 7-module string makes power in the morning but loses output on hot summer afternoons.

**Calculate:** Hot Vmp (70 °C cell) = 7 × 28.3 V = **198 V**, well **below** the 270 V MPPT minimum. On hot days the inverter can't hold the true MPP, so output falls.

**Fix:** This is a **design** error: the string is too short for this inverter. Re-string to 10–12 modules (check cold Voc stays below max DC voltage) or use an inverter with a lower MPPT window. Troubleshooting sometimes ends at "it was never designed right." Document it and escalate to the designer.

### Scenario 5: zero production, all quiet

**Observe:** Monitoring shows zero since yesterday afternoon. The inverter screen is dark.

**Check in order:** Is there AC voltage at the inverter's AC terminals? *No.* The AC disconnect is ON. The backfed breaker in the main panel is **tripped**. Before resetting, look and smell: the breaker's terminal is discolored and the conductor insulation is browned. The lug was never torqued to spec, and heat built up for months until the breaker tripped.

**Fix:** De-energize the panel (a utility disconnect may be needed), replace the damaged breaker and the overheated conductor section, torque to the manufacturer's value with a calibrated torque wrench, and mark the terminal. Production returns. Document the torque value. If one termination was missed, check others the same crew made.

:::field Carry an "expected values" card
Before every service call, write on a card the string length, module Voc/Isc, temperature coefficients, inverter MPPT range and max DC voltage. On site, add the cell temperature and irradiance. Two minutes of math in the truck turns every meter reading into a yes/no answer.
:::

## Habits of a good troubleshooter

- **Change one thing at a time.** Otherwise you never learn what fixed it.
- **Compare like with like.** Same string length, same orientation, same time of day.
- **Trust, but verify, the monitoring.** A monitoring outage isn't a production outage, and vice versa.
- **Look for the root cause**, not just the failed part.
- **Escalate** when you hit the limit of your training or authorization. Calling a senior technician is a professional move, not a failure.

## Check your understanding

```quiz
Q: In the 5-step method, what happens in the "Check" step?
- You write down all known values with units
- You pick the formula or code rule
* You confirm the answer makes sense: units, size, and direction of change
- You call the AHJ for approval
> **Check** catches errors: a colder-day Voc should be *higher* than STC, an ampacity should land in a reasonable wire size, and so on.

Q: Two identical 12-module strings read 456 V and 418 V Voc at the same moment. Module Voc at the current temperature is about 38 V. What's the most likely problem with the low string?
- One shorted bypass diode
* One module is contributing no voltage (failed/shorted module, or the string is one module short)
- Reversed polarity
- Normal mismatch
> The difference is about 38 V, **one full module**. A single shorted bypass diode would drop only about 1/3 of a module (≈ 12.7 V). Reversed polarity reads as negative voltage.

Q: Isc at STC is 11.5 A. Irradiance is 600 W/m² and the cell temperature is about 25 °C. What Isc do you expect?
- 11.5 A
* About 6.9 A
- About 9.4 A
- About 4.6 A
> Isc scales with irradiance: 11.5 × (600 ÷ 1,000) = **6.9 A**. At 25 °C there's no temperature correction.

Q: An inverter shows "isolation fault" on dewy mornings but runs fine by midday. What is the best next step?
- Raise the inverter's isolation threshold
- Replace the inverter
* Insulation-resistance test each isolated string (ideally while wet) to find the damaged insulation
- Ignore it, because it clears by itself
> Moisture bridging a damaged conductor or connector to grounded metal is classic. Find it with **string-by-string insulation testing** and split the faulty string to narrow it down.

Q: Service voltage is 250 V (240 V nominal) and the inverter's AC run adds 12 V of voltage rise at full output. With a 1.10 pu overvoltage trip, what happens?
- Nothing; 262 V is below 1.10 pu
* The inverter sees about 262 V, under the 264 V trip but with almost no margin, so it will likely trip during voltage swings
- The inverter will trip on undervoltage
- The breaker will trip
> 1.10 × 240 = 264 V. 250 + 12 = 262 V leaves only 2 V of margin, so normal fluctuations push it over. Fix it by reducing voltage rise and asking the utility to lower service voltage.

Q: A string Voc measures −452 V at the inverter's DC input terminals (with the meter's red lead on the terminal marked +). What should you do?
- Connect it; the inverter will correct polarity
* Don't connect it: correct the reversed polarity first
- Replace the string fuse
- Treat it as a ground fault
> A negative reading with correct meter connections means **reversed polarity**. Connecting it can damage the inverter. Fix the wiring first.
```
