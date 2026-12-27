---
id: ch06
number: 6
part: 2
title: Series vs. Parallel Strings
lede: How you wire modules together sets the voltage and current the inverter sees. Get this wrong and you can destroy equipment or start a fire.
minutes: 20
nec: 690.7 · 690.8 · 690.33
sources:
  - NFPA 70 (NEC) 2023 | Art. 690.7, 690.8, 690.33 | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - PVEducation: Bypass diodes | Hot spots and bypass diodes | https://www.pveducation.org/pvcdrom/modules-and-arrays/bypass-diodes
  - PVEducation: Mismatch effects in arrays | Series and parallel mismatch | https://www.pveducation.org/pvcdrom/modules-and-arrays/mismatch-effects-in-arrays
  - Advanced Energy: Mismatched connectors | Why cross-mated connectors fail | https://www.advancedenergy.org/news/mismatched-connectors-are-a-common-cause-of-safety-and-reliability-issues-in-solar-installations
  - NABCEP PV Associate Job Task Analysis | Domain: system design and components | https://www.nabcep.org/certification/pv-associate/
---

In [Chapter 5](#/ch/ch05) you learned that sources in **series** add their voltages and sources in **parallel** add their currents. Now we apply that to real PV modules. Every residential array is built from these two connections, and the result decides whether the system works, how much it produces, and whether it stays inside the voltage and current limits of the inverter and the wiring.

## Reading a module datasheet

All string math starts with the module's **datasheet**, the manufacturer's specification sheet. (Chapter 4 introduced datasheets; here we pull out the numbers that matter for wiring.) The electrical ratings are given at **[[STC]] (Standard Test Conditions)**: 1,000 W/m² irradiance, 25 °C *cell* temperature, and an air mass of 1.5. Real roofs are rarely at STC, which is why [Chapter 7](#/ch/ch07) corrects these values for temperature.

We'll use this example module through Chapters 6–8. It's typical of a 72-cell (or 144 half-cell) residential or light-commercial module.

| Datasheet value | Symbol | Example module | What it's used for |
|---|---|---|---|
| Maximum power | Pmax | 400 W | System size, production |
| Open-circuit voltage | [[Voc]] | 49.5 V | **Maximum** string voltage (cold) |
| Maximum-power voltage | [[Vmp]] | 41.0 V | Operating voltage; **minimum** string length (hot) |
| Short-circuit current | [[Isc]] | 10.3 A | Conductor and fuse sizing (690.8) |
| Maximum-power current | [[Imp]] | 9.76 A | Operating current, voltage drop |
| Temp. coefficient of Voc | β(Voc) | −0.27 %/°C | Cold-weather voltage rise |
| Temp. coefficient of Pmax | γ(Pmax) | −0.35 %/°C | Hot-weather power and voltage loss |
| Temp. coefficient of Isc | α(Isc) | +0.048 %/°C | Small current rise when hot |
| Maximum system voltage | | 1000 V (UL) | Module insulation limit |
| Maximum series fuse rating | | 20 A | Fusing requirement (690.9) |

Two quick checks build intuition. Vmp × Imp = 41.0 × 9.76 ≈ 400 W, which matches Pmax. Voc is always a bit higher than Vmp, and Isc a bit higher than Imp.

:::tip Use the actual datasheet, every time
Two modules with the same wattage can have very different voltages. A 400 W module might be 37 V or 49 V open-circuit depending on cell count and technology. Always pull the numbers from the datasheet of the *exact model* being installed, including any letter suffix, and keep a copy with the job file. Inspectors will ask for it.
:::

## Series: voltage adds, current stays the same

When you connect the **positive** lead of one module to the **negative** lead of the next, you build a **[[String|string]]**. Each module's voltage stacks on top of the last. The current through the whole string is still limited to what one module produces.

![Five dark-blue modules in a row, each labeled Voc 49.5 V. Amber jumpers connect each module's negative terminal to the next module's positive. A red home run leaves module 1's positive and a black home run leaves module 5's negative, both going to an inverter. Summary boxes: string Voc 5 × 49.5 = 247.5 V, string Isc 10.3 A, power about 2,000 W.](images/ch06-series-string.svg "Figure 6.1 · A five-module series string. Each amber jumper runs from one module's − to the next module's +. The two open ends become the string's home run to the inverter.")

For **N** identical modules in series:

- **String Voc = N × module Voc**
- **String Vmp = N × module Vmp**
- **String Isc = module Isc**, and **string Imp = module Imp**
- **String power ≈ N × module Pmax**

In the field, the two open ends of a string are its **home run**: the conductors that carry the string's power to a combiner, junction box or inverter. Module leads end in MC4-style connectors whose genders are arranged so that one module's + lead mates with its neighbor's − lead. A series "jumper" is simply those two leads plugged together.

:::danger DC can't be switched off at the module
A string makes voltage whenever light hits it, including on overcast days and at dawn. Ten of our example modules in series reach about **495 V open-circuit**, and more on a cold morning. Never connect or disconnect an [[MC4]] connector under load. Open the circuit at a rated disconnect first, verify with a meter, and treat every conductor as live until you've tested it. Work on energized PV only under qualified supervision.
:::

:::code NEC 690.33 · Connectors
Mating connectors must be the identical type and brand, or else listed and identified as intermatable per the manufacturer's instructions (2023 wording). The 2026 edition tightens the documentation requirement. "MC4-compatible" from another brand is **not** automatically acceptable. Cross-mated connectors are a well-documented cause of overheating and fires.
:::

## Parallel: current adds, voltage stays the same

Connect the positives together and the negatives together, and the voltage stays at one string's value while the **currents add**. This is how you combine several strings on a single inverter input.

![Two rows of three modules, each row a series string. The positive home runs from both strings join at a red dot, and the negatives join at a black dot, before going to one inverter MPPT input. A side panel shows each string at 148.5 V and 10.3 A, and the parallel combination at 148.5 V and 20.6 A.](images/ch06-parallel-strings.svg "Figure 6.2 · Two strings in parallel. Voltage is set by the number of modules in each string. Current is the sum of the strings.")

For **S** identical strings in parallel:

- **Array voltage = one string's voltage** (Voc, Vmp)
- **Array current = S × string current** (Isc, Imp)
- **Array power ≈ S × string power**

Parallel connections happen in a few places. Small systems use **branch connectors** (Y-connectors) in the array. Larger systems use a **[[Combiner box|combiner box]]** with a fuse per string. Many inverters have several terminal pairs that are paralleled internally on the same MPPT input.

### Series-parallel arrays

Most string-inverter systems are **series-parallel**: several strings of equal length, paralleled at a combiner or inverter input.

![Three strings of 10 modules each, every string at Voc 495 V and Isc 10.3 A. Each string's positive passes through a fuse in a combiner box to a positive bus, and the negatives land on a negative bus. The combined output passes through a DC disconnect to the inverter. Totals: 495 V, 30.9 A, about 12 kW.](images/ch06-array-combiner.svg "Figure 6.3 · A series-parallel array. Three 10-module strings are combined in parallel. Voltage stays at one string's value (495 V Voc) and current triples (30.9 A Isc). With three or more strings in parallel, fuses are usually required (Chapter 8).")

:::note Worked example: an 8 kW series-parallel array
**Design:** 20 example modules as **2 strings × 10 modules**, both strings on one inverter MPPT input. Values at STC.

1. String Voc = 10 × 49.5 V = **495 V**
2. String Vmp = 10 × 41.0 V = **410 V**
3. String Isc = **10.3 A**, string Imp = **9.76 A**
4. Array (2 in parallel): Voc = **495 V**, Isc = 2 × 10.3 = **20.6 A**, Imp = 2 × 9.76 = **19.52 A**
5. Array power at STC = 410 V × 19.52 A ≈ **8,003 W** ≈ 20 × 400 W ✓

These are **STC** values. On a cold morning Voc will be *higher* than 495 V ([Chapter 7](#/ch/ch07)), and the NEC requires current to be multiplied by 125 % for sizing ([Chapter 8](#/ch/ch08)).
:::

Try other combinations. Change the modules per string and the number of strings, and watch which values move:

{{widget:series-parallel voc=49.5 isc=10.3 n=10 strings=2}}

## Mismatch: why strings into one MPPT must match

Every inverter input has a **[[MPPT]] (maximum power point tracker)**. It is a control circuit that keeps adjusting the operating voltage to find the point on the array's current-voltage curve that gives the most power. An MPPT can choose **only one voltage** for everything connected to it. That's the root of most mismatch problems.

### Series mismatch: the weakest module sets the current

All modules in a series string carry the **same current**. If one module produces less current, because it's shaded, dirty, cracked, or facing a different direction, it drags down the current of the whole string. The good modules can't push more current through the weak one than it can pass (bypass diodes, below, limit the damage). That's why:

- All modules in a string should be the **same model** (same Imp).
- All modules in a string should face the **same direction and tilt**, so they get the same sunlight.

### Parallel mismatch: strings must share one voltage

Strings in parallel are forced to the **same voltage**. If one string has 10 modules and another has 9, their maximum-power voltages differ:

- 10-module string Vmp = 10 × 41.0 = **410 V**
- 9-module string Vmp = 9 × 41.0 = **369 V**

The MPPT has to pick one voltage between them, so **neither string operates at its own maximum power point**, and energy is lost every sunny hour for the life of the system. Worse, at open circuit (for example, when the inverter is off), current can circulate from the higher-voltage string back into the lower one. So the rules are:

- Strings paralleled on one MPPT must have the **same number of modules** of the **same model**.
- Strings on **different MPPT inputs** can differ in length and orientation. That's exactly what multiple MPPTs are for: one input for the south roof, another for the west roof.

:::field The 9-and-10 mistake
A common rookie error is running out of space for the last module and quietly ending up with one 10-module string and one 9-module string on the same input. It will "work": the inverter turns on and makes power. But it underproduces, and an inspector or commissioning tech checking string Voc will catch it. Measure and record each string's Voc before you connect it. Matched strings on the same input should read within a few volts of each other under the same conditions ([Chapter 16](#/ch/ch16)).
:::

## Shading and bypass diodes

A crystalline module is itself a series string of cells, typically 60 or 72 cells (or 120/144 half-cells). Shade on just one cell limits the current of that whole series group. Worse, the other cells try to force current through the shaded cell, driving it into **reverse bias** so that it *consumes* power and heats up. This is a **hot spot**, which can scorch the backsheet and permanently damage the module.

To prevent this, manufacturers install **[[Bypass diode|bypass diodes]]** in the junction box, usually **three per module**, each across one-third of the cells (a *substring*). A diode is a one-way valve for current. In normal operation it is reverse-biased and does nothing. When its substring is shaded and can't carry the string current, the diode turns on and the current flows *around* that substring.

![Left: a module grid divided into three substrings, with a shadow over cells in substring 2. Below it, a junction box shows three diodes, with the middle one highlighted amber as conducting. Right: a power-versus-voltage curve. The unshaded curve has a single peak. The partly shaded curve has a global peak at lower voltage and a smaller local peak at higher voltage.](images/ch06-bypass-diodes.svg "Figure 6.4 · Bypass diodes. With substring 2 shaded, diode D2 conducts and the module loses about one-third of its voltage instead of all of its current. The string's power curve develops two peaks, and the MPPT must find the higher (global) one.")

What this means for you:

- **Shade costs more than its area.** A shadow over a few cells can switch off a third of a module, or more if it crosses substrings.
- **Multiple peaks.** A partly shaded string's power curve can have more than one hump. Modern MPPTs periodically sweep the curve to find the global peak, but energy is still lost.
- **A failed diode** (often shorted) makes a module read about one-third low on Voc. That's a classic troubleshooting find ([Chapter 12](#/ch/ch12)).
- **Design avoids shade first.** A site assessment ([Chapter 13](#/ch/ch13)) that keeps modules out of chimney, vent and tree shadows is worth more than any electronics.

## MLPE: microinverters and optimizers in brief

**[[MLPE]] (module-level power electronics)** puts electronics at each module, which changes the series/parallel picture. The details, and their role in rapid shutdown (NEC 690.12), are in [Chapter 10](#/ch/ch10).

| | String inverter | DC optimizers + string inverter | Microinverters |
|---|---|---|---|
| Where DC → AC happens | One central inverter | One central inverter | At each module |
| MPPT | Per input (string) | **Per module** | **Per module** |
| Roof wiring | High-voltage DC strings | DC strings, but each module regulated | **AC** branch circuits (parallel) |
| Shading/mismatch impact | Whole string affected | Mostly limited to the shaded module | Limited to the shaded module |
| String length rules | Chapter 7 temperature math | Set by the optimizer/inverter maker (often wider) | Not applicable (branch limits instead) |

- A **[[Power optimizer|DC optimizer]]** is a DC-to-DC converter on each module. It tracks that module's maximum power point and adjusts its output so a weak module doesn't drag down the rest. Optimizers are still wired in series, but string limits come from the optimizer and inverter manufacturer's design rules.
- A **[[Microinverter|microinverter]]** converts each module (or pair of modules) to 240 V AC right at the array. Microinverters connect in **parallel** on an AC trunk cable, so there's no high-voltage DC string, and the limit is the number of units per AC branch circuit.

MLPE costs more per watt and adds components on the roof, but it shrinks mismatch losses on complex or partly shaded roofs and simplifies rapid-shutdown compliance. Strings with no MLPE remain common on simple, unshaded roofs and on commercial projects.

## Check your understanding

```quiz
Q: Twelve example modules (Voc 49.5 V, Isc 10.3 A) are wired in series. What is the string's Voc and Isc at STC?
- 49.5 V and 123.6 A
* 594 V and 10.3 A
- 594 V and 123.6 A
- 49.5 V and 10.3 A
> Series: voltages add (12 × 49.5 = 594 V) and current stays at one module's Isc (10.3 A). On a cold day 594 V will rise above 600 V. Chapter 7 shows why that matters.

Q: Three identical strings, each Isc 10.3 A and Voc 495 V, are paralleled in a combiner. What does the combiner output see?
- 1,485 V and 10.3 A
- 495 V and 10.3 A
* 495 V and 30.9 A
- 1,485 V and 30.9 A
> Parallel: voltage stays at one string's value, and currents add (3 × 10.3 = 30.9 A).

Q: Why shouldn't a 9-module string and a 10-module string be paralleled on the same MPPT input?
- The inverter can't accept two strings
* Parallel strings are forced to one voltage, so neither string can operate at its own maximum power point
- The currents would add to more than the module's Isc
- It's fine as long as both strings face south
> The MPPT can only select one voltage. With Vmp of 369 V vs. 410 V, a compromise voltage wastes energy from both strings for the life of the system.

Q: A module's middle bypass diode turns on because a vent pipe shades part of that substring. Roughly what happens to that module's output?
- It drops to zero and the whole string stops
* It loses about one-third of its voltage while the string current keeps flowing
- Its current doubles to make up for the shade
- Nothing; bypass diodes only work at night
> The diode carries the string current around the shaded third of the cells, so the module loses roughly a third of its voltage and power. Without the diode, the shaded cells would hot-spot.

Q: Which arrangement allows two roof faces (south and west) to be used most effectively with one string inverter?
- Mix south and west modules in the same series string
- Parallel a south string and a west string of different lengths on one MPPT
* Put the south string on one MPPT input and the west string on a separate MPPT input
- Use the west modules as spares
> Separate MPPT inputs let each string run at its own maximum power point. Mixing orientations in one series string forces the whole string down to the current of the less-sunny modules.
```
