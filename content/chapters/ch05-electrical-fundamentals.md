---
id: ch05
number: 5
part: 2
title: Volts, Amps, Ohms & Watts
lede: Every string calculation, wire size and safety rule in the rest of this book is built on four quantities and two simple formulas. Learn them well once and the electrical side stops being mysterious.
minutes: 22
nec: Ch. 9 Table 8 · 110.3(B)
sources:
  - PVEducation: Basic electricity and circuits | Voltage, current, power | https://www.pveducation.org/pvcdrom/introduction/introduction
  - NIST SI Units and prefixes | Official SI prefixes | https://www.nist.gov/pml/owm/metric-si-prefixes
  - U.S. EIA: Electricity explained | Volts, watts and kilowatt-hours | https://www.eia.gov/energyexplained/electricity/measuring-electricity.php
  - NFPA 70 (NEC) 2023 | Chapter 9 Table 8 conductor properties | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - Fluke: ABCs of multimeter safety | CAT ratings, IEC 61010 | https://www.fluke.com/en-us/learn/blog/safety/multimeter-safety
  - OSHA 1910.333 | Selection and use of work practices | https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333
---

A PV system is an electrical machine with no moving parts. Sunlight goes in, electrical energy comes out, and everything between the module and the meter is about moving that energy safely: not too much voltage for the equipment, not too much current for the wire, not too much heat anywhere. Before you can size a string ([Chapter 7](#/ch/ch07)) or pick a conductor ([Chapter 8](#/ch/ch08)), you need a solid feel for four quantities: **voltage, current, resistance and power**. That feel has to work in your head, on a roof, with no calculator.

This chapter is the foundation for the rest of Part 2. Take it slowly, work every example yourself, and come back to it whenever a later calculation feels like magic.

## The four quantities (and the water-pipe picture)

Electricity is the movement of electric charge, mostly electrons drifting through metal. You can't see it, so installers and teachers lean on an analogy: **water in a pipe**. It isn't perfect, but it gets you remarkably far.

![Side-by-side drawing: a water tank feeding a pipe loop with a narrow section, next to an electric circuit with a source, a load and copper wires. Tank height maps to voltage, water flow to current, and the narrow pipe to resistance.](images/ch05-water-analogy.svg "Figure 5.1 · The water-pipe analogy. Pressure pushes water through a pipe, and a narrow section limits the flow. In a circuit, voltage pushes current through conductors, and resistance limits it.")

### Voltage (V): the push

[[Voltage]] is the electrical "pressure" difference between two points. It's what pushes charge through a circuit. It is measured in **volts (V)**. Voltage is always measured *between* two points. A single wire doesn't "have" a voltage by itself, only a voltage relative to something else (the other conductor, or ground). That's why a meter has two leads.

- A single crystalline-silicon PV cell produces roughly 0.6–0.7 V open-circuit.
- A typical 60- or 72-cell module produces roughly 40–50 V open-circuit.
- A residential string of 10–13 modules can exceed **500 V DC**. That is lethal.

### Current (I): the flow

[[Current]] is the rate at which charge flows past a point, measured in **amperes (amps, A)**. The symbol is **I** (from the French *intensité*). In the water picture it's gallons per minute. Current only flows when there is a complete loop, a *closed circuit*. Open the loop anywhere (a disconnect, an unplugged connector, a broken wire) and current stops, but **voltage can still be present** across the gap.

### Resistance (R): the restriction

[[Resistance]] is how strongly a material opposes current, measured in **ohms (Ω)**. A long, thin wire has more resistance than a short, thick one, just as a long, narrow hose delivers less water than a short fire hose. Copper and aluminum have low resistance. Rubber, glass, dry wood and plastic have very high resistance.

### Power (P): the rate of doing work

[[Power]] is how fast energy is delivered or used, measured in **watts (W)**. A 400 W module produces 400 W of power *at standard test conditions* (more on that in [Chapter 6](#/ch/ch06)). Power is the product of push and flow:

**P = V × I** (watts = volts × amps)

### Energy (Wh, kWh): power over time

This is the most common beginner mix-up, and customers make it too. **Power is a rate. Energy is an amount.** [[Energy]] is power multiplied by time, measured in **watt-hours (Wh)** or **kilowatt-hours ([[kWh]])**.

- A 1,000 W (1 kW) heater running for 1 hour uses **1 kWh**.
- A 100 W bulb running for 10 hours also uses **1 kWh**.
- A utility bills you for kWh (energy), not kW (power).

Think of speed versus distance. Watts are like miles per hour, and watt-hours are like miles. A PV system's **size** is stated in kW (its power rating). Its **production** is stated in kWh per day, month or year.

:::note Worked example: from watts to kilowatt-hours
A 400 W module receives the equivalent of **5 peak sun hours** in a day (5 hours at 1,000 W/m², the standard test irradiance). Ignoring losses:

Energy = power × time = 0.400 kW × 5 h = **2.0 kWh per day**.

Twenty such modules (an 8 kW system) would produce about 20 × 2.0 = **40 kWh/day** before losses. Real systems lose roughly 10–20 % to heat, wiring, inverter conversion and soiling. You'll model that properly on the [Sun & Energy](#/sun) tab.
:::

### Units and prefixes

Solar work spans tiny and huge numbers: milliamps on a meter, megawatt-hours on a utility-scale plant. The SI prefixes are the same everywhere:

| Prefix | Symbol | Multiplier | Solar example |
|---|---|---|---|
| milli | m | ÷ 1,000 (10⁻³) | 250 mA leakage current |
| (none) | | × 1 | 9.8 A module current |
| kilo | k | × 1,000 (10³) | 7.6 kW inverter, 1,200 kWh/month |
| mega | M | × 1,000,000 (10⁶) | 5 MW solar farm, 1 MΩ insulation test reading |
| giga | G | × 10⁹ | GWh of annual output from a large plant |

Lowercase **m** is milli and uppercase **M** is mega, a factor of a billion apart. When you write numbers on a plan or a commissioning sheet, the case of the letter matters.

## Ohm's law and the power formula

In 1827 Georg Ohm showed that, for most conductors, current is proportional to voltage. This is [[Ohm's law]]:

**V = I × R** (volts = amps × ohms)

Rearrange it to find whichever value you're missing:

- **I = V ÷ R**: more push or less restriction gives more flow.
- **R = V ÷ I**

Combine Ohm's law with **P = V × I** and you get the formulas in the wheel below. Two of them matter most in solar work:

- **P = I² × R**: the heat produced in a wire. This is why current, not voltage, is what melts conductors.
- **P = V² ÷ R**

![Circular formula wheel divided into four colored quadrants labeled R, P, I and V around a central circle. Each quadrant holds three formulas for that quantity, such as P equals V times I, I squared times R, and V squared divided by R.](images/ch05-ohms-wheel.svg "Figure 5.2 · The Ohm's-law and power wheel. Choose the quantity you need from the center, then the formula in that slice that uses the two values you already know.")

:::note Worked example: Ohm's law step by step
**A 240 V water-heater element measures 9.6 Ω. How much current does it draw, and what is its power?**

1. Known: V = 240 V, R = 9.6 Ω. Want: I and P.
2. I = V ÷ R = 240 ÷ 9.6 = **25 A**.
3. P = V × I = 240 × 25 = **6,000 W** (6 kW).
4. Check with another formula: P = V² ÷ R = 57,600 ÷ 9.6 = 6,000 W ✓.

If you used it for 2 hours, the element would consume 6 kW × 2 h = **12 kWh**.
:::

Try it yourself. Enter any two values and the calculator solves the other two:

{{widget:ohms-law}}

:::tip Sanity-check every answer
Before you trust a result, ask whether it is roughly the right size. A home circuit at 240 V drawing 25 A is plausible. A module producing 400 A is not. Most field mistakes come from a misplaced decimal or a milli/mega mix-up, not from the formula.
:::

## DC vs. AC

Two kinds of electricity meet in every grid-tied PV system.

**[[DC|Direct current (DC)]]** flows in one direction at a steady voltage. PV modules and batteries produce DC. The positive conductor stays positive.

**[[AC|Alternating current (AC)]]** reverses direction many times a second. The voltage swings smoothly positive, through zero, negative and back, following a **sine wave**. North American utilities use **60 hertz (Hz)**, which means 60 complete cycles per second, so one cycle lasts 1/60 s ≈ 16.7 ms. Much of the rest of the world uses 50 Hz.

The **inverter**'s main job is to convert the array's DC into AC that is synchronized with the grid. That conversion is covered in [Chapter 10](#/ch/ch10).

![Graph of voltage versus time over two cycles. A navy sine wave peaks at plus and minus 170 volts. A dashed amber horizontal line at plus 120 volts represents DC. A note explains that 120 V DC and 120 V RMS AC heat a resistor equally.](images/ch05-dc-vs-ac.svg "Figure 5.3 · DC versus AC. A 120 V household circuit actually swings between about +170 V and −170 V. The 120 V figure is its RMS value: the DC voltage that would deliver the same heating power.")

### RMS: why "120 V" peaks at 170 V

If AC voltage is constantly changing, what does "120 volts" mean? It is the [[RMS]] (root-mean-square) value: the DC voltage that would produce the **same heating** in a resistor. For a pure sine wave:

**V_peak = V_RMS × √2 ≈ V_RMS × 1.414**

So a 120 V outlet peaks at 120 × 1.414 ≈ **170 V**, and a 240 V circuit peaks at about **339 V**. Meters, nameplates and the NEC all use RMS values for AC unless they say otherwise. (Cheap "average-responding" meters can misread distorted waveforms. A **true-RMS** meter is the professional choice.)

### Residential service: 120/240 V split-phase

Most U.S. homes receive **120/240 V single-phase, three-wire** service, often called **[[Split-phase|split-phase]]**. The utility transformer's secondary winding has a center tap. That tap becomes the grounded **[[Neutral|neutral]]** conductor (white), and the two ends become two ungrounded "hot" legs, **L1** and **L2** (commonly black and red).

![Diagram of a utility transformer whose center-tapped secondary feeds three conductors: L1 black, neutral white and L2 red. Brackets show 120 V from L1 to neutral, 120 V from L2 to neutral, and 240 V from L1 to L2. The neutral is grounded at the service.](images/ch05-split-phase.svg "Figure 5.4 · Split-phase service. Each hot leg is 120 V to neutral. Because the two legs are opposite each other, the voltage between them is 240 V. Most residential grid-tied inverters connect L1–L2 at 240 V.")

- L1 to N = 120 V, L2 to N = 120 V. Lights and receptacles use these.
- L1 to L2 = **240 V**. Dryers, ranges, heat pumps and most residential PV inverters use this.

### Three-phase: a first look

Commercial buildings usually have **[[Three-phase|three-phase]]** service: three hot conductors whose sine waves are spaced 120° apart. This delivers smoother, more efficient power for motors and large loads. Two common systems:

- **208Y/120 V**: 120 V from any phase to neutral, and 120 × √3 ≈ **208 V** between any two phases (small commercial buildings, apartment buildings).
- **480Y/277 V**: 277 V phase-to-neutral, 277 × √3 ≈ **480 V** phase-to-phase (larger commercial and industrial sites, and many commercial PV inverters).

The √3 (≈ 1.732) factor comes from the 120° spacing. As a residential installer you'll see this mostly on commercial jobs. Just remember that an inverter rated "208 V" **will not** work on a 240 V split-phase service, and vice versa. Match the inverter's AC rating to the service.

## Series and parallel circuits, and Kirchhoff's laws

There are only two basic ways to connect parts of a circuit, and PV strings use both.

![Two circuits side by side, each powered by a 12 V source with a 4 ohm and a 6 ohm resistor. Left, in series: one loop, 1.2 A everywhere, 4.8 V and 7.2 V drops adding to 12 V. Right, in parallel: each branch sees 12 V, with 3 A and 2 A adding to 5 A total.](images/ch05-series-parallel-circuits.svg "Figure 5.5 · Series versus parallel. In series the same current flows through everything and the voltages add. In parallel every branch sees the same voltage and the currents add.")

### Series: one path

In a [[Series circuit|series circuit]] the parts sit end to end, so there is only one path for current.

- **Current is the same** through every part.
- **Resistances add:** R_total = R₁ + R₂ + …
- **Voltages across the parts add** up to the source voltage.

For **sources** in series (batteries, PV modules), **voltages add** and the current stays the same. Connect ten 49.5 V modules in series and the string's open-circuit voltage is 495 V. This is the basis of the string sizing in [Chapter 7](#/ch/ch07).

### Parallel: several paths

In a [[Parallel circuit|parallel circuit]] every part connects across the same two points.

- **Voltage is the same** across every branch.
- **Branch currents add** to the total.
- Total resistance is *less* than the smallest branch: 1/R_total = 1/R₁ + 1/R₂ + …, or for two branches (R₁ × R₂) ÷ (R₁ + R₂).

For **sources** in parallel, **currents add** and the voltage stays the same. This only works safely when the voltages match. Two strings of different lengths in parallel fight each other, as [Chapter 6](#/ch/ch06) explains.

:::note Worked example: series vs. parallel (Figure 5.5)
**Series:** R_total = 4 + 6 = 10 Ω. I = 12 ÷ 10 = **1.2 A**. Drops: 1.2 × 4 = 4.8 V and 1.2 × 6 = 7.2 V. 4.8 + 7.2 = 12 V ✓.

**Parallel:** I₁ = 12 ÷ 4 = 3 A, I₂ = 12 ÷ 6 = 2 A, total **5 A**. R_total = (4 × 6) ÷ (4 + 6) = **2.4 Ω**, and 12 ÷ 2.4 = 5 A ✓.
:::

### Kirchhoff's two laws in plain language

Gustav [[Kirchhoff's laws|Kirchhoff]] stated two rules that are really just bookkeeping:

1. **Current law (KCL): what flows in must flow out.** At any junction, the current entering equals the current leaving. Two strings of 10 A each joining at a combiner send 20 A down the output conductor. Nothing is lost or created.
2. **Voltage law (KVL): around any closed loop, the voltage rises equal the voltage drops.** In the series circuit above, the 12 V source equals 4.8 V + 7.2 V. On a real job, KVL is why the voltage at the end of a long wire run is lower than at the start: some of the voltage "drops" across the wire itself.

## Conductors, insulators and why heat matters

A **[[Conductor|conductor]]** lets current flow easily. Copper is the standard, and aluminum is used for larger feeders. An **[[Insulator|insulator]]** resists current almost completely: the PVC, XLPE or rubber jacket on a wire, the glass on a module, the plastic body of an MC4 connector. Every safe installation is conductors where you want current and insulation everywhere else.

No real conductor is perfect. A wire's resistance depends on:

- **Material:** aluminum has about 1.6 times the resistance of copper for the same size.
- **Cross-sectional area:** a bigger wire has less resistance. In the U.S. sizes use [[AWG]] (American Wire Gauge), where *smaller numbers mean bigger wire*: 6 AWG is thicker than 10 AWG.
- **Length:** double the length and you double the resistance.
- **Temperature:** copper's resistance rises as it gets hotter.

NEC Chapter 9, Table 8 lists DC resistance per 1,000 ft at 75 °C. For example, stranded uncoated copper is about **1.24 Ω per 1,000 ft for 10 AWG** and **1.98 Ω for 12 AWG**.

### I²R: the heat that ruins wire

Whenever current flows through resistance, energy turns into heat: **P = I² × R**. Because current is *squared*, doubling the current **quadruples** the heat. This one fact explains most of [Chapter 8](#/ch/ch08):

- Every wire has an **ampacity**, the current it can carry continuously without its insulation overheating.
- Hot environments (rooftops, attics) and bundled wires shed heat poorly, so the allowable current must be reduced.
- Loose or corroded connections have high resistance, so they get hot even at normal current. Poorly made or mismatched connections are a well-documented cause of PV system fires.

:::note Worked example: heat and voltage drop in a wire run
A 10 AWG copper circuit runs **100 ft** from the array to the inverter. Current goes out and back, so the conductor length is 200 ft.

1. R = 1.24 Ω/1,000 ft × 200 ft = **0.248 Ω**
2. At **10 A**: heat P = I²R = 10² × 0.248 = **24.8 W**, and voltage drop V = IR = 10 × 0.248 = **2.48 V**.
3. At **20 A** in the same wire: P = 20² × 0.248 = **99.2 W**. Twice the current gives four times the heat.

On a 400 V string, 2.48 V is only 0.6 % of [[Voltage drop|voltage drop]]. The same wire on a 24 V battery circuit would lose over 10 %. This is a big reason PV systems run strings at high voltage: for the same power, higher voltage means lower current and far lower I²R loss.
:::

:::danger High voltage is the price of low current
Running strings at 300–600 V DC keeps wire losses low, but it puts lethal voltage on the roof whenever the sun is up. DC also sustains arcs more readily than AC, because it has no zero-crossing to help extinguish them. Treat every PV conductor as energized, and follow the lockout, testing and PPE practices in [Chapter 2](#/ch/ch02) under qualified supervision.
:::

## Measuring safely with a multimeter

A [[Multimeter|digital multimeter (DMM)]] and a **[[Clamp meter|clamp meter]]** are your primary diagnostic tools. Used wrong, they can also be the cause of an arc-flash injury. Learn these habits now, and practice them only under a qualified supervisor.

### Choose the right meter

- **[[CAT rating|CAT rating]] and voltage.** Meters are rated by measurement category under IEC 61010-1 (CAT II, III, IV) and by maximum voltage. For PV work choose a meter rated at least **CAT III 1000 V** (many pros carry CAT III 1000 V / CAT IV 600 V), and make sure its **DC** voltage rating exceeds the highest string voltage you could see.
- **DC-capable clamp.** Many inexpensive clamp meters measure only AC current. To clamp a PV string you need a **DC (Hall-effect) clamp meter**.
- **True-RMS** for accurate AC readings on inverter outputs.
- **Test leads** with shrouded plugs, finger guards and the same CAT rating as the meter. Inspect them for cracks before every use.

### Measuring voltage

Voltage is measured **across** two points, in parallel with whatever you're testing.

1. Leads in **COM** (black) and **V** (red). Select **DC V** (V with a straight line) or **AC V** (V with a ~).
2. **Live-dead-live:** verify the meter on a known live source, take your measurement, then verify again on the known source. A meter that silently failed reads "0 V" on a live circuit.
3. Touch the probes to the two points, positive to red. A reversed reading shows a minus sign, which is a handy polarity check on PV strings.

### Measuring current

Current is measured **through** the circuit, and the safest way by far is with a **clamp meter**: close the jaws around **one** conductor only. Clamping both the positive and negative conductors together reads zero, because their fields cancel.

The alternative, breaking the circuit and putting the meter's **A** jack in series, is rarely appropriate on PV systems. It means making and breaking connections under load, and most meters' amp inputs are fused at only 10 A.

:::danger Never put the meter in amps mode across a voltage
In the **A** or **mA** jack, a meter is nearly a dead short. Touching those leads across a 240 V circuit or a 400 V string creates a short circuit through the meter. That can blow the fuse, or if the fuse isn't rated for the energy available, cause an arc flash in your hands. Always check jack and dial position before you touch a probe, and return the red lead to the **V** jack when you're done.
:::

:::field Habits of a careful technician
Experienced installers narrate their meter checks out loud: "DC volts, COM and V, verified on my reference, measuring string 2 positive to negative." It sounds silly until the day it catches a lead left in the amps jack. You'll use these measurements constantly in commissioning ([Chapter 16](#/ch/ch16)) and troubleshooting ([Chapter 12](#/ch/ch12)).
:::

## Check your understanding

```quiz
Q: A customer asks why their 8 kW system made 1,100 kWh last month. Which statement correctly separates power and energy?
- kW and kWh are the same thing written two ways
* 8 kW is the system's power rating (a rate); 1,100 kWh is the energy produced over the month
- kWh measures voltage and kW measures current
- The system should have produced 8 kWh per month
> Power (kW) is a rate, like miles per hour. Energy (kWh) is power multiplied by time, like miles driven. Utilities bill for kWh.

Q: Using Ohm's law, what current flows through a 20 Ω resistor connected to 240 V?
- 4,800 A
- 0.083 A
* 12 A
- 260 A
> I = V ÷ R = 240 ÷ 20 = 12 A. (Power would be 240 × 12 = 2,880 W.)

Q: If the current in a conductor doubles, the heat produced in that conductor (I²R)…
- Stays the same
- Doubles
* Quadruples
- Halves
> Heat is proportional to the square of current: (2I)² = 4I². That's why ampacity limits exist and why loose, high-resistance connections overheat.

Q: Ten identical modules, each 49.5 V open-circuit and 10.3 A short-circuit, are wired in series. What are the string's Voc and Isc?
* 495 V and 10.3 A
- 49.5 V and 103 A
- 495 V and 103 A
- 49.5 V and 10.3 A
> In series, voltages add (10 × 49.5 = 495 V) and the current stays the same as one module (10.3 A).

Q: A standard 120 V AC household circuit actually reaches a peak voltage of about…
- 85 V
- 120 V
* 170 V
- 240 V
> 120 V is the RMS value. For a sine wave, peak = RMS × √2 ≈ 120 × 1.414 ≈ 170 V.

Q: To measure the current in one PV string conductor, the safest method is to…
- Put the meter's leads in the A jack and touch them across the string's + and −
* Use a DC-rated clamp meter around one conductor only
- Clamp the positive and negative conductors together
- Use an AC-only clamp meter
> A DC (Hall-effect) clamp around a single conductor measures current without breaking the circuit. Clamping both conductors reads zero, and putting the A jack across a voltage creates a short circuit.
```
