---
id: ch07
number: 7
part: 2
title: String Sizing & Temperature
lede: A string that is safe at noon in July can exceed its voltage limit on a January sunrise. String sizing means checking both extremes, cold for the maximum and heat for the minimum, before a single module goes on the roof.
minutes: 24
nec: 690.7 · 690.7(A) · 690.7(D) · 110.3(B)
sources:
  - NFPA 70 (NEC) 2023 | Art. 690.7 maximum voltage; Table 690.7(A) | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - ASHRAE Climatic Design Conditions (ashrae-meteo.info) | Extreme minimum and 2 % design temperatures by station | https://ashrae-meteo.info/v2.0/
  - Solar Permit Solutions: NEC 690.7 voltage limits | 600 V dwelling limit, calculation method | https://www.solarpermitsolutions.com/blog/nec-690-7-solar-voltage-limits-calculation
  - IAEI Magazine: 2023 NEC and PV power systems | 690.7 changes incl. 690.7(D) marking | https://iaeimagazine.org/columns/photovoltaic/2023-national-electrical-code-and-photovoltaic-power-systems
  - Penn State AE 868: Voltage design | Temperature-corrected string design | https://courses.ems.psu.edu/ae868/book/export/html/943
  - PVEducation: Effect of temperature | Why Voc falls as cells heat | https://www.pveducation.org/pvcdrom/solar-cell-operation/effect-of-temperature
---

