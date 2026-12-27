---
id: ch08
number: 8
part: 2
title: Conductors & Overcurrent Protection
lede: Wire that is too small runs hot, and hot wire fails. This chapter walks the NEC path from a module's Isc to a conductor size, a fuse decision and a voltage-drop check, one step at a time.
minutes: 28
nec: 690.8 · 690.9 · 690.31 · 310.15 · 310.16 · 110.14(C) · 240.4(D)
sources:
  - NFPA 70 (NEC) 2023 | Art. 690.8, 690.9, 690.31; 310.15, Table 310.16; 110.14(C) | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - EC&M: Ambient temperature correction to conductor ampacity | Correction factor method | https://www.ecmweb.com/national-electrical-code/article/21173523/stumped-by-the-code-nec-requirements-for-ambient-temperature-correction-to-conductor-ampacity
  - Electrical License Renewal: 2023 NEC 310.15(B)(2) | Rooftop adder threshold changed from 7/8 in to 3/4 in | https://www.electricallicenserenewal.com/Electrical-Continuing-Education-Courses/NEC-Content.php?sectionID=1466
  - Mike Holt Enterprises: Article 690 sample | 690.8 and 690.9 explanations | https://www.mikeholt.com/instructor2/img/product/pdf/14SOLB-1229-sample.pdf
  - SunWize Tech Notes: When is a combiner box required? | Parallel strings and fusing | https://www.sunwize.com/tech-notes/combiner-box-requirements/
  - Copper Development Association: Rooftop conduit temperatures | Research behind the rooftop adder | https://copper.org/applications/electrical/building/pdf/FactFindingReportAmbientTemperature.pdf
---

