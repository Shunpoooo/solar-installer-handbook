---
id: ch10
number: 10
part: 2
title: Inverters, MLPE & Rapid Shutdown
lede: The inverter is the brain of a PV system. Learn the main types, how to read a datasheet, how DC/AC ratio and clipping work, and how rapid shutdown keeps firefighters safe on the roof.
minutes: 26
nec: 690.12 · 690.13 · 690.15 · 705 · UL 1741 · IEEE 1547
sources:
  - NFPA 70 (NEC) 2023 | 690.12 rapid shutdown, 690.13 and 690.15 disconnecting means | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - IAEI Magazine: NEC rapid shutdown requirements and UL 3741 | Array boundary, 80 V, PVHCS | https://iaeimagazine.org/electrical-fundamentals/nec-rapid-shutdown-requirements-and-ul-3741/
  - IAEI Magazine: Sleeker, Clearer, More Understandable PV in the 2017 NEC, Part 2 | 2014→2017 rapid shutdown changes | https://iaeimagazine.org/columns/photovoltaic/sleeker-clearer-more-understandable-pv-in-the-2017-nec-part-2/
  - IAEI Magazine: Rapid Shutdown of PV Systems (2015) | 2014 NEC 10 ft / 5 ft / 30 V / 240 VA | https://iaeimagazine.org/2015/januaryfebruary-2015/rapid-shutdown-of-pv-systems/
  - Mike Holt: 2020 NEC 690.12 (PDF) | 1 ft (305 mm) array boundary, 30 V outside in 30 s | https://www.mikeholt.com/files/PDF/20SOLAR_690.12.pdf
  - Electrical License Renewal: 690.12 Rapid Shutdown of PV Systems on Buildings | 2026 initiation-device changes | https://www.electricallicenserenewal.com/Electrical-Continuing-Education-Courses/NEC-Content.php?sectionID=1984
  - SolarEdge: UL 3741 compliance application note | PV hazard control with DC optimizers | https://knowledge-center.solaredge.com/sites/kc/files/se-3741-compliance-dc-optimization-architecture%E2%80%93application-note.pdf
  - UL: Advanced inverter testing and certification program | UL 1741 SA/SB grid support | https://www.ul.com/news/ul-launches-advanced-inverter-testing-and-certification-program
  - NRECA/NREL: Guide to IEEE 1547-2018 | Ride-through, voltage and frequency support | https://www.cooperative.com/programs-services/bts/Documents/Reports/NRECA-Guide-to-IEEE-1547-2018-March-2019.pdf
  - SMA: IEEE 1547-2018 / UL 1741 SB certificate example | How SB appears on a certificate | https://files.sma.de/downloads/ZE_IEEE%201547-2018_UL1741SB_SBSExx-US-50_en_11.pdf
  - TU Delft OpenCourseWare: Maximum power point tracking | MPPT basics, perturb and observe | https://ocw.tudelft.nl/course-lectures/maximum-power-point-tracking/
  - Solar Power World: Comply with solar rapid shutdown requirements | Installer overview | https://www.solarpowerworldonline.com/2017/05/comply-solar-rapid-shutdown-requirements/
---

Modules make DC power; your house and the grid run on AC. The **[[inverter]]** sits between them. It does more than convert DC to AC: it finds the array's best operating point hundreds of times a second, watches for ground faults and arcs, talks to the utility grid, and in most rooftop systems helps shut the array down when firefighters arrive. This chapter covers the main inverter architectures, how to read a datasheet, and the safety rules (rapid shutdown and disconnecting means) that decide what equipment you can use on a roof.

## What an inverter does, and what MPPT means

Every grid-tied inverter does four jobs:

1. **Maximum power point tracking ([[MPPT]]):** holds the array at the voltage where it makes the most power.
2. **DC-to-AC conversion:** switches the DC into a clean 60 Hz sine wave synchronized to the grid.
3. **Protection:** ground-fault detection ([Chapter 9](#/ch/ch09)), DC [[arc-fault circuit interrupter|arc-fault]] detection (690.11), and anti-islanding (stopping export when the grid goes down).
4. **Grid support and communications:** follows the utility's voltage and frequency settings and reports production to monitoring.

### The maximum power point

Recall the module **[[IV curve]]** from [Chapter 3](#/ch/ch03). At short circuit the current is high but the voltage is zero, so the power is zero. At open circuit the voltage is high but the current is zero, so the power is again zero. Somewhere on the "knee" of the curve, voltage × current is largest. That's the **maximum power point (MPP)**, at Vmp and Imp.

The MPP moves all day. More sunlight raises the current, and heat lowers the voltage. The inverter's MPPT algorithm (often "perturb and observe") nudges the operating voltage up or down, checks whether power went up, and keeps moving toward the peak.

![IV curve graph with voltage on the horizontal axis and current on the left vertical axis. The navy IV curve is flat near Isc, then bends at the knee and drops to Voc. An amber power curve rises from zero, peaks at the maximum power point above the knee, then falls to zero at Voc. A dashed vertical line marks Vmp and a horizontal dashed line marks Imp. A shaded band labeled 'inverter MPPT voltage window' spans the knee region, with arrows showing the tracker perturbing left and right around the peak. A second, lower curve labeled 'hot afternoon' shows the MPP shifted left to a lower voltage.](images/ch10-mppt-iv-curve.svg "Figure 10.1 · MPPT on the IV curve. The tracker keeps the array at the knee, where V × I is highest. Heat shifts the MPP to lower voltage.")

An inverter can only track while the string's MPP voltage stays inside its **MPPT voltage range**. If a string is too short, a hot afternoon can push Vmp below the window. Then the inverter can't hold the true MPP and you lose energy (see [string sizing in Chapter 7](#/ch/ch07)).

## Inverter architectures: string, micro, optimizer, hybrid

![Three-row comparison diagram. Row 1, STRING INVERTER: a string of six modules connected in series with red and black DC home-run wires to one wall-mounted inverter, then AC to the panel; note 'high-voltage DC on roof; one MPPT per string; needs separate MLPE for rapid shutdown inside the array.' Row 2, MICROINVERTERS: six modules each with a small micro under it, joined by an AC trunk cable to the panel; note 'AC on the roof, module-level MPPT, inherent rapid shutdown.' Row 3, DC OPTIMIZERS: six modules each with an optimizer box, outputs in series to a string inverter; note 'module-level MPPT and monitoring, fixed string voltage, rapid shutdown via optimizers.'](images/ch10-inverter-topologies.svg "Figure 10.2 · The three main residential architectures. Where the MPPT and DC-to-AC conversion happen decides what's on your roof.")

### String (central) inverters

A **string inverter** takes one or more series [[string|strings]] of modules at high DC voltage (often 300–600 V residential, up to 1,000 V or 1,500 V commercial) and converts them in one box. Each **MPPT input** tracks one string or a group of identical parallel strings.

- **Pros:** lowest cost per watt, fewest parts on the roof, easy service at ground level.
- **Cons:** the whole string is limited by its weakest module (shade, soiling, mismatch). Strings on different roof faces need separate MPPT inputs. A plain string inverter **alone** doesn't meet rooftop rapid shutdown inside the array boundary, so module-level shutdown devices are added.

### Microinverters

A **[[microinverter]]** mounts under each module (or pair) and converts that module's DC to AC right there. The roof carries AC trunk cable at 240 V instead of high-voltage DC strings.

- **Pros:** module-level MPPT (shade on one module doesn't drag down the rest), module-level monitoring, easy expansion, low DC voltage on the roof, and rapid shutdown built in when installed per the listing.
- **Cons:** more electronics on a hot roof, higher cost per watt on simple unshaded arrays, and a service call on a failed unit means a roof visit.

### DC optimizers (MLPE with a string inverter)

A **[[DC optimizer]]** is a DC-to-DC converter on each module. It performs module-level MPPT, then feeds a series string that runs to a special string inverter. Many optimizer systems hold the string at a **fixed voltage** chosen by the inverter, so string length is set by the manufacturer's rules rather than the classic Voc math. Optimizers drop to a safe low output voltage when they lose the inverter's "keep-alive" signal, which is how they provide rapid shutdown.

Microinverters, optimizers and module-level shutdown devices are together called **[[MLPE]]** (module-level power electronics).

### Hybrid / multimode inverters

A **hybrid** (or **[[multimode inverter]]**) adds a battery port and can run in **interactive** (grid-tied) mode or **stand-alone** mode, powering backed-up loads during an outage. In the NEC these involve Article 706 (energy storage) and Article 702/710 or 705 provisions for backup and microgrids; they're covered in [Chapter 15](#/ch/ch15).

| | String | Microinverter | Optimizer + inverter | Hybrid/multimode |
|---|---|---|---|---|
| MPPT level | String | Module | Module | String (DC-coupled) |
| Voltage on roof | High DC | 240 V AC | DC (low when shut down) | High DC |
| Rapid shutdown inside array | Needs MLPE or PVHCS | Inherent (per listing) | Inherent (per listing) | Needs MLPE or PVHCS |
| Shade tolerance | Low | High | High | Low (unless MLPE) |
| Typical use | Simple, unshaded roofs; ground mounts | Complex roofs, small systems | Complex roofs, single inverter | Backup power, batteries |

## Reading an inverter datasheet

A datasheet is the contract between the manufacturer and your design. Here are the values you'll check on every job, using a **made-up example** of a 7.6 kW single-phase string inverter (not a real product):

| Spec | Example value | What it means for you |
|---|---|---|
| Max DC input voltage | 600 V | Cold-corrected string Voc must **never** exceed this. Exceeding it can destroy the inverter and void the warranty. |
| MPPT voltage range (full power) | 270–480 V | Hot-weather Vmp should stay above the bottom; Vmp at all temperatures should land inside for full power. |
| Start-up voltage | 150 V | String must reach this to wake the inverter in the morning. |
| Number of MPPTs / strings per MPPT | 2 / 1–2 | How many independent orientations you can handle. |
| Max input current per MPPT | 20 A | Max usable current; above this the inverter limits (clips) current. |
| Max short-circuit current per MPPT | 25 A | Array Isc on that input must not exceed this (safety limit). |
| Rated AC power | 7,600 W | Continuous output at nominal grid voltage. |
| Max continuous AC output current | 32 A at 240 V | Used for conductor and OCPD sizing (× 1.25) and the 120% rule ([Chapter 11](#/ch/ch11)). |
| Max OCPD | 40 A | Largest breaker allowed on the output. |
| CEC weighted efficiency | 97.5% | Average efficiency across a California Energy Commission load profile; more realistic than peak efficiency. |
| Certifications | UL 1741, UL 1741 SB, IEEE 1547-2018, CSA C22.2 No. 107.1 | What your utility and AHJ will look for. |

### Quick check of a string against the datasheet

**Known:** 12 modules per string. Module Voc = 40.2 V, Vmp = 33.6 V, temperature coefficient of Voc = −0.27 %/°C, coefficient of Vmp ≈ −0.35 %/°C. Lowest expected ambient (ASHRAE extreme min.) = −10 °C, hot cell temperature = 70 °C.

1. **Cold Voc:** ΔT = −10 − 25 = −35 °C. Voc × [1 + (−0.0027)(−35)] = 40.2 × 1.0945 = **44.0 V per module**. Twelve modules = **528 V** < 600 V max. ✔
2. **Hot Vmp:** ΔT = 70 − 25 = 45 °C. Vmp × [1 − 0.0035 × 45] = 33.6 × 0.8425 = **28.3 V**. Twelve modules = **340 V** > 270 V MPPT minimum. ✔

The string fits. Try other temperatures and string lengths with the calculator below, or review the full method in [Chapter 7](#/ch/ch07).

{{widget:string-sizing voc=40.2 coeff=-0.27 tmin=-10 vmax=600}}

### DC/AC ratio and clipping

The **[[DC/AC ratio]]** (also called the inverter loading ratio, ILR) is the array's STC DC rating divided by the inverter's AC rating. A 9.6 kW DC array on a 7.6 kW inverter has a ratio of 9.6 ÷ 7.6 = **1.26**.

Why oversize the array? Modules rarely produce their STC rating: heat, dust, wiring losses and low sun angles keep real output below nameplate most of the time. A ratio of about 1.1–1.3 lets the inverter run closer to full output for more hours, at a small cost. On the best clear, cool days around noon, the array could produce more than the inverter can deliver, so the inverter shifts its operating point off the MPP to hold its AC output at the limit. That's **[[clipping]]**: the production graph looks like a flat-topped hill.

- Clipping is **normal** and expected in a well-designed system with a higher DC/AC ratio. The energy lost is usually small compared with the energy gained in the morning, evening and on cloudy days.
- Clipping is **not** a fault. Learn to recognize the flat top before you open a troubleshooting ticket ([Chapter 12](#/ch/ch12)).
- Still check the manufacturer's **maximum** DC/AC ratio, max input current and max Isc. Oversizing never permits exceeding the max DC voltage.

## Grid standards: UL 1741, UL 1741 SB and IEEE 1547-2018

An inverter that connects to the utility grid must be **listed** as an interactive inverter. In North America, that means:

- **[[UL 1741]]:** the safety standard for inverters, converters and controllers used with distributed energy resources. NEC 690.4(B) and 705.6 require listed equipment.
- **[[IEEE 1547]]-2018:** the IEEE standard for how distributed energy resources (DER) interconnect with the grid: voltage and frequency trip settings, **ride-through** (staying connected through short disturbances instead of dropping offline), and grid-support functions such as volt-VAR, volt-watt and frequency-watt.
- **IEEE 1547.1-2020:** the *test procedure* that proves an inverter meets IEEE 1547-2018.
- **UL 1741 Supplement SB (UL 1741 SB):** the UL certification path that uses IEEE 1547.1-2020 testing to certify grid-support functions. It replaces the earlier **Supplement SA**, which was tied to state rules such as California Rule 21. Many utilities now require "UL 1741 SB" on interconnection applications.

IEEE 1547-2018 sets default trip settings that the utility can adjust within allowed ranges. For example, the Category II default for **OV1** is 1.10 per unit (110% of nominal voltage) for 2 seconds, and **OV2** is 1.20 per unit with a 0.16 second clearing time. You don't have to memorize these, but you'll meet them again when an inverter trips for "grid overvoltage" ([Chapter 12](#/ch/ch12)).

:::tip Program the right grid profile
Many inverters ship with selectable grid profiles (for example "IEEE 1547-2018" or a specific utility's settings). Choosing the wrong profile can mean nuisance trips or a failed utility witness test. Your utility's interconnection approval normally specifies the required profile. Record it in the commissioning sheet.
:::

## Rapid shutdown (NEC 690.12)

When firefighters arrive at a burning building with a PV array, opening the main breaker de-energizes the house, but **modules keep producing DC as long as light hits them**. Conductors running through the attic or down the wall can stay at hundreds of volts. **[[Rapid shutdown]]** reduces voltage on PV conductors in and on buildings after a single action, so firefighters can work safely. 690.12 applies to PV system circuits installed **on or in buildings**. A ground-mounted array whose circuits enter only a building that houses PV equipment is exempt.

### How the rules evolved

| Edition | Requirement in brief |
|---|---|
| 2014 NEC | First version. Conductors more than **10 ft** from the array, or more than **5 ft** inside a building, had to drop to **≤ 30 V and 240 VA within 10 s**. A 2016 TIA extended the time to 30 s. Array-level shutdown, so a string inverter with a roof-mounted combiner/contactor could comply. |
| 2017 NEC | Introduced the **[[array boundary]]**: 1 ft (305 mm) from the array in all directions. **Outside** the boundary, or more than 3 ft (1 m) past the point where conductors enter a building: **≤ 30 V within 30 s**. **Inside** the boundary: **≤ 80 V within 30 s**, effective **January 1, 2019**. In practice this required module-level shutdown. |
| 2020 NEC | Inside the boundary, three options: a listed **PV hazard control system (PVHCS)** (UL 3741), **≤ 80 V within 30 s**, or arrays with no exposed wiring or conductive parts installed at least 8 ft from exposed grounded conductive parts. |
| 2023 NEC | Same voltage and time limits. The third option (no exposed conductive parts) was removed, leaving **PVHCS** or **80 V in 30 s** inside the boundary. Rapid shutdown labeling moved from 690.56(C) into **690.12(D)**. |
| 2026 NEC | Performance targets unchanged. **690.12(C)** initiation rules were simplified and reorganized (see below). |

### The array boundary and the voltage limits (2017–2026)

![Cutaway drawing of a house with a rooftop PV array. A dashed amber rectangle 1 ft (305 mm) outside the array edges is labeled ARRAY BOUNDARY. Conductors inside the boundary are labeled 'INSIDE: 80 V or less within 30 s after initiation, OR a listed PV hazard control system (UL 3741).' Conductors running outside the boundary, down through the attic and along the wall to the inverter, are labeled 'OUTSIDE: 30 V or less within 30 s.' A note marks the 3 ft (1 m) allowance inside the building where conductors enter. At ground level, a red rapid shutdown initiation switch beside the service equipment has a label 'RAPID SHUTDOWN SWITCH FOR SOLAR PV SYSTEM'. A firefighter icon stands next to it.](images/ch10-rapid-shutdown-boundary.svg "Figure 10.3 · The rapid shutdown array boundary. Outside the 1 ft boundary: 30 V or less in 30 s. Inside: 80 V or less in 30 s, or a listed PV hazard control system.")

- **Controlled conductors** are the PV system circuit conductors that the rapid shutdown system acts on.
- **Outside the array boundary**, controlled conductors must be limited to **30 V or less within 30 s** of initiation. Voltage is measured between any two conductors and between any conductor and ground.
- **Inside the array boundary**, the system must meet **one** of:
  - a listed or field-labeled **[[PVHCS|PV hazard control system (PVHCS)]]**, installed per its instructions. **[[UL 3741]]** is the standard for PV hazard control. A UL 3741 system is evaluated as a *complete* combination of modules, racking and electronics, and may allow higher voltages inside the array when the evaluation shows the shock hazard is controlled; or
  - controlled conductors limited to **80 V or less within 30 s** of initiation. This is what module-level shutdown devices, optimizers and microinverters do.

:::code NEC 690.12 · Rapid shutdown of PV systems on buildings
690.12(A) controlled conductors · 690.12(B) controlled limits (outside the boundary: 30 V/30 s; inside: PVHCS or 80 V/30 s) · 690.12(C) initiation device · 690.12(D) equipment and labeling (2023). Rapid shutdown equipment must be **listed** for the purpose, and you must install the exact combination of modules, MLPE and inverter the manufacturer certifies. Mixing brands of shutdown devices and inverters is a common failed inspection.
:::

### The initiation device

The **initiation device** is what a firefighter operates to start rapid shutdown. Under 690.12(C) (2023):

- For **one- and two-family dwellings**, the initiation device(s) must be at a **readily accessible location outside the building**.
- The device must plainly indicate whether it's in the "off" or "on" position. "Off" means rapid shutdown has been initiated.
- Permitted devices are the **service disconnecting means**, the **PV system disconnecting means**, or a **readily accessible switch** that plainly indicates on/off. Where there are multiple PV systems, the initiation devices are limited to a small group (no more than six switches) so a firefighter can shut everything down quickly.

:::note What changes in 2026 (690.12(C))
Commentary on the 2026 NEC reports that 690.12(C) was reorganized and simplified. Initiation devices are readily accessible and consist of the service disconnecting means, the PV system disconnecting means, or **listed switches**, as the rapid shutdown equipment's instructions specify. For multiple interconnected PV systems, the combined operation of **up to six grouped initiation devices** satisfies the requirement. For one- and two-family dwellings, the devices stay **outdoors**. The voltage and time limits didn't change. Confirm the wording in the edition your AHJ adopts. As of 2026 many jurisdictions still enforce 2020 or 2023.
:::

### Rapid shutdown labeling

- **2017/2020 NEC:** 690.56(C) required a rapid shutdown label at each service equipment location (or an approved readily visible location). It indicated whether the system shuts down the conductors inside the array or only outside it, and included a simple roof diagram. The label had to be **reflective**, with title letters at least 3/8 in. (9.5 mm), white on red.
- **2023 NEC:** The requirements moved to **690.12(D)**, and the reflective and color mandates were dropped. The initiation switch, if it isn't the service disconnect, is labeled **"RAPID SHUTDOWN SWITCH FOR SOLAR PV SYSTEM"**.
- The AHJ or the local fire department may require specific label materials and colors, so check local amendments. Labels must be permanent and suitable for the environment (110.21(B)).

:::field Test it before you leave
At commissioning, operate the initiation device and measure. Many crews watch the inverter's DC input voltage fall, then confirm at the array-side conductors (outside the boundary) with a meter: below 30 V within 30 s. Some MLPE systems also report shutdown status in monitoring. Record the time and readings on the commissioning sheet. An untested rapid shutdown system is an assumption, not a safety system.
:::

## PV system disconnecting means (690.13 and 690.15)

Rapid shutdown is for firefighters. **Disconnecting means** are for everyone who works on the system: they let you separate the PV system from everything else, and isolate a piece of equipment for service.

### 690.13: PV system disconnecting means

690.13 requires a means to disconnect the **PV system** from all other systems: the building wiring, the utility, energy storage.

- It must be at a **readily accessible** location.
- It must be marked **"PV SYSTEM DISCONNECT"** or equivalent, and show whether it's open (off) or closed (on).
- Where the line and load terminals can both be energized in the open position (the utility on one side, PV on the other), it must carry a warning label that **both sides may be energized** when open.
- It can be a switch or circuit breaker rated for the circuit, and there can be **no more than six** disconnects (switches or breakers) for the PV system, grouped together.
- In many residential systems the **backfed breaker** in the main panel, or a separate AC disconnect, serves as the PV system disconnect, if it meets these requirements.

### 690.15: disconnecting means for isolating PV equipment

690.15 requires a way to **isolate** each piece of PV equipment (inverters, DC-to-DC converters, charge controllers) from all ungrounded conductors so it can be serviced safely.

- An **isolating device** (such as a connector, a finger-safe fuse holder or an isolating switch) may only be opened under no-load conditions, unless it's rated for interrupting current.
- An **equipment disconnecting means** must be rated to interrupt the maximum current, simultaneously disconnect all ungrounded conductors, and be externally operable without exposing you to live parts.
- The device has to be within the equipment, **within sight and within 10 ft (3 m)** of it, or lockable if remote, as 690.15 describes.

Most string inverters have an integral DC disconnect that serves this purpose. For microinverters, the listed AC connector at each module, together with the AC disconnect, typically provides the isolating means per the manufacturer's listing.

:::danger A disconnect doesn't make PV conductors dead
Opening the DC disconnect at the inverter stops current, but the **array side of the switch is still at full string voltage** whenever there's light. Opening a module connector under load can draw a sustained DC arc. Always shut down in the manufacturer's order (AC off, then DC off, wait the specified time), verify with a meter, and never disconnect PV connectors under load.
:::

## Check your understanding

```quiz
Q: Under the 2017–2023 NEC, controlled conductors **outside** the rapid shutdown array boundary must be reduced to what level?
- 80 V or less within 30 seconds
* 30 V or less within 30 seconds
- 30 V and 240 VA within 10 seconds
- 0 V immediately
> Outside the boundary the limit is **30 V within 30 s**. 80 V within 30 s (or a listed PVHCS) applies **inside** the boundary. 30 V/240 VA/10 s was the original 2014 rule.

Q: How far does the rapid shutdown array boundary extend from the array?
- 3 ft (1 m)
- 10 ft (3 m)
* 1 ft (305 mm) in all directions
- 5 ft (1.5 m)
> Since the 2017 NEC the array boundary is **1 ft (305 mm)** from the array in all directions. The 3 ft figure is how far conductors outside the boundary may run inside a building before they must meet the outside-boundary limits.

Q: A 9.6 kW DC array is paired with a 7.6 kW AC inverter. On a cool, clear noon the AC output stays flat at 7.6 kW for two hours. What's going on?
- A ground fault is limiting production
- The inverter is overheating
* Normal clipping: the array could produce more than the inverter's AC rating
- The string voltage is above the MPPT window
> The DC/AC ratio is 9.6 ÷ 7.6 ≈ **1.26**. At peak sun the array can exceed the inverter rating, so the inverter clips at its AC limit. It's expected and isn't a fault.

Q: Which datasheet value must the cold-corrected string Voc never exceed?
- The MPPT voltage range minimum
- The start-up voltage
* The maximum DC input voltage
- The maximum continuous AC output current
> Exceeding the **maximum DC input voltage** can permanently damage the inverter. The MPPT range and start-up voltage relate to energy harvest and morning wake-up.

Q: What does UL 1741 SB certify?
- That an inverter is suitable for wet locations
* That an inverter's grid-support and protection functions meet IEEE 1547-2018, as tested to IEEE 1547.1-2020
- That modules and racking together form a PV hazard control system
- That an inverter's DC arc-fault detection works
> **UL 1741 SB** ties UL listing to the IEEE 1547.1-2020 test procedures for IEEE 1547-2018 grid support (ride-through, volt-VAR and similar). UL 3741 covers PV hazard control. Arc-fault detection is a separate UL 1699B evaluation.

Q: For a one-family dwelling under the 2023 NEC, where must the rapid shutdown initiation device be?
- Inside the garage next to the inverter
- On the roof next to the array
* At a readily accessible location outside the building
- Anywhere, as long as it's labeled
> 690.12(C) requires the initiation device for one- and two-family dwellings to be at a **readily accessible location outside the building**, so firefighters can reach it without entering.
```