[Chapter 6](#/ch/ch06) showed that modules in series add their voltages. Now for the catch: a module's voltage **is not fixed**. It changes with temperature, and in the direction that surprises beginners. **Cold modules make more voltage.** On a clear, frigid morning a string can produce noticeably more than its datasheet [[Voc]]. If that pushes it over the inverter's maximum input voltage, you can destroy the inverter, void its warranty and violate the NEC.

Heat has the opposite effect. On a hot afternoon a string's voltage sags. If it falls below the inverter's minimum operating voltage, the inverter stops harvesting energy right when the sun is strongest. **String sizing** is the process of choosing a number of modules per string that stays inside the inverter's window at both extremes.

## Why temperature changes voltage

A solar cell's voltage comes from its p-n junction (Chapter 3). As the cell heats up, the semiconductor's internal properties shift and the junction voltage drops. As it cools, the voltage rises. Current moves the other way, but only slightly. For silicon, the voltage effect is far larger than the current effect, so hot modules make **less power** and cold modules make **more voltage**.

Manufacturers give this sensitivity as a **[[Temperature coefficient|temperature coefficient]]** on the datasheet:

| Coefficient | Example module | Meaning |
|---|---|---|
| β, Voc | **−0.27 %/°C** | Voc falls 0.27 % per °C above 25 °C, and *rises* 0.27 % per °C below 25 °C |
| γ, Pmax | −0.35 %/°C | Power (and, approximately, Vmp) falls 0.35 % per °C above 25 °C |
| α, Isc | +0.048 %/°C | Isc rises slightly as the cell heats |

Some datasheets give the Voc coefficient in **mV/°C** (or V/°C) instead of %/°C. To convert, divide by Voc: −134 mV/°C ÷ 49.5 V ≈ −0.0027 per °C = **−0.27 %/°C**. Mixing up units is one of the most common string-sizing errors.

The temperature that matters is the **cell temperature**, not the air temperature. In sunlight, cells run well above ambient. But the coldest cell temperature happens at **sunrise after a clear, cold night**: the cells are at roughly air temperature, sunlight is just strong enough to produce near-full voltage, and there's been no time to warm up. That's why the NEC bases the *maximum* voltage on the lowest expected **ambient** temperature.

![Line chart of voltage versus cell temperature from −30 to 80 °C. A red Voc line slopes down from about 57 V at −30 °C, passing 54.18 V at −10 °C and 49.5 V at the 25 °C STC mark. A navy Vmp line runs below it, passing 41.0 V at 25 °C and about 34.26 V at 72 °C. Notes say to check maximum voltage on cold mornings and minimum voltage on hot afternoons.](images/ch07-voc-vs-temp.svg "Figure 7.1 · Temperature versus voltage for the example module. Cold raises Voc (maximum-voltage check). Heat lowers Vmp (minimum-voltage check).")

The correction formula is the same for any coefficient in %/°C:

**V_corrected = V_STC × [1 + (coefficient ÷ 100) × (T − 25 °C)]**

Watch the signs. At −10 °C, (T − 25) = −35. A negative coefficient multiplied by a negative temperature difference gives a positive correction, so the voltage goes **up**.

## NEC 690.7: the maximum PV system voltage

:::code NEC 690.7 (2023)
The **maximum PV system DC circuit voltage** is the highest voltage between any two conductors of a circuit (or between a conductor and ground). For a string, it's the sum of the series modules' rated Voc **corrected for the lowest expected ambient temperature**. Paraphrased limits:

- **One- and two-family dwellings:** PV system DC circuits are limited to **600 V**.
- **Other buildings:** up to **1,000 V**.
- **Not on or in buildings** (for example, ground-mounted arrays): higher voltages (commonly up to 1,500 V) are permitted for listed equipment under specific conditions.

690.7(D), new in 2023, requires the **maximum DC voltage** to be marked at one of the locations the Code lists (such as the DC disconnect or the inverter). The 2026 edition revises several Article 690 provisions, so always confirm the wording in the edition your **[[AHJ]]** (authority having jurisdiction) actually enforces.
:::

### Three ways to calculate it

690.7(A) gives three methods:

1. **Manufacturer's temperature coefficient (690.7(A)(1)).** Correct the module Voc using the datasheet's Voc coefficient and the lowest expected ambient temperature. This is the method most designers use, and it's what the calculator below does.
2. **Table 690.7(A) (690.7(A)(2)).** For crystalline and multicrystalline silicon modules, multiply the summed STC Voc by a correction factor from the table, chosen by the lowest expected ambient temperature. The table is generic, so it is usually **more conservative** than the manufacturer's coefficient.
3. **Engineered method (690.7(A)(3)).** For systems of 100 kW or larger, a licensed professional engineer may provide a documented, stamped calculation using an industry-standard method.

Selected rows of Table 690.7(A), for comparison:

| Lowest expected ambient | Correction factor |
|---|---|
| 24 to 20 °C | 1.02 |
| 4 to 0 °C | 1.10 |
| −1 to −5 °C | 1.12 |
| **−6 to −10 °C** | **1.14** |
| −11 to −15 °C | 1.16 |
| −16 to −20 °C | 1.18 |
| −36 to −40 °C | 1.25 |

Check the full table in your Code book. Never interpolate between rows.

### Where does the "lowest expected temperature" come from?

An informational note in 690.7 points to the **[[ASHRAE]] Handbook—Fundamentals**. The value designers use is the **extreme annual mean minimum design dry-bulb temperature** for the weather station nearest the site. This is the *average* of each year's coldest temperature, not the all-time record low, so it is a realistic "cold morning" number. You can find it on ASHRAE climate data sites such as ashrae-meteo.info, in state permitting guides, and in most design software. Some AHJs publish the value they want used. If yours does, use theirs.

:::warning Not the record low, not the January average
Two common errors: using the **average** January low (too warm, so it underestimates voltage) or the **all-time record** low (too cold, so it needlessly costs you a module per string). Use the ASHRAE extreme annual mean minimum, unless your AHJ specifies something else. Mountain and high-desert sites can be much colder than the nearest city, so pick the station that best represents the site.
:::

## Maximum string length: the cold-weather check

The maximum number of modules in series is set by the **lowest** of these voltage limits:

- the **inverter's maximum DC input voltage** (from its datasheet),
- the **690.7 limit** for the building type (600 V for one- and two-family dwellings), and
- the **module's maximum system voltage** rating (often 1,000 V or 1,500 V; it rarely governs on a house).

**N_max = V_limit ÷ V_oc,cold**, then **round DOWN** to a whole module.

### Worked example: maximum modules (matches the calculator)

**Given:** module Voc = 49.5 V, β = −0.27 %/°C, lowest expected ambient = −10 °C, single-family home, inverter maximum input = 600 V.

1. Temperature difference: −10 − 25 = **−35 °C**
2. Correction factor: 1 + (−0.0027 × −35) = 1 + 0.0945 = **1.0945**
3. Cold Voc per module: 49.5 × 1.0945 = **54.18 V**
4. Voltage limit: lower of 600 V (inverter) and 600 V (690.7 dwelling) = **600 V**
5. N_max = 600 ÷ 54.18 = 11.07, which rounds **down** to **11 modules**
6. Check: 11 × 54.18 = **596.0 V ≤ 600 V** ✓ (12 modules would be 650.1 V ✗)

**Same problem with Table 690.7(A):** −10 °C falls in the −6 to −10 °C row, factor 1.14. Cold Voc = 49.5 × 1.14 = 56.43 V, and 600 ÷ 56.43 = 10.63, so **10 modules**. The table costs you one module per string, which is why most designers use the manufacturer coefficient where the AHJ accepts it.

{{widget:string-sizing voc=49.5 coeff=-0.27 tmin=-10 vmax=600}}

:::danger Overvoltage destroys inverters, and nothing warns you first
An overvoltage string usually isn't a problem in summer, when it's installed and commissioned. It shows up months later on the first frigid, clear morning, when the inverter's input stage fails or the inverter faults out. Inverter warranties typically exclude damage from exceeding the maximum input voltage. Measure and record each string's Voc at commissioning, along with the cell temperature, so you can confirm the numbers match the design.
:::

## Minimum string length: the hot-weather check

Too few modules is a performance problem, not a safety problem, but it's a real one. Every inverter input has an **[[MPPT]] operating voltage range** (it can track maximum power anywhere inside this window) and usually a **start-up voltage** it needs before it will turn on. On a hot day, string Vmp falls. If it drops below the MPPT minimum, the inverter can't hold the maximum power point and production collapses during the sunniest hours.

For the minimum, use **[[Vmp]]** (the operating voltage) at the **highest expected cell temperature**:

1. **Hot ambient:** a common choice is ASHRAE's **2 % annual design dry-bulb** temperature, which is exceeded only about 2 % of the hours in a year.
2. **Add a cell-temperature rise:** modules in full sun run far above air temperature. Flush roof mounts with little airflow run hottest. Designers commonly add roughly 25–35 °C for roof-mounted arrays, less for open-rack ground mounts. This is design practice, not an NEC requirement. Follow your company's standard or the design software's thermal model.
3. **Correct Vmp:** use the Vmp coefficient if the datasheet lists one. Many don't, and designers then commonly use the **Pmax coefficient** as an approximation. Vmp can fall slightly faster than power (Imp rises a little with heat), which is one more reason to leave margin above the minimum.
4. **N_min = V_MPPT,min ÷ V_mp,hot**, then **round UP**.

Then add margin. Modules degrade (often about 0.5 % per year or less, per typical warranties), and a string sized exactly at the minimum will drift out of the window over the system's life.

:::tip Microinverters and optimizers change the rules
With DC optimizers, the inverter regulates string voltage, and string length limits come from the optimizer manufacturer's design tables (often expressed in watts or number of optimizers per string). Microinverters have no DC string at all. These temperature calculations still matter for each module's input to the MLPE device, but follow the manufacturer's sizing rules ([Chapter 10](#/ch/ch10)).
:::

## Full worked example: max AND min, plus the current check

**Site** (illustrative values; always look up your own): ASHRAE extreme annual mean minimum **−10 °C**, 2 % design high **37 °C**, flush roof mount (assume **+35 °C** cell rise). Single-family home.

**Module:** our example module: Voc 49.5 V, Vmp 41.0 V, Isc 10.3 A, Imp 9.76 A, β(Voc) −0.27 %/°C, γ(Pmax) −0.35 %/°C.

**Inverter** (example datasheet): maximum DC input voltage **600 V**; MPPT operating range **200–550 V**; two MPPT inputs, each with a maximum usable input current of **15 A** and a maximum short-circuit current of **18 A**.

![Horizontal bar chart of string voltage from 0 to 750 V. A green band marks the MPPT range from 200 to 550 V and a red line marks the 600 V maximum. Bars for 5 through 12 modules span from hot Vmp to cold Voc. 5 modules (171 to 271 V) is red, too low when hot. 6 through 11 modules are green. 12 modules (411 to 650 V) is red, too high.](images/ch07-sizing-window.svg "Figure 7.2 · The string sizing window. Each bar runs from the string's hot Vmp (left end) to its cold Voc (right end). Only 6 to 11 modules keep the left end at or above 200 V and the right end at or below 600 V.")

**Step 1 · Maximum (cold):** from the previous section, cold Voc = **54.18 V** per module and N_max = **11**.

**Step 2 · Minimum (hot):**

1. Cell temperature = 37 + 35 = **72 °C**, so (T − 25) = **+47 °C**
2. Vmp correction = 1 + (−0.0035 × 47) = 1 − 0.1645 = **0.8355**
3. Hot Vmp = 41.0 × 0.8355 = **34.26 V** per module
4. N_min = 200 ÷ 34.26 = 5.84, which rounds **up** to **6 modules**
5. Check: 6 × 34.26 = **205.5 V ≥ 200 V** ✓ (5 modules = 171.3 V ✗)

**Step 3 · Stay in the MPPT range at normal temperatures:** an 11-module string has Vmp = 11 × 41.0 = 451 V at STC, and about 11 × 41.0 × 1.1225 ≈ 506 V at −10 °C. Both are inside 200–550 V ✓. (Above the MPPT maximum, the inverter would simply limit power. It isn't a safety issue, but it wastes energy.)

**Step 4 · Current check, per MPPT input:**

- One string: [[Isc]] = 10.3 A ≤ 18 A (max short-circuit) ✓, and Imp = 9.76 A ≤ 15 A (max usable) ✓. Even Isc × 1.25 = 12.9 A stays under 18 A.
- Two strings paralleled on one input: Isc = 20.6 A **> 18 A ✗**. So each string gets **its own MPPT input**.

Inverters limit the current they draw, so an array whose Imp exceeds the "max usable current" just clips a little. But an array **Isc** above the inverter's maximum short-circuit rating is outside the manufacturer's listing and can damage the input circuitry. Treat that one as a hard limit.

**Result:** allowed string length **6 to 11 modules**. For 20 modules, the design is **2 strings × 10 modules**, one string per MPPT:

- Cold string Voc = 10 × 54.18 = **541.8 V** (≤ 600 V ✓). This is the value to mark per 690.7(D).
- Hot string Vmp = 10 × 34.26 = **342.6 V** (≥ 200 V ✓, with good margin for degradation).

![Two-column flowchart. Left, maximum string length: lowest expected temperature −10 °C, corrected Voc 54.18 V, 600 ÷ 54.18 = 11.07, round down to 11. Right, minimum: hottest cell temperature 72 °C, corrected Vmp 34.26 V, 200 ÷ 34.26 = 5.84, round up to 6. A bottom box shows the allowed window, 6 to 11 modules per string.](images/ch07-sizing-steps.svg "Figure 7.3 · The two-sided procedure. Round the maximum down and the minimum up. Anything between them fits.")

## Common string-sizing mistakes

| Mistake | Why it's wrong | Do this instead |
|---|---|---|
| Using **Vmp** for the maximum check | Open-circuit (inverter off, or at start-up) is the highest voltage | Max check uses **cold Voc** |
| Using **Voc** for the minimum check | The inverter operates near Vmp, not Voc | Min check uses **hot Vmp** |
| **Rounding up** the maximum | 11.07 → 12 puts you over the limit | Round max **down**, min **up** |
| Coefficient in **mV/°C** treated as %/°C | Off by a factor of about 50 | Convert: (mV/°C ÷ Voc) × 100 % |
| Dropping the **minus signs** | The correction goes the wrong way | Cold (T < 25) must *raise* Voc |
| Average January low, or record low | Under- or over-estimates the voltage | ASHRAE extreme annual mean minimum (or the AHJ's value) |
| Forgetting the **600 V dwelling limit** | A 1,000 V inverter doesn't raise the 690.7 limit on a house | Use the **lowest** limit |
| Paralleling strings past the MPPT current rating | Array Isc exceeds the inverter's input rating | Check current per MPPT; use another input |
| Wrong datasheet | A different suffix means different voltage | Use the exact model and keep the sheet in the job file |

:::field What a commissioning tech checks
On a real job you verify the design with a meter. With the string isolated, measure Voc and note the module (cell) temperature with an infrared thermometer. Correct the datasheet Voc to that temperature and multiply by the number of modules. The measured value should be close, typically within a few percent. A reading roughly one module low means a module is missing or a jumper is skipped. A reading about one-third of a module low suggests a failed bypass diode. More in [Chapter 16](#/ch/ch16) and [Chapter 12](#/ch/ch12).
:::

## Check your understanding

```quiz
Q: On the coldest morning of the year, a string's open-circuit voltage will be…
- Lower than the datasheet Voc
* Higher than the datasheet Voc
- Exactly the datasheet Voc
- Zero, because modules don't work in the cold
> Voc has a negative temperature coefficient, so it rises below 25 °C. That's why the maximum-voltage check uses the coldest expected temperature.

Q: A module has Voc = 40.0 V and β = −0.30 %/°C. The lowest expected ambient is −20 °C. What is the corrected Voc?
- 34.6 V
- 40.0 V
* 45.4 V
- 52.0 V
> (T − 25) = −45. Factor = 1 + (−0.0030 × −45) = 1.135. 40.0 × 1.135 = 45.4 V.

Q: Using that 45.4 V cold Voc, how many modules can go in series on a single-family home with a 600 V inverter?
- 14
* 13
- 12
- 15
> 600 ÷ 45.4 = 13.2, rounded down to 13. Check: 13 × 45.4 = 590.2 V ≤ 600 V. 14 modules would be 635.6 V.

Q: Which temperature source does the NEC's informational note point to for the lowest expected ambient temperature?
- The all-time record low for the state
- The average January temperature
* ASHRAE extreme annual mean minimum design dry-bulb temperature
- The module's NOCT
> The informational note to 690.7 references the ASHRAE Handbook—Fundamentals. Designers use the extreme annual mean minimum design dry-bulb temperature, unless the AHJ specifies otherwise.

Q: For the minimum string length you should divide the inverter's MPPT minimum voltage by…
- The module's cold Voc, and round down
- The module's STC Voc, and round up
* The module's Vmp at the highest expected cell temperature, and round up
- The module's Isc
> The inverter operates near Vmp, and Vmp is lowest when the cells are hottest. Round up so the string stays at or above the MPPT minimum.

Q: Two strings, each with Isc = 10.3 A, are to be paralleled on one MPPT input rated 18 A maximum short-circuit current. What should you do?
- Parallel them; 10.3 A is under 18 A
* Put each string on its own MPPT input, because the combined 20.6 A exceeds the 18 A rating
- Add a module to each string to reduce the current
- Use a larger wire
> Parallel strings add current: 2 × 10.3 = 20.6 A, which exceeds the input's 18 A short-circuit rating. Adding modules in series raises voltage, not current.
```