In [Chapter 5](#/ch/ch05) you saw that current through resistance makes heat (**P = I²R**). Every conductor's insulation has a temperature limit. Exceed it day after day and the insulation hardens, cracks and eventually fails: a ground fault, an arc, or a fire. **Conductor sizing** is how you keep every wire below its limit under the worst realistic conditions: the hottest day, the strongest sun, wires bundled in a conduit on a black roof.

The NEC method looks intimidating the first time because it stacks several factors. It's really a short, repeatable recipe. We'll learn each ingredient, then cook the whole thing twice.

:::note Code editions
Section numbers here follow the **2023 NEC**. Article 310 was renumbered in 2020 (for example, the old 310.15(B)(2)(a) correction table became 310.15(B)(1) and later Table 310.15(B)(1)(1)), and the 2026 edition revises parts of Article 690. Use the edition your AHJ has adopted. The *method* has been stable for years even where the numbers moved.
:::

## Step 1 · Maximum circuit current (690.8(A))

PV modules are current-limited sources: even shorted, a module can't deliver much more than its **Isc**. But the datasheet Isc is measured at STC (1,000 W/m²). Real irradiance can exceed that for periods, for example around midday on clear days or when sunlight reflects off clouds ("cloud enhancement"). So the NEC adds a margin.

:::code NEC 690.8(A)(1)
For PV source (string) circuits, the **maximum current** is the sum of the parallel-connected modules' rated **Isc × 125 %**. PV output circuits (after strings are combined) use the sum of the parallel source-circuit maximum currents. Systems of 100 kW or more may instead use an engineered calculation under 690.8(A)(1)(b).
:::

For our example module (Isc = 10.3 A):

- One string: I_max = 10.3 × 1.25 = **12.875 A**
- Three strings combined: I_max = 3 × 12.875 = **38.625 A**

## Step 2 · Conductor ampacity: the two checks (690.8(B))

**[[Ampacity]]** is the maximum current a conductor can carry continuously, under its conditions of use, without exceeding its insulation temperature rating. The NEC treats PV currents as **continuous** (they can last three hours or more), so 690.8(B) requires the conductor to satisfy **the larger of two checks**.

:::code NEC 690.8(B)
Conductors must have an ampacity of at least the larger of:

1. **125 % of the 690.8(A) maximum current, *before* any correction or adjustment factors.** This is the continuous-duty margin, and it's normally checked against the **terminal temperature** column (75 °C for most equipment).
2. **The 690.8(A) maximum current *after* applying correction (ambient temperature) and adjustment (bundling) factors.** This is the "conditions of use" check. For 90 °C-rated conductors you may start from the 90 °C column.

(The exceptions for assemblies listed for 100 % continuous operation, and for adjustable electronic OCPDs, are not covered here.)
:::

So the famous "**Isc × 1.56**" (1.25 × 1.25) is really **Check A**. Check B uses only one 1.25, but with derating. Both must pass. Beginners often do one and forget the other.

![Flowchart: maximum circuit current per 690.8(A), Isc times 1.25, gives 38.6 A for three strings. It splits into Check A, 125 % without derating against the 75 °C terminal column (48.3 A; 10 AWG fails, 8 AWG passes), and Check B, table ampacity times temperature correction times fill adjustment, at least I_max (8 AWG passes with a raised conduit and fails on the roof surface). Both feed "Conductor must pass BOTH checks", then OCPD and voltage drop.](images/ch08-ampacity-flowchart.svg "Figure 8.1 · The 690.8 decision path. Check A protects the terminals and covers continuous duty. Check B protects the insulation in the real environment. The conductor must pass both.")

### Table 310.16: the starting ampacities

**Table 310.16** lists allowable ampacities for insulated conductors with no more than three current-carrying conductors in a raceway, cable or the earth, at a **30 °C (86 °F)** ambient. Selected copper values:

| Copper size | 60 °C column | 75 °C column | 90 °C column | 240.4(D) max OCPD |
|---|---|---|---|---|
| 14 AWG | 15 A | 20 A | 25 A | 15 A |
| 12 AWG | 20 A | 25 A | 30 A | 20 A |
| 10 AWG | 30 A | **35 A** | **40 A** | 30 A |
| 8 AWG | 40 A | **50 A** | **55 A** | (n/a) |
| 6 AWG | 55 A | 65 A | 75 A | (n/a) |

The column is the **insulation temperature rating**: THWN-2, XHHW-2, USE-2 and PV wire are 90 °C wet-or-dry rated. **240.4(D)** (small-conductor rule) caps the overcurrent device on 14, 12 and 10 AWG copper at 15, 20 and 30 A, whatever the table says.

### Terminal temperature ratings (110.14(C))

A conductor is only as cool as the lug it lands on. **110.14(C)** limits the ampacity you may use to the **lowest temperature rating of any connected termination, conductor or device**. For circuits of 100 A or less (or 14–1 AWG), terminals are assumed to be 60 °C unless the equipment is listed and marked for 75 °C. Most modern PV equipment (inverters, disconnects, combiners) is marked 75 °C. So:

- **Check A** uses the **75 °C column** (or 60 °C if the equipment isn't marked 75 °C).
- **Check B** may **start from the 90 °C column** for 90 °C wire, because derating is about the insulation in the raceway, not the terminal. The *final* ampacity used still can't exceed the terminal column's value.

### Temperature correction (310.15(B))

Table ampacities assume 30 °C air. Hotter air means less ability to shed heat, so you multiply by a **[[Correction factor|correction factor]]** from Table 310.15(B)(1)(1). Selected 90 °C-column factors:

| Ambient | 90 °C factor | (75 °C factor) |
|---|---|---|
| 26–30 °C | 1.00 | 1.00 |
| 31–35 °C | 0.96 | 0.94 |
| 36–40 °C | **0.91** | 0.88 |
| 41–45 °C | 0.87 | 0.82 |
| 46–50 °C | 0.82 | 0.75 |
| 56–60 °C | 0.71 | 0.58 |
| 66–70 °C | **0.58** | 0.33 |

What ambient do you use? Designers commonly use the **ASHRAE 2 % annual design dry-bulb** temperature (the same "hot day" source as [Chapter 7](#/ch/ch07)'s minimum-voltage check) for outdoor runs, plus the rooftop adder below where it applies. For attics, use a realistic attic temperature: they can be much hotter than outdoors.

### The rooftop adder (310.15(B)(2))

Sunlit raceways close to a roof run much hotter than the air around them. The current rule:

- **2023 NEC:** raceways or cables in direct sunlight **less than 3/4 in (19 mm)** above the roof get **+33 °C (60 °F)** added to the outdoor temperature before you look up the correction factor.
- **2017 and 2020 NEC:** same 33 °C adder, but the threshold was **7/8 in (23 mm)**.
- **2014 and earlier:** a table of adders by height (up to 33 °C for raceways within 1/2 in of the roof, smaller adders up to 36 in).
- **Type XHHW-2** conductors are exempt from the adder (2017 and later).

![Two roof sections in full sun. Left: a conduit raised on supports at least 3/4 inch above the roof, labeled no rooftop adder, design ambient 37 °C, factor 0.91. Right: a conduit lying on the roof, labeled add 33 °C, so 37 + 33 = 70 °C, factor 0.58, with XHHW-2 exempt.](images/ch08-roof-conduit.svg "Figure 8.2 · Spacing matters. A conduit raised at least 3/4 in (2023 NEC) is designed for the outdoor temperature. One lying on the roof must add 33 °C, which can force a bigger wire.")

The practical lesson: **support rooftop conduit off the roof surface** (purpose-made conduit supports do this), or minimize rooftop raceway runs by going through the roof under the array.

### Conduit fill adjustment (310.15(C)(1))

Wires bundled together heat each other. When a raceway or cable holds **more than three [[Current-carrying conductor|current-carrying conductors]]**, multiply by an **[[Adjustment factor|adjustment factor]]** from Table 310.15(C)(1):

| Current-carrying conductors | Adjustment |
|---|---|
| 4–6 | 80 % |
| 7–9 | 70 % |
| 10–20 | 50 % |
| 21–30 | 45 % |

In a DC PV circuit **both** the positive and negative conductors are current-carrying, so two strings in one conduit = **4** current-carrying conductors (80 %). The equipment grounding conductor doesn't count. The factor doesn't apply to raceway nipples 24 in or shorter.

## Wire types, metals and raceways

### Conductor types you'll see

| Type | Where it's used | Notes |
|---|---|---|
| **[[PV wire]]** (PV cable) | Exposed module-to-module and array wiring | Sunlight-resistant, thick insulation, rated 600/1,000/2,000 V. Permitted exposed in the array by 690.31(C)(1) |
| **[[USE-2]]** | Exposed array wiring (also permitted by 690.31(C)(1)) | 90 °C wet, sunlight-resistant. Check its voltage rating (often 600 V) against the system voltage |
| **[[THWN-2]]** | In conduit (EMT, PVC) for home runs | 90 °C wet/dry, the most common building wire in raceways |
| **XHHW-2** | In conduit, especially on rooftops | 90 °C wet/dry, exempt from the rooftop adder |
| **MC cable** (listed for PV) | Inside buildings | Metal-clad. See the raceway rules below |

Module leads and their connectors come from the factory as part of the listed module. You extend them with PV wire, or transition to THWN-2 inside a junction box before entering conduit.

### Copper vs. aluminum

Copper is standard for PV source circuits and nearly universal on residential jobs. **Aluminum** is lighter and cheaper for large feeders (common on commercial and utility-scale projects), but:

- It has about **1.6×** the resistance of copper, so you typically need a conductor about two AWG sizes larger for the same ampacity.
- Terminals must be listed for aluminum (marked **AL/CU** or **AL7CU**), and connections need correct torque and often antioxidant compound. Poor aluminum terminations were behind many historical failures, and the problem was the workmanship, not the metal.

### Raceways and DC circuits inside buildings

- **EMT** (electrical metallic tubing) is the workhorse for residential PV home runs on roofs and in attics.
- **PVC** (Schedule 40/80) is common outdoors and underground. On rooftops it expands a lot with temperature, so it needs expansion fittings.
- **RMC/IMC** go where physical protection matters. **FMC/LFMC** (flexible) are used for short final connections.
- **Inside a building**, PV DC circuits generally must be run in **metal raceways, Type MC cable, or metal enclosures** (690.31(D) in the 2020 and 2023 editions, with limited exceptions). That's why you'll rarely see PVC carrying DC through an attic.

:::danger DC arcs don't go out on their own
A loose lug or nicked insulation on a 500 V DC circuit can sustain an arc that keeps burning as long as the sun shines. DC has no zero-crossing to help extinguish it. Torque every termination to the manufacturer's value with a calibrated torque tool, keep conductor bends within the minimum radius, and protect cables from sharp edges and roof abrasion. Work on PV circuits only de-energized and verified, under qualified supervision ([Chapter 2](#/ch/ch02)).
:::

## Overcurrent protection (690.9)

An **[[OCPD]]** (overcurrent protective device: a fuse or circuit breaker) opens a circuit before excess current overheats the conductors or equipment. A single string can't produce much more than its own Isc, so where does dangerous overcurrent come from? From **other sources feeding into a fault**. If one string in a group of parallel strings shorts (a damaged cable, a failed module), every other string pushes its current backward into the faulted one.

![Two scenarios. Left: two strings in parallel. A fault in string 1 is back-fed by string 2 at 12.9 A, which is at most the module's 20 A maximum series fuse rating, so no string fuse is needed. Right: three strings in parallel. Strings 2 and 3 back-feed 25.75 A into faulted string 1, which exceeds 20 A, so each string needs a fuse.](images/ch08-fuse-backfeed.svg "Figure 8.3 · Why the third string changes everything. With two strings, the most that can back-feed a fault is one string's 1.25 × Isc. With three or more, the back-feed adds up and can exceed what the module and its wiring can withstand.")

:::code NEC 690.9(A) and (B), paraphrased
PV system DC circuits must be protected against overcurrent. Overcurrent devices **aren't required** where either:

1. the conductors have enough ampacity for the maximum current from **all** sources that could feed them, or
2. the currents from all sources don't exceed the **maximum overcurrent protective device rating** specified for the PV module (the datasheet's [[Maximum series fuse rating|maximum series fuse rating]]) or the electronic power converter.

Where fuses are used, the OCPD rating must be at least **125 % of the 690.8(A) maximum current**, and devices must be **listed for use in PV systems** and rated for **DC** at the system voltage.
:::

### The rule of thumb, and why

- **One or two strings in parallel:** usually no string fuses needed. The worst back-feed into a faulted string is one other string's current, 12.875 A in our example, which is below the module's 20 A maximum series fuse rating.
- **Three or more strings in parallel:** usually fuses are required. The back-feed is (N − 1) × 12.875 A. With 3 strings that's 25.75 A, which exceeds 20 A.

Always do the check with the actual datasheet values. Never assume.

:::warning DC-rated means DC-rated
An AC breaker or AC-only fuse may not interrupt a DC arc at 500 V. It can sustain the arc and fail violently. Use only fuses, fuse holders, breakers and disconnects **listed for PV DC** at or above the maximum system voltage from [Chapter 7](#/ch/ch07). Typical PV string fuses are 10 × 38 mm "gPV" fuses rated 600 V or 1,000 V DC. Also check that the fuse holder or combiner is rated for the fuse size you install.
:::

## Voltage drop

Every conductor has resistance, so some voltage is "lost" along the run as heat. That's Kirchhoff's voltage law from [Chapter 5](#/ch/ch05). **[[Voltage drop]] isn't a safety rule in the NEC.** Informational notes suggest about 3 % for a branch circuit and 5 % total for feeder plus branch circuit, but they aren't enforceable. It's a **design and performance** choice: every percent of drop is roughly a percent of lost energy, for 25+ years. Many designers target **2 % or less** on DC runs and **1–2 %** on AC interconnection runs, and some incentive programs or utilities set their own limits.

For a two-wire DC circuit or single-phase AC circuit:

**VD = 2 × L × I × R ÷ 1,000** and **%VD = VD ÷ V × 100**

where **L** = one-way length in feet (the 2 accounts for out and back), **I** = operating current (use **Imp** for DC strings), and **R** = conductor resistance in Ω per 1,000 ft from NEC Chapter 9, Table 8 (uncoated stranded copper: 14 AWG 3.07, 12 AWG 1.98, 10 AWG 1.24, 8 AWG 0.778, 6 AWG 0.491). Table 8 gives DC resistance at 75 °C. For small AC conductors it's close enough for design. Larger AC conductors use Table 9.

![Inverter connected to a main panel by a 120 ft run at 32 A, 240 V. A bar chart shows voltage drop: 10 AWG copper 9.52 V (3.97 %, red), 8 AWG 5.98 V (2.49 %, amber), 6 AWG 3.77 V (1.57 %, green), against a shaded 2–3 % design target band.](images/ch08-voltage-drop.svg "Figure 8.4 · Voltage drop on a long AC run. Ampacity alone might allow 10 AWG, but at 120 ft it loses almost 4 %. Upsizing to 8 or 6 AWG brings the loss into a typical design target.")

:::note Worked example: voltage drop on a long inverter output run
A 7.6 kW inverter's output circuit carries **32 A at 240 V** to a main panel **120 ft** away (one-way), in copper.

- 10 AWG: VD = 2 × 120 × 32 × 1.24 ÷ 1,000 = **9.52 V** → 9.52 ÷ 240 = **3.97 %**
- 8 AWG: VD = 2 × 120 × 32 × 0.778 ÷ 1,000 = **5.98 V** → **2.49 %**
- 6 AWG: VD = 2 × 120 × 32 × 0.491 ÷ 1,000 = **3.77 V** → **1.57 %**

Voltage drop on inverter output circuits also raises the voltage the inverter sees at its terminals, which can cause nuisance trips on high-voltage grid days. That's another reason to keep AC runs short and fat. (AC circuit sizing for interconnection is covered in [Chapter 11](#/ch/ch11).)
:::

High-voltage DC strings are forgiving. One string at Imp 9.76 A, 410 V, 80 ft one-way: 12 AWG gives 2 × 80 × 9.76 × 1.98 ÷ 1,000 = 3.09 V = **0.75 %**, and 10 AWG gives 1.94 V = **0.47 %**. That's the payoff of running strings at hundreds of volts.

In the calculator below, set the construction to **stranded** to match the numbers above. Solid conductors have slightly lower resistance, so they give a slightly smaller drop.

{{widget:voltage-drop amps=32 length=120 volts=240 awg=10}}

## Full worked examples: from Isc to conductor size

### Example A · Two strings, each on its own MPPT (the Chapter 7 design)

**Given:** 2 strings × 10 modules (Isc 10.3 A, Imp 9.76 A, max series fuse 20 A). Both strings' + and − run together in one EMT conduit from a roof junction box to the inverter: **4 current-carrying conductors**, THWN-2 copper, 90 °C insulation, 75 °C terminals. ASHRAE 2 % design high **37 °C**. Conduit supported **at least 3/4 in** above the roof. One-way length 80 ft.

1. **690.8(A):** I_max = 10.3 × 1.25 = **12.875 A** per string circuit.
2. **Check A (690.8(B)(1)):** 12.875 × 1.25 = **16.09 A** against the 75 °C column. 14 AWG (20 A) ✓, 12 AWG (25 A) ✓, 10 AWG (35 A) ✓.
3. **Check B (690.8(B)(2)):** 37 °C → 0.91. 4 conductors → 0.80.
   - 14 AWG: 25 × 0.91 × 0.80 = **18.2 A** ≥ 12.875 ✓
   - 12 AWG: 30 × 0.91 × 0.80 = **21.8 A** ≥ 12.875 ✓
   - 10 AWG: 40 × 0.91 × 0.80 = **29.1 A** ≥ 12.875 ✓
4. **What if the conduit lay directly on the roof?** 37 + 33 = 70 °C → 0.58.
   - 14 AWG: 25 × 0.58 × 0.80 = **11.6 A < 12.875 ✗**
   - 12 AWG: 30 × 0.58 × 0.80 = **13.9 A** ✓
   - 10 AWG: 40 × 0.58 × 0.80 = **18.6 A** ✓
5. **690.9:** each MPPT input sees one string, so the only possible back-feed comes from the inverter side. Inverters are generally designed not to back-feed PV inputs; check the inverter's documentation. No string fuses are needed (12.875 A ≤ 20 A max series fuse).
6. **Voltage drop:** 12 AWG = 0.75 %, 10 AWG = 0.47 % (from the previous section).

**Result:** the code allows 12 AWG here (14 AWG only with raised conduit). Many installers standardize on **10 AWG** for DC home runs anyway: lower losses, more margin, and one wire size on the truck. Whatever you choose, the calculation is what you show the inspector.

{{widget:ampacity isc=10.3 strings=1}}

### Example B · Three strings combined on the roof

**Given:** 3 strings × 10 modules into a rooftop **fused combiner**. One output circuit (+ and −, **2 current-carrying conductors**) runs 60 ft in EMT to an inverter with a single high-current MPPT input. Same module and climate (37 °C), THWN-2, 75 °C terminals.

1. **Source circuits (each string):** I_max = **12.875 A**.
2. **Fuses? (690.9):** back-feed into a faulted string = 2 × 12.875 = **25.75 A > 20 A** max series fuse → **string fuses required**.
3. **Fuse size:** ≥ 1.25 × 12.875 = **16.09 A** → next standard PV fuse = **20 A**, which does not exceed the module's 20 A maximum series fuse rating ✓. (If the 125 % result had been above the module's maximum series fuse rating, the design would not work as drawn.)
4. **Output circuit I_max (690.8(A)):** 3 × 12.875 = **38.625 A**
5. **Check A:** 38.625 × 1.25 = **48.28 A** against the 75 °C column. 10 AWG (35 A) ✗, **8 AWG (50 A)** ✓.
6. **Check B, raised conduit:** 37 °C → 0.91, 2 conductors → no adjustment. 8 AWG: 55 × 0.91 = **50.05 A** ≥ 38.625 ✓ → **8 AWG**.
7. **Check B, if the conduit lay on the roof:** 70 °C → 0.58. 8 AWG: 55 × 0.58 = **31.9 A** ✗. 6 AWG: 75 × 0.58 = **43.5 A** ✓ → **6 AWG**. Just raising the conduit saves a wire size.
8. **Output-circuit OCPD:** the output conductors are sized for the total current of all the strings that could feed them, so under 690.9(A) they don't need their own overcurrent device (verify any inverter-specific requirements).
9. **Voltage drop (8 AWG, Imp = 3 × 9.76 = 29.28 A, 410 V):** VD = 2 × 60 × 29.28 × 0.778 ÷ 1,000 = **2.73 V = 0.67 %** ✓

{{widget:ampacity isc=10.3 strings=3}}

:::field The inspector's checklist
Inspectors check conductor sizing against the plan set, so your plans need the numbers: module Isc, the 690.8 calculations, the conductor type and size, the ambient temperature used, conduit height above the roof, and the number of conductors per raceway. In the field they'll look at the wire's printed insulation type (is it actually THWN-2 or PV wire?), conduit support spacing and height, fuse ratings in the combiner, and torque marks on terminals. Make your installation match the plan, or get the plan revised before the inspection.
:::

## Check your understanding

```quiz
Q: A module has Isc = 11.0 A. What is the 690.8(A) maximum current for a single string of these modules?
- 11.0 A
* 13.75 A
- 17.19 A
- 8.8 A
> 690.8(A): Isc × 1.25 = 11.0 × 1.25 = 13.75 A. The 1.56 factor (17.19 A) is the 690.8(B)(1) conductor-ampacity check, which adds a second 125 %.

Q: Why does 690.8(B) require two separate ampacity checks?
- One is for AC and one is for DC
* One covers continuous duty and terminal temperature (125 %, no derating); the other covers the real installation conditions (temperature and bundling derating)
- The NEC requires every calculation to be done twice for accuracy
- One check is for copper and the other for aluminum
> Check 1 (125 % of max current, no derating, at the terminal column) and Check 2 (max current with correction and adjustment factors) protect against different failure modes. The conductor must pass both.

Q: Six current-carrying PV conductors share one raceway. What adjustment factor from Table 310.15(C)(1) applies?
- 100 %
* 80 %
- 70 %
- 50 %
> 4–6 current-carrying conductors = 80 %. Both + and − DC conductors count. The equipment grounding conductor does not.

Q: Under the 2023 NEC, an EMT run sits directly on a sunny roof where the design high is 37 °C. What temperature do you use to find the correction factor?
- 37 °C
- 50 °C
* 70 °C
- 90 °C
> Raceways in sunlight less than 3/4 in above the roof get a 33 °C adder: 37 + 33 = 70 °C (90 °C-column factor 0.58). Type XHHW-2 would be exempt.

Q: Four strings (Isc 10.3 A each) are paralleled. The module's maximum series fuse rating is 20 A. Are string fuses required?
- No, because each string is only 10.3 A
* Yes: back-feed into a faulted string can reach 3 × 12.875 = 38.6 A, more than 20 A
- No, fuses are only needed above 1,000 V
- Yes, but only on the negative conductors
> The other three strings can all feed a fault in one string: (4 − 1) × 1.25 × 10.3 = 38.6 A, which exceeds the module's 20 A maximum series fuse rating.

Q: Voltage drop on PV circuits in the NEC is…
- A mandatory 2 % maximum
- A mandatory 3 % maximum on DC circuits only
* Addressed only in informational notes, so it's a design choice (commonly 2–3 % or less)
- Not something installers need to consider
> NEC informational notes suggest about 3 % branch and 5 % total, but they aren't enforceable. Designers limit voltage drop for performance, and some programs or AHJs set their own limits.
```
