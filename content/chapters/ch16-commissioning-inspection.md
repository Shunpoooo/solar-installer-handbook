---
id: ch16
number: 16
part: 3
title: Commissioning & Inspection
lede: Commissioning is how you prove, with measurements and paperwork, that the system you built is safe, matches the plans and works as designed, before an inspector, the utility or the customer ever looks at it.
minutes: 23
nec: 690.12(D) · 690.13(B) · 690.7(D) · 690.31 · 705.10 · 705.12 · 110.21(B)
sources:
  - NFPA 70 (NEC) 2023 | 690.7(D), 690.12(D), 690.13(B), 690.31, 705.10, 705.12, 110.21(B) markings | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - IEC 62446-1:2016+AMD1:2018 | PV systems: requirements for testing, documentation and maintenance, Part 1 grid-connected systems | https://webstore.iec.ch/en/publication/63726
  - Hioki: Maintenance of PV systems according to IEC 62446-1 | Overview of Category 1 and 2 test regimes | https://www.hioki.com/us-en/learning/common-devices/PV-test-standard.html
  - NYSERDA Technical Bulletin: NEC labeling requirements | Summary of required PV labels | https://www.nyserda.ny.gov/-/media/Project/Nyserda/Files/Programs/NY-Sun/Contractor-Resources/Technical-Bulletin-NEC-Labeling-Requirements.pdf
  - Miami-Dade County PV electrical inspector's checklist | Example of what inspectors check | https://www.miamidade.gov/permits/library/checklists/pv-electrical-inspectors.pdf
  - Rhode Island: PV labeling, 2023 NEC reference | Label locations under the 2023 NEC | https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/rhodeisland-redesign/PV_Labeling_2023_NEC_RI_REF_1_5b060fa4-60e9-4243-a3e8-cd768946f033.pdf
  - OSHA Electrical safety | Safe work practices for testing | https://www.osha.gov/electrical
---

You've hung the racking, landed the conductors and closed the covers. The job isn't finished. Before a system is turned on for good, someone has to **[[commissioning|commission]]** it: inspect it, test it, document the results, and confirm it does what the design says. Then the [[AHJ]] (authority having jurisdiction) inspects it, the utility grants permission to operate, and the customer is shown how to use and monitor it.

This chapter walks through that sequence. It's the last stage of the [10-step install sequence in Keystone Steps](#/keystone), and the place where a good installer's habits (torque marks, neat labels, a clean test sheet) pay off.

:::danger Testing means working near energized circuits
A PV array produces voltage whenever light hits it, and many commissioning tests are done with the array live. Use meters rated for the circuit (CAT III or higher, rated above the maximum system voltage), wear the PPE your company requires, never open DC connectors under load, and follow the equipment manufacturer's startup procedure. Do these tests only after training and under the supervision of a qualified person ([Chapter 2](#/ch/ch02)). This handbook supplements hands-on training. It does not replace it.
:::

## Pre-commissioning visual inspection

Start with your eyes and a checklist, with everything still off. Most problems found at commissioning are visible: a missing bonding clip, a conductor pinched under a rail, a label in the wrong place.

