---
id: ch03
number: 3
part: 1
title: How a PV Cell Makes Power
lede: From sunlight to a silicon cell to a whole array, and the one curve that explains how every module behaves in the real world.
minutes: 20
nec: 690.7 (preview)
sources:
  - PVEducation | Solar radiation, the p-n junction, IV curve, fill factor | https://www.pveducation.org/pvcdrom/welcome-to-pvcdrom
  - PVEducation | Standard solar spectra (AM1.5) | https://www.pveducation.org/pvcdrom/appendices/standard-solar-spectra
  - NREL | Reference air mass 1.5 spectra (ASTM G173) | https://www.nrel.gov/grid/solar-resource/spectra-am1.5.html
  - Sandia PV Performance Modeling Collaborative | Module temperature and performance | https://pvpmc.sandia.gov/
  - NFPA 70 (NEC) 2023 | Art. 690.7 maximum PV system voltage | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
---

Before you can size a string, troubleshoot a dead array, or explain to a customer why their production drops in July, you need a working picture of what a solar cell does. You don't need the quantum physics. You need four ideas: **light is energy you can measure**, **a cell turns light into current**, **cells add up into modules, strings and arrays**, and **one curve (the IV curve) describes how they all behave**.

## Sunlight and irradiance

The sun delivers energy as light. The amount of solar power landing on a surface is called **[[irradiance]]**, measured in **watts per square meter (W/m²)**. On a clear day with the sun high and the surface pointed at it, irradiance at the ground is roughly **1,000 W/m²**. That number is so convenient it became the industry's test condition (more below). On a heavily overcast day it might be 100–200 W/m².

Two related ideas you'll meet often:

- **Irradiation** (also called insolation) is irradiance added up over time: energy per area, in **kWh/m²**. A site that receives "5 peak sun hours" per day gets 5 kWh/m² per day, the same energy as 5 hours at 1,000 W/m².
- **Angle matters.** A surface facing the sun squarely captures the most. As the sun's rays hit at a slant, the same beam spreads over more area, so irradiance on the surface falls. Tilt and orientation (azimuth) are therefore design choices; [Chapter 13](#/ch/ch13) covers site assessment and the Sun & Energy tab lets you explore it.

{{widget:sun-angle lat=35 tilt=25}}

Sunlight also passes through the atmosphere, which absorbs and scatters some of it. The path length through the air is described by **air mass (AM)**: AM1 is the sun directly overhead; **AM1.5** corresponds to a sun about 48° from overhead and is the standard spectrum used to rate modules.

## The solar cell: a p-n junction

Most modules use **crystalline silicon** cells. Silicon is a semiconductor. Manufacturers add tiny amounts of other elements (**doping**) to make two layers:

- **n-type** silicon has extra electrons (negative charge carriers).
- **p-type** silicon has "holes" (missing electrons that behave like positive carriers).

Where the two layers meet is the **[[p-n junction]]**. At the junction, a built-in electric field forms. When a photon (a particle of light) with enough energy is absorbed, it knocks an electron loose, creating an electron–hole pair. The junction's field sweeps the electron toward the n side and the hole toward the p side. Metal contacts on the front (the thin silver lines, called fingers and busbars) and back collect them. Connect an external circuit and electrons flow through it, delivering power, then return to the cell. That's a **DC current**, driven by light.

Two key facts fall out of this picture:

1. **Current is proportional to light.** Each absorbed photon can free one electron, so twice the light means about twice the current.
2. **Voltage is set mostly by the material and temperature.** A crystalline silicon cell produces about **0.6–0.7 V** open-circuit regardless of size. A bigger cell makes more *current*, not more voltage. Voltage rises only slowly with light level, but falls noticeably as the cell gets hotter.

## From cell to module to string to array

One cell's half-volt is useless on its own, so cells are combined:

- A **[[module]]** (panel) wires many cells **in series** to build up voltage, laminated behind glass with an aluminum frame and a junction box. A traditional "60-cell" module has 60 cells in series; modern **half-cut** modules have 120 half-cells (or 108, 132, 144 and so on) arranged so the module still behaves like a 60- or 72-cell module electrically.
- A **[[string]]** is several modules wired in series, positive to negative, so their voltages add.
- An **[[array]]** is all the modules feeding an inverter (or a system), made up of one or more strings.

![Diagram showing one cell at about 0.6 volts, a 60-cell module at about 37 volts, a string of 10 modules at about 370 volts, and an array of two strings](images/ch03-cell-to-array.svg "Figure 3.1 · Cell → module → string → array. Series connections add voltage; parallel connections add current. Voltages are approximate open-circuit values at STC.")

[Chapter 6](#/ch/ch06) treats series and parallel connections in detail.

## The IV curve

If you connect a module to a variable load and sweep from a short circuit to an open circuit while measuring current (I) and voltage (V), you get the **[[IV curve]]**. It's the single most useful picture in PV.

![IV curve of a 400 W module with Isc, Voc, and the maximum power point labeled, plus the power curve peaking at Pmp](images/ch03-iv-curve.svg "Figure 3.2 · IV curve (navy) and power curve (amber) of an example 400 W module at STC. The maximum power point sits at the knee of the IV curve.")

The key points:

- **[[Isc]] (short-circuit current)** — the current when the output terminals are shorted together (V = 0). It's the most current the module can produce at that light level.
- **[[Voc]] (open-circuit voltage)** — the voltage with nothing connected (I = 0). It's the highest voltage the module produces at that temperature. Voc is what you use to check the inverter's maximum voltage on a cold morning.
- **[[MPP|Maximum power point (MPP)]]** — power is P = V × I. At Isc, V = 0, so P = 0. At Voc, I = 0, so P = 0. Somewhere between, at the "knee" of the curve, power peaks. That point defines **Vmp** (voltage at maximum power), **Imp** (current at maximum power), and **Pmp** (Pmax), the rated power. Inverters use **maximum power point tracking ([[MPPT]])** to keep the array operating there as conditions change.
- **[[Fill factor]] (FF)** — how "square" the curve is: FF = Pmp ÷ (Voc × Isc). Good crystalline modules run around 0.75–0.83. A low fill factor on a field IV-curve trace can point to high series resistance (bad connections) or shunt problems (damaged cells).

### Standard test conditions

So that every manufacturer's module can be compared, ratings are measured at **[[STC]] (standard test conditions)**:

- Irradiance **1,000 W/m²**
- **Cell** temperature **25 °C** (not air temperature)
- Air mass **AM1.5** spectrum

STC is a lab condition, not a typical day. In real sunshine at 1,000 W/m², cells usually run much hotter than 25 °C. So datasheets add a second rating at a more realistic condition, **[[NMOT]]** (nominal module operating temperature) or the older **[[NOCT]]** (nominal operating cell temperature). Both are based on **800 W/m²** irradiance, 20 °C ambient air and a 1 m/s wind (NMOT is measured with the module at maximum power; NOCT was measured at open circuit). Typical values are around 41–47 °C, and the power at NMOT is often around 75% of the STC rating.

### Worked example: reading an IV curve

Our example module (the same one used in Chapter 4's datasheet walkthrough) has at STC: **Isc = 13.8 A, Voc = 37.0 V, Imp = 13.0 A, Vmp = 30.8 V**.

1. **Maximum power:** Pmp = Vmp × Imp = 30.8 V × 13.0 A = **400.4 W**. That rounds to the module's 400 W rating.
2. **Fill factor:** Voc × Isc = 37.0 × 13.8 = 510.6 W. FF = 400.4 ÷ 510.6 = **0.784**. That's typical of a good modern module.
3. **Efficiency:** the module measures 1.722 m × 1.134 m = 1.953 m². At 1,000 W/m², 1,953 W of sunlight falls on it. Efficiency = 400.4 ÷ 1,953 = **20.5%**.
4. **Ten in series:** a string of 10 has Voc = 10 × 37.0 = **370 V** and Vmp = 10 × 30.8 = **308 V** at STC; current stays 13.0 A at MPP.

## How irradiance and temperature change the curve

Real conditions move the IV curve around. Two rules cover most of it.

**Irradiance changes current.** Isc (and Imp) are almost directly proportional to irradiance. At 500 W/m² a module makes about half its STC current. Voltage drops only a little (logarithmically) as light falls. That's why a module at dawn already shows close to full voltage on your meter even though it can deliver little power.

**Temperature changes voltage.** As cell temperature rises, Voc and Vmp *fall*; as it drops, they *rise*. Datasheets give this as a **[[temperature coefficient]]**, for example −0.26 %/°C for Voc. Current rises very slightly with temperature (around +0.05 %/°C), but the voltage effect dominates, so **power falls as modules heat up** (typically −0.3 to −0.4 %/°C of Pmax for crystalline silicon).

![Two IV-curve charts: left shows curves at 1000, 800, 600, 400 and 200 W/m² with current scaling down; right shows curves at 0, 25, 50 and 75 °C with voltage shifting left as temperature rises](images/ch03-irradiance-temperature.svg "Figure 3.3 · Irradiance mostly moves the curve up and down (current); temperature mostly moves it left and right (voltage).")

### Worked example: a cold morning and a hot afternoon

Use the example module: Voc = 37.0 V, Voc coefficient = −0.26 %/°C, Isc = 13.8 A, Pmax coefficient = −0.34 %/°C.

**Cold, bright morning (cell at −10 °C):**

- Temperature difference from STC: −10 − 25 = **−35 °C**.
- Voc change: −0.26 %/°C × −35 °C = **+9.1 %**.
- Voc = 37.0 × 1.091 = **40.4 V** per module. Ten in series: **404 V**, not 370 V. This is why [Chapter 7](#/ch/ch07) corrects string voltage for the coldest expected temperature (NEC 690.7).

**Hot afternoon (cell at 65 °C, irradiance 1,000 W/m²):**

- Temperature difference: 65 − 25 = **+40 °C**.
- Power change: −0.34 %/°C × 40 °C = **−13.6 %**.
- Power ≈ 400 × 0.864 = **346 W**, before any other losses.

**Cloudy hour (600 W/m², cell at 25 °C):** Isc ≈ 13.8 × 600/1,000 = **8.3 A**, while Voc stays near 37 V (slightly less).

:::warning Voltage is highest when it's coldest
The highest voltage your system will ever see happens on the coldest, clearest morning, right as the sun hits the array. An inverter that's fine at STC voltage can be destroyed, or a code limit exceeded, on a January sunrise. Never size strings from the STC Voc alone.
:::

## Shading, bypass diodes and module types

### Why a little shade costs a lot

Cells in a module are in series, so they all carry the same current. If one cell is shaded, it can't produce the current its neighbors are pushing. Instead of generating, it becomes a load: it gets **reverse-biased**, dissipates power as heat and can form a **hot spot** that damages the cell, discolors the backsheet or, in extreme cases, cracks the glass.

**[[Bypass diode]]s** solve most of this. A module's junction box usually holds **three** bypass diodes, each across one-third of the cells (a "substring"). When a substring is shaded enough that it can't carry the string current, its diode turns on and lets current flow *around* it. The module loses that substring's voltage (about one-third of its output) but the rest keeps producing, and the shaded cells are protected.

![Module with three substrings and three bypass diodes; one cell shaded causes its substring's diode to conduct, routing current around it](images/ch03-bypass-diodes.svg "Figure 3.4 · Bypass diodes. A shaded cell in substring 2 turns on diode D2, so current bypasses that third of the module. Module voltage drops by about one-third instead of the whole module (or string) collapsing.")

Bypass diodes also create **multiple peaks** in the IV curve of a partly shaded string. A good MPPT algorithm scans to find the global peak; module-level power electronics (microinverters and DC optimizers, see [Chapter 10](#/ch/ch10)) reduce shading losses further.

:::field A failed bypass diode
A bypass diode that fails *shorted* makes a module read about one-third (or two-thirds) low on Voc. A diode that fails *open* leaves the module unprotected from hot spots. When you measure each module's Voc during troubleshooting and one reads around 24–25 V instead of 37 V, suspect a shorted bypass diode. [Chapter 12](#/ch/ch12) covers this.
:::

### Module types

| Type | What it is | Typical notes |
|---|---|---|
| **Monocrystalline silicon** | Cells cut from a single silicon crystal; uniform dark color | Dominant today; highest efficiency of mainstream silicon. Cell technologies include PERC, TOPCon and heterojunction (HJT) |
| **Polycrystalline (multicrystalline) silicon** | Cells cast from many crystals; bluish, speckled look | Lower efficiency; has largely disappeared from new installations |
| **Thin film** | A thin semiconductor layer (such as cadmium telluride, CdTe) deposited on glass | Common in some utility-scale plants; lower temperature coefficient; different voltage and handling characteristics |
| **[[Half-cut cell]]** | Standard cells cut in half, wired so each half carries half the current | Lower resistive losses, better shade tolerance; often wired as two parallel halves |
| **[[Bifacial]]** | Transparent back (glass or clear backsheet) so the rear side also produces from reflected light | Extra yield depends on ground reflectance (albedo) and mounting height; rear gain increases current, which matters for conductor sizing |

## Check your understanding

```quiz
Q: Standard test conditions (STC) specify…
- 800 W/m², 20 °C air temperature, 1 m/s wind
* 1,000 W/m², 25 °C cell temperature, AM1.5 spectrum
- 1,000 W/m², 25 °C air temperature, no wind
- 1,200 W/m², 0 °C cell temperature
> STC is 1,000 W/m² irradiance, 25 °C cell temperature and the AM1.5 spectrum. NMOT/NOCT use 800 W/m², 20 °C ambient and 1 m/s wind.

Q: Irradiance drops from 1,000 to 500 W/m². What happens to a module's short-circuit current?
* It drops to about half
- It stays the same
- It doubles
- It drops to zero
> Current is nearly proportional to irradiance.

Q: A module's Voc is 40 V at STC with a coefficient of −0.30 %/°C. What is Voc at a cell temperature of −15 °C?
- 35.2 V
- 40.0 V
* 44.8 V
- 52.0 V
> ΔT = −15 − 25 = −40 °C. Change = −0.30 × −40 = +12 %. 40 × 1.12 = 44.8 V.

Q: What does a bypass diode do when part of a module is shaded?
- Shuts off the whole string
* Routes current around the shaded substring, protecting it from hot spots
- Increases the module's voltage
- Converts DC to AC
> The diode conducts around the weak substring, sacrificing its voltage but protecting the cells and keeping the rest producing.

Q: A module has Voc = 49.5 V, Isc = 10.5 A, Vmp = 41.5 V, Imp = 9.9 A. Its fill factor is closest to…
- 0.65
* 0.79
- 0.90
- 1.00
> Pmp = 41.5 × 9.9 = 410.9 W. Voc × Isc = 519.8 W. FF = 410.9 ÷ 519.8 ≈ 0.79.
```