**Array and roof**
- Modules undamaged (no cracked glass, broken frames, burn marks) and the make and model match the plans.
- Clamps in the module's clamp zone, at the right spacing ([Chapter 14](#/ch/ch14)). Rail splices and end caps installed.
- Attachments on rafters, flashings correctly lapped, no exposed lag holes or loose shingles.
- Fire pathways and setbacks match the approved layout ([Chapter 13](#/ch/ch13)).
- Wiring secured off the roof surface, no conductors touching sharp edges, connectors fully mated and of the same type, drip loops where cables enter boxes.
- Bonding and equipment grounding complete: EGC to the racking per the manual, lugs listed for the use, no paint or anodizing preventing contact where a lug requires bare metal.

**Electrical equipment**
- Inverters, disconnects, combiners and rapid shutdown devices installed per the plans, at the specified locations and heights, with required working clearances (NEC 110.26).
- Conductor sizes, insulation types and OCPD ratings match the plan set ([Chapter 8](#/ch/ch08)).
- Conduit supported, fittings tight, bushings on knockouts, no open holes in enclosures.
- Point of interconnection matches the approved method, with the correct breaker size and location for the 120% rule or supply-side connection ([Chapter 11](#/ch/ch11)).
- Grounding electrode conductor connections tight and accessible where required ([Chapter 9](#/ch/ch09)).

### Torque marks

Every terminal and structural bolt that has a torque specification should be torqued with a calibrated tool and then **[[torque mark|torque-marked]]**: a short line of paint pen across the nut or screw head and the part it's on. During the visual check, look for a torque mark on every lug, breaker terminal, ground lug and racking bolt. A missing mark means "not verified." Torque it and mark it. A broken mark (the line no longer lines up) means the fastener has moved since it was torqued.

:::tip Torque before you mark, never mark "to save time"
A torque mark is a signature: it says "I torqued this to spec." Inspectors and service techs trust it. Marking terminals you didn't torque defeats the whole system, and loose terminals are one of the most common causes of heat damage and arc faults in PV equipment.
:::

## Labels and markings

The NEC requires a set of labels on PV systems so that electricians, inspectors and firefighters can identify power sources, disconnects and hazards quickly, often in the dark or in smoke. Field-applied hazard labels must be durable and suitable for the environment, and warnings generally follow the ANSI Z535.4 format (signal word, color and wording) under **NEC 110.21(B)**. Many AHJs also have their own label requirements, and many contractors simply order a pre-printed label kit that matches the local rules.

Label requirements moved around in the **2023 NEC**, so you'll still see older section numbers on plan sets and checklists written for the 2017 or 2020 editions. Here are the main ones:

| Label (what it says or shows) | Where | 2023 NEC | Older edition location |
|---|---|---|---|
| **PV SYSTEM DISCONNECT** (or equivalent) on each PV system disconnect; plus an electric shock warning if line and load terminals can be energized with the switch open | On the disconnect | 690.13(B) | 690.13(B) |
| **Maximum DC voltage** of the PV system | At the DC disconnect, the power conversion equipment, or distribution equipment (locations the code allows) | 690.7(D) | 690.53 (2020 and earlier) |
| **PHOTOVOLTAIC POWER SOURCE** (or SOLAR PV DC CIRCUIT) on DC raceways, enclosures and cable assemblies | Every 10 ft (3 m), within 1 ft of turns or bends, and on both sides of walls, partitions, ceilings or floors | 690.31(D) | 690.31 |
| **Rapid shutdown** sign identifying the type of rapid shutdown, with a simple roof diagram | At each service equipment location (or where the AHJ requires), plus a label at the rapid shutdown switch | 690.12(D) | 690.56(C) |
| **Directory / plaque** showing all power sources (utility, PV, ESS) and where their disconnects are | At each service equipment location | 705.10 | 705.10 (690.56 pointed here) |
| **POWER SOURCE OUTPUT CONNECTION — DO NOT RELOCATE THIS OVERCURRENT DEVICE** | Next to a back-fed breaker used under the 120% rule | 705.12(B)(3)(2) | 705.12(B)(2)(3)(b) (2017) |
| AC output current and nominal voltage at the interactive point of interconnection | Removed as a separate field label in the 2023 NEC | — | 690.54 (2020 and earlier) |

![A single-line map of a residential PV system showing where each label goes: on the array junction box and every 10 feet of DC conduit, the PHOTOVOLTAIC POWER SOURCE marking; at the inverter's DC disconnect, the maximum DC voltage label and a shock warning where terminals can stay energized when open; at the AC disconnect, the PV SYSTEM DISCONNECT label; at the main service panel, the rapid shutdown sign with roof diagram and the directory showing all power sources and disconnects; next to the back-fed solar breaker, the DO NOT RELOCATE warning; and at the rapid shutdown switch, its own label within 3 feet.](images/ch16-label-map.svg "Figure 16.1 · A typical label map for a string-inverter system under the 2023 NEC. Check the plan set and local amendments: AHJs often add their own labels.")

:::code NEC 690.12(D) · 690.13(B) · 705.10
Label wording, size, color and placement are spelled out in the NEC and often in local amendments, and they changed between editions. Use the label set that matches the code edition your AHJ enforces, put each label exactly where the plan set shows it, and don't cover labels with conduit or equipment. Labels must be permanent: no handwritten tape on a finished job unless the code specifically allows field marking that way.
:::

## Electrical testing

Once the visual inspection is complete, you prove the system with measurements. The international reference for this is **IEC 62446-1** (*Photovoltaic systems: requirements for testing, documentation and maintenance, Part 1: grid-connected systems*). It isn't adopted into US code the way the NEC is, but its test sequence is widely used by commissioning agents, owners' engineers and NABCEP-trained installers, and many US commissioning forms follow it.

IEC 62446-1 groups tests into two **categories**:

- **Category 1** tests apply to **all** systems: continuity of protective earthing and bonding conductors, polarity, combiner box checks, string open-circuit voltage, string current (short-circuit or operating), functional tests, and insulation resistance of the DC circuits.
- **Category 2** tests are added for larger or more complex systems: string I-V curve tracing and an infrared (thermal) scan. You'll meet both again in [Chapter 17](#/ch/ch17).

![A flowchart of the commissioning test sequence. Step 1, visual inspection with everything off. Step 2, continuity of equipment grounding and bonding conductors. Step 3, polarity check of each string before connecting. Step 4, string open-circuit voltage compared with the temperature-corrected expected value. Step 5, string current, either short-circuit with a PV tester or operating current with a DC clamp meter. Step 6, insulation resistance of DC circuits with a megohmmeter. Step 7, functional tests: switches, disconnects, rapid shutdown, inverter startup and anti-islanding. Step 8, record everything in the commissioning report. Notes mark which steps are done with the array energized.](images/ch16-test-sequence.svg "Figure 16.2 · A commissioning test sequence based on IEC 62446-1 Category 1. Polarity is checked before anything is connected to the inverter, because reverse polarity can destroy it.")

### 1. Continuity of the equipment grounding conductor and bonding

Using a low-resistance ohmmeter or continuity tester, verify that the EGC connects every module frame, rail section, metal enclosure and piece of equipment back to the grounding busbar. You're looking for a solid, low-resistance path, so fault current will trip the overcurrent device or the ground-fault protection ([Chapter 9](#/ch/ch09)). Test across rail splices and from the farthest module back to the inverter.

### 2. Polarity

Before connecting any string to the inverter, combiner or optimizer input, confirm with a voltmeter that the conductor marked positive is positive and the negative is negative. **Reverse polarity can permanently damage an inverter** the moment it's connected, and it may not be covered by warranty. Do this for every string.

### 3. Open-circuit voltage (Voc)

With the string disconnected from the inverter (disconnect open), measure each string's **[[Voc]]** at the combiner, disconnect or inverter input. Compare it with the expected value, corrected for the module temperature at the time of the test.

#### Worked example: is this string right?

**Known:** Each string has **10 modules**. Datasheet Voc = **41.0 V** at 25 °C. Voc temperature coefficient = **−0.27%/°C**. During testing, a thermometer on the back of a module reads **45 °C** cell temperature.

1. **Temperature difference from STC:** 45 − 25 = **+20 °C** (hotter than STC).
2. **Correction factor:** 1 + (−0.0027 × 20) = 1 − 0.054 = **0.946**.
3. **Expected module Voc:** 41.0 × 0.946 = **38.8 V**.
4. **Expected string Voc:** 10 × 38.79 = **387.9 V**.

Your readings:

| String | Measured Voc | What it tells you |
|---|---|---|
| A | 386 V | ✓ Within about 0.5% of expected. Good. |
| B | 349 V | About 38.8 V low: **one module's worth missing**. Count the modules, check for a module that's disconnected and jumpered around, or a failed module. |
| C | 310 V | About 78 V low (2 × 38.8): consistent with **one module wired in reverse**, which subtracts its voltage instead of adding it. |
| D | 0 V | **Open circuit**: an unmated connector, broken conductor or blown fuse. |
| E | −388 V | Full voltage with the sign flipped: **reversed polarity** at the terminals. Do not connect! |

Identical strings measured at the same time should read very close to each other, so comparing strings against each other is often as useful as comparing against the calculation. Practice the temperature math with the [string sizing calculator](#/ch/ch07) and the [series-parallel calculator](#/ch/ch06).

### 4. String current

There are two common ways to check current:

- **Short-circuit current (Isc)** with a dedicated PV tester (or I-V curve tracer) designed to safely short the string and measure. Compare with datasheet Isc scaled for irradiance: Isc is nearly proportional to irradiance. At 820 W/m² measured with an irradiance meter, a module with Isc = 13.9 A should read about 13.9 × 820/1,000 = **11.4 A**. A reading of 11.2 A is within 2%. ✓
- **Operating current** with a DC clamp meter on each string while the inverter is running. Strings in parallel on the same inverter input should carry nearly the same current.

:::warning Never improvise a short-circuit test
Shorting a PV string with a jumper wire or opening a DC connector under load can draw an arc that won't go out by itself. Use only test equipment rated and designed for PV short-circuit testing, follow its procedure, and never break a DC circuit that's carrying current. If in doubt, measure operating current with a clamp meter instead.
:::

### 5. Insulation resistance

An **[[insulation resistance]]** test (often called a megger test, after a common brand of megohmmeter) applies a high DC test voltage between the PV conductors and ground, and measures the resistance through the insulation. Healthy insulation measures many megohms. A low reading points to damaged insulation, a pinched conductor, water in a junction box or connector, or a module ground fault, problems that can later trip the inverter's ground-fault or insulation monitoring and cause fires.

IEC 62446-1 specifies the test voltage and minimum acceptable resistance based on the system voltage. The test must be done with the inverter and surge protective devices disconnected (they can be damaged or skew the result), and following the tester's procedure for PV arrays, which may involve shorting the string through a rated switch. Follow your company's procedure exactly: this test puts high voltage on circuits that already have array voltage on them.

### 6. Functional tests

Finally, test the system as a system:

- Every disconnect and breaker operates, and the PV system disconnect really disconnects what its label says.
- **Rapid shutdown** works: initiate it at the switch and confirm that conductors outside the array boundary drop to the required level within the required time, using the method the manufacturer describes ([Chapter 10](#/ch/ch10)).
- The inverter starts up, synchronizes to the grid, produces power and reports correctly to monitoring.
- **Anti-islanding**: open the main breaker or AC disconnect and confirm the inverter stops exporting. If the system has a battery with backup, confirm it transfers to backup loads as designed.
- For ESS, complete the manufacturer's commissioning app or checklist, including firmware updates and BMS checks ([Chapter 15](#/ch/ch15)).

## The commissioning report

Record everything. A commissioning report is the system's birth certificate. It protects the customer, your company, and the next technician who has to troubleshoot the system ([Chapter 12](#/ch/ch12)). A good report includes:

- **System data:** site address, plan set revision, module and inverter models and quantities, string layout and serial numbers.
- **Conditions at test time:** date, time, irradiance (W/m²), module or cell temperature, weather.
- **Test equipment:** make, model, serial number and calibration date of every meter.
- **Results:** a row for each string: polarity, Voc expected and measured, Isc or operating current, insulation resistance, and pass/fail; continuity results; functional test results.
- **Photos:** array, wiring under the modules, each label, each piece of equipment with covers off (de-energized) and on.
- **Sign-off:** who performed the tests and who reviewed them.

## AHJ inspection, utility approval and handoff

### What the inspector checks

The **AHJ** (authority having jurisdiction, usually the city or county building department) inspects the work against the approved plans and the adopted codes. Many jurisdictions do a **rough** (or structural) inspection and a **final**. Expect the inspector to compare the install to the plan set and check:

- Equipment matches the approved plans (module and inverter models, quantities, locations).
- Structural attachments, flashing, and fire pathways and setbacks.
- Wiring methods, conductor sizes and types, and wire management.
- Grounding and bonding, including the GEC and the bonding of racking.
- OCPD sizes, the interconnection method and the 120% rule (or supply-side tap details).
- Rapid shutdown equipment and its sign.
- Labels: present, correct, permanent, in the right places.
- Working clearances, equipment heights and accessibility.

### Common inspection failures

- **Missing or wrong labels** (top of most lists).
- Installation doesn't match the plans (equipment swapped, layout changed, string count different) without a revision.
- Conductors resting on the roof or unsupported, or exposed USE-2/PV wire where the AHJ requires conduit.
- Missing bonding jumpers, wrong lugs, or EGC not continuous across rail splices.
- Back-fed breaker not at the opposite end of the busbar from the main, or the breaker doesn't fit the 120% rule.
- Fire setback violations.
- Inadequate working clearance in front of equipment.
- Unsealed roof penetrations or improper flashing.

:::field The inspector is not your enemy
A good inspector is a second set of experienced eyes on your work, for free. Be on site, have the plan set, spec sheets, installation manuals and the commissioning report ready, and have a ladder set up and safe. If they call a correction, write it down exactly, ask where the requirement comes from if you don't know, fix it, and learn it. Arguing on site rarely changes the outcome. Asking good questions often earns you a reputation that makes the next inspection smoother.
:::

### Utility witness test and permission to operate (PTO)

After the AHJ passes the job, the utility (or your interconnection team) is notified. Depending on the utility and system size, the utility may:

- Replace or reprogram the meter for net metering (a bidirectional meter).
- Perform a **witness test**, where a utility representative watches the system start up and verifies functions such as anti-islanding and the AC disconnect. Witness tests are more common for larger systems.
- Issue **permission to operate (PTO)**, the written approval to turn the system on and export energy.

Do not turn the system on for normal operation before PTO, unless the utility's rules explicitly allow brief testing. Operating without PTO can violate the interconnection agreement and, in some cases, the customer's utility tariff.

### Customer handoff and monitoring setup

The last step is the one the customer remembers. A good handoff includes:

- **Walk-through:** where each piece of equipment is, what the labels mean, and how to shut the system down in an emergency (rapid shutdown switch, AC disconnect, battery shutdown).
- **Monitoring:** connect the inverter or gateway to the customer's internet, create their account in the monitoring app, confirm data is reporting, and explain what normal production looks like (day vs night, sunny vs cloudy, summer vs winter). [Chapter 17](#/ch/ch17) covers monitoring in detail.
- **Battery settings:** backup reserve, operating mode (self-consumption, TOU, backup only) and what will and won't run during an outage.
- **Documentation package:** final plan set, permit sign-off, PTO letter, warranties, equipment manuals, the commissioning report and photos, and who to call for service.
- **Expectations:** the production estimate is an annual estimate based on typical weather, so a cloudy month isn't a broken system.

## Check your understanding

```quiz
Q: Why must polarity be checked before a string is connected to the inverter?
- So the monitoring app shows the right string number
* Reverse polarity can permanently damage the inverter the moment it's connected
- Polarity affects the module's warranty
- The inspector requires a polarity label
> A reversed string can destroy inverter input circuits instantly. Verify + and − with a meter on every string first.

Q: A 10-module string has a temperature-corrected expected Voc of 388 V. You measure 349 V. What's the most likely cause?
- A reversed module
* One module missing, bypassed or failed
- A perfect string on a cloudy day
- Reversed polarity at the terminals
> 388 − 349 ≈ 39 V, one module's worth. A reversed module would be about two modules' worth low (≈310 V), and reversed polarity would read about −388 V.

Q: Under the 2023 NEC, where did the maximum DC voltage label requirement (formerly 690.53) move?
- 690.54
* 690.7(D)
- 705.10
- 690.56(C)
> It moved to 690.7(D), next to the voltage calculation rules. The rapid shutdown sign moved from 690.56(C) to 690.12(D), and the separate 690.54 label was removed.

Q: A module's datasheet Isc is 10.0 A. The irradiance meter reads 750 W/m². About what short-circuit current should you expect?
- 10.0 A
* 7.5 A
- 13.3 A
- 0.75 A
> Isc is roughly proportional to irradiance: 10.0 × 750/1,000 = 7.5 A (temperature has only a small effect on Isc).

Q: What does PTO mean in the interconnection process?
- Power transfer outage
* Permission to operate, the utility's written approval to turn on and export
- Peak time offset for TOU rates
- Photovoltaic test outcome
> PTO comes from the utility after inspection and any required meter change or witness test. Don't operate normally before it.

Q: Which of these is among the most common reasons PV systems fail inspection?
- Modules are too efficient
- Too many torque marks
* Missing or incorrect labels
- The monitoring app isn't installed
> Labeling errors top most inspectors' lists, followed by installs that don't match the plans, wiring management, bonding and setback problems.
```
