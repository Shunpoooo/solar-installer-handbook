---
id: ch04
number: 4
part: 1
title: Tools of the Trade and Reading a Datasheet
lede: The tools a PV installer carries, why torque and connector rules matter, and how to pull every number you need from a module datasheet.
minutes: 22
nec: 110.3(B) · 110.14(D) · 690.7
sources:
  - NFPA 70 (NEC) 2023 | 110.3(B) listing and instructions, 110.14(D) torque, 690.7 voltage | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - UL 61730 | Photovoltaic module safety qualification | https://www.shopulstandards.com/ProductDetail.aspx?productId=UL61730-1
  - IEC 61215 | Terrestrial PV modules: design qualification and type approval | https://webstore.iec.ch/en/publication/61345
  - Fluke | Guide to digital multimeter safety (IEC 61010 CAT ratings) | https://www.fluke.com/en-us/learn/blog/safety/multimeter-guide
  - PVEducation | IV curve, temperature effects | https://www.pveducation.org/pvcdrom/welcome-to-pvcdrom
  - Stäubli Electrical Connectors | Cross-connection (intermating) of PV connectors | https://www.staubli.com/cz/en/electrical-connectors/industries/renewable-energy/cross-connection.html
  - OSHA 29 CFR 1926.502 | Fall protection equipment criteria | https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.502
---

A carpenter is judged by how square they build; a PV installer is judged by how tight, dry and correct every connection is. This chapter covers the tools you'll carry and the test instruments you'll learn to use, then the most important document on any job after the plan set: the **module datasheet**.

## Hand tools, power tools and roof gear

### The everyday kit

- **Tape measure, chalk line, speed square, level** — for laying out attachments and keeping rails straight and parallel.
- **Stud/rafter finder and a thin probe or awl** — to locate rafters from above. Attachments that miss the rafter don't hold.
- **Cordless drill/driver and impact driver** — for pilot holes, lag screws and structural screws. Impact drivers are fast but can easily overdrive or strip fasteners, so you'll finish critical fasteners with a torque tool.
- **Socket set, nut drivers, hex keys** — module clamps, rail splices and racking hardware commonly use hex-head or Allen bolts.
- **Roofing tools** — flat pry bar and shingle ripper to slip flashing under shingles, a utility knife, roofing sealant approved by the attachment manufacturer, a caulk gun.
- **Wire tools** — wire strippers, cable cutters, side cutters, a PV connector crimper and assembly/disconnect tools for the specific connector brand.
- **Conduit tools** (electricians) — benders, reamer, hacksaw or band saw, fish tape.

### Torque: why "tight enough" isn't a number

Every bolted connection in a PV system has a specified **[[torque]]**: the module clamp bolts, rail splices, grounding lugs, breaker and terminal screws. Torque is twisting force, measured in newton-meters (N·m) or inch-pounds/foot-pounds (in-lb, ft-lb).

- **Too loose** — clamps can let modules slide or lift off in wind; electrical terminals heat up from high resistance, which can start a fire.
- **Too tight** — threads strip, aluminum rails or module frames deform, terminal screws crush conductors.

The NEC requires equipment to be installed according to its listing and labeling instructions (**110.3(B)**), and specifically requires terminal tightening torque to be as indicated on the equipment or in the instructions, using a calibrated torque tool (**110.14(D)**, added in the 2017 NEC). Inspectors may ask to see you torque connections, and many companies mark each torqued fastener with a paint pen ("torque stripe") so anyone can see it was done and whether it has moved.

:::code NEC 110.14(D) · Terminal torque
Where the manufacturer gives a tightening torque for a terminal, it must be achieved with an appropriate, calibrated tool (a torque screwdriver or torque wrench), unless the manufacturer gives another method. Hand-feel and impact drivers don't meet this.
:::

Your torque kit: a **torque screwdriver** (in-lb range, for breaker and terminal screws) and a **click-type torque wrench** (for racking bolts). Keep them calibrated per the manufacturer's interval, and store click wrenches at their lowest setting.

### Roof and fall protection gear

Your harness, lanyards or self-retracting lifelines (SRLs), rope grabs and lifelines, roof anchors and guardrail systems are tools too, and they get inspected before every use (see [Chapter 2](#/ch/ch02)). Add **roof pads or roof jacks** for tile and steep roofs, a **ladder hoist or ladder-mounted lift** for modules, and **tool tethers** so nothing falls off the roof.

## PV connectors and the MC4 crimper

PV modules come with short leads ending in snap-together DC connectors. **[[MC4]]** is the original trademark of Stäubli (formerly Multi-Contact), and many companies make similar-looking "MC4-compatible" connectors. Connector anatomy:

![Exploded view of an MC4-style connector pair: male and female housings, metal contact pins, seal, strain-relief nut, locking clips, and a crimped conductor](images/ch04-mc4-anatomy.svg "Figure 4.1 · Anatomy of an MC4-style connector pair. The metal contact is crimped onto the conductor, pushed into the housing until it clicks, then sealed by tightening the cap nut.")

Making a field connection correctly:

1. Strip the conductor to the exact length the instructions specify.
2. Crimp the contact with the **manufacturer-specified crimp tool and die** for that contact and wire size. A good crimp is gas-tight; a bad one heats up.
3. Push the contact into the housing until it clicks; tug-test it.
4. Tighten the cap nut to specification with the manufacturer's tools (it seals out water and grips the cable).
5. Mate the pair until the latches click, and confirm with a pull.

:::danger Don't mix connector brands
Two connectors that look identical and snap together may be made by different manufacturers with different metals, tolerances and plastics. Mated mismatched connectors are a well-known cause of overheating, arcing and roof fires. Each connector is listed for mating with specific counterparts; NEC 110.3(B) requires following that listing. When a module comes with one brand and your field connectors are another, use a properly listed adapter or replace the module's connectors per the module manufacturer's instructions. And never unmate a connector carrying current.
:::

## Test instruments

### Digital multimeter and CAT ratings

A **digital multimeter (DMM)** measures voltage, resistance, continuity and (with care) current. For PV you'll mostly measure **DC voltage**: string Voc, polarity, and voltage to ground.

Meters are rated by **[[CAT rating]]** (measurement category, from IEC 61010) and a voltage. The category describes the location's exposure to transient voltage spikes: the closer to the utility source, the more energy a spike can carry.

![Diagram of a building electrical system from the utility service to outlets, labeled CAT IV at the service and meter, CAT III at panels, inverter and PV combiner, CAT II at plug-in loads](images/ch04-meter-cat.svg "Figure 4.2 · Measurement categories. Use a meter and leads rated for the highest category and voltage where you'll measure. For PV DC circuits, also check the meter's DC voltage rating.")

- **CAT IV** — origin of the installation: utility service, meter base, service entrance conductors.
- **CAT III** — building distribution: panelboards, feeders, inverters, combiner boxes, fixed equipment.
- **CAT II** — receptacle-connected loads.

For most PV work you want at least **CAT III 1000 V** (and CAT IV 600 V for service work). The meter's DC voltage range must exceed the maximum system voltage: residential systems are usually limited to 600 V, and many commercial systems run up to 1,000 V DC, so a 600 V meter is not enough. Utility systems at 1,500 V DC need meters rated for it. The leads matter too: a CAT III 1000 V meter with unrated leads is only as safe as the leads.

### Clamp meter (DC-capable)

A **clamp meter** measures current by clamping around one conductor, without breaking the circuit. Many inexpensive clamp meters measure **AC only**. For PV strings you need a **DC-capable** (Hall-effect) clamp. Use it to confirm a string is producing current, to compare strings, and, critically, to confirm **zero current before unplugging a connector**. Zero the DC clamp before each measurement.

### Insulation resistance tester

An **insulation resistance tester** (often called a megger, after a brand) applies a high DC test voltage (commonly 500 or 1,000 V) between conductors and ground and reports resistance in megohms. High readings mean the insulation is good; low readings reveal nicked wires, water in junction boxes or damaged modules. It's a standard commissioning and troubleshooting test (Chapters 12 and 16). Because it applies high voltage, only use it on isolated circuits, following the procedure you've been trained on.

### IV curve tracer and irradiance meter

An **IV curve tracer** sweeps a string from short circuit to open circuit and plots its actual IV curve. Compared with the expected curve, it exposes shading, mismatch, failed bypass diodes and high resistance. It's paired with an **irradiance meter** (a reference cell or pyranometer, reading W/m²) and a **temperature sensor** on the module's back, so measurements can be compared with datasheet values corrected to the actual conditions.

Simple irradiance meters are also handy on their own: if the irradiance meter reads 500 W/m², you expect roughly half the STC current.

## Reading a module datasheet

The **datasheet** is the manufacturer's summary of a module's electrical, thermal and mechanical ratings. Every calculation you'll do in Part 2 (string sizing, conductor sizing, fuse sizing) starts here. The **installation manual** is a separate, longer document with mounting and wiring rules; the datasheet gives you the numbers.

![An annotated datasheet for the fictional Example 400 W module, with callouts pointing to the STC table, NMOT table, temperature coefficients, maximum system voltage, series fuse rating, mechanical loads and certifications](images/ch04-datasheet-annotated.svg "Figure 4.3 · An annotated datasheet for the fictional Example 400 W module used throughout this book. Real datasheets differ in layout but contain the same information.")

### Electrical data at STC

The main table lists the values measured at **[[STC]]** (1,000 W/m², 25 °C cell, AM1.5):

| Parameter | Example 400 W | What you use it for |
|---|---|---|
| Maximum power, Pmax | 400 W | System size (kW DC), production estimates |
| Power tolerance | 0 / +5 W | Positive-only tolerance means no module tests below 400 W |
| Voltage at maximum power, Vmp | 30.8 V | Minimum string length (inverter MPPT window) on hot days |
| Current at maximum power, Imp | 13.0 A | Operating current |
| Open-circuit voltage, Voc | 37.0 V | Maximum string voltage on cold days (NEC 690.7) |
| Short-circuit current, Isc | 13.8 A | Conductor and fuse sizing (NEC 690.8) |
| Module efficiency | 20.5% | Comparing modules; more watts per square meter |

### Electrical data at NMOT

The second table repeats the main values at **[[NMOT]]** (800 W/m², 20 °C ambient, 1 m/s wind). Our example: Pmax 301 W, Vmp 29.0 V, Imp 10.4 A, Voc 34.9 V, Isc 11.1 A, NMOT 45 °C ± 2 °C. These help you understand real-world output: on a typical sunny day the module won't make 400 W.

### Temperature coefficients

The datasheet gives three **temperature coefficients**, in %/°C (some give mV/°C or mA/°C):

- **Pmax: −0.34 %/°C** — power loss per degree of cell temperature above 25 °C.
- **Voc: −0.26 %/°C** — used for cold-temperature voltage correction.
- **Isc: +0.048 %/°C** — current rises very slightly with heat.

### Maximum system voltage and series fuse rating

- **[[Maximum system voltage]]: 1,000 V DC (UL)** — the highest voltage the module's insulation and connectors are listed for. Your temperature-corrected string Voc must stay below this *and* below the inverter's maximum input voltage *and* any code limit (residential rooftop systems on one- and two-family dwellings are generally limited to 600 V by NEC 690.7). Whichever is lowest governs.
- **[[Maximum series fuse rating]]: 25 A** — the largest overcurrent device that may protect the module. If enough strings are paralleled that a fault could back-feed more current than this through one module, each string needs a fuse rated no higher than this value. [Chapter 8](#/ch/ch08) covers when fuses are required.

### Mechanical data and load ratings

- **Dimensions and weight** (1,722 × 1,134 × 30 mm, 21.5 kg) — for layout, setbacks, roof loading and handling.
- **Cells:** 108 half-cut monocrystalline (equivalent to a 54-cell module).
- **Mechanical load ratings:** for example **5,400 Pa front (snow) / 2,400 Pa rear (wind uplift)**, *test loads*. Manufacturers often state lower *design* loads after a safety factor, and the ratings apply only with the clamping zones and methods shown in the installation manual. Clamp in the wrong place and the rating no longer applies.
- **Junction box, cable length and connector type** — tells you whether leads reach the next module and which connector brand you must mate.
- **Fire classification** (for example Type 1 or Type 2 in UL 61730) — the roof-system fire rating depends on the module type plus the racking listed with it.

### Certifications

- **UL 61730** — the North American module **safety** standard (it replaced UL 1703). A module listed to UL 61730 by a Nationally Recognized Testing Laboratory is what NEC 690.4(B) expects (PV equipment must be listed or evaluated for the application).
- **IEC 61215** — design qualification and durability testing (thermal cycling, damp heat, hail, mechanical load).
- **IEC 61730** — the international safety equivalent.
- Other marks: UL 2703 is for racking and bonding systems (not modules); you'll see it in [Chapter 14](#/ch/ch14).

:::tip Always use the datasheet for the exact model
Module families share a datasheet with several power classes (395, 400, 405 W). Each column has different Voc, Isc and Vmp values. Read across the column that matches the label on the back of the module you're installing, and check the label itself: it carries the key ratings too.
:::

### Worked example: pulling numbers from the datasheet

A designer hands you a plan for 12 Example 400 W modules in one string. The site's lowest expected ambient temperature (ASHRAE extreme annual minimum) is −15 °C. The inverter's maximum DC input is 600 V. Is the string OK, and what's the expected hot-day Vmp?

**Step 1 — Find the inputs.** From the datasheet: Voc = 37.0 V, Voc coefficient = −0.26 %/°C, Vmp = 30.8 V, max system voltage 1,000 V, Pmax coefficient −0.34 %/°C.

**Step 2 — Cold-temperature Voc.** ΔT = −15 − 25 = −40 °C. Correction = −0.26 × −40 = +10.4 %. Module Voc = 37.0 × 1.104 = **40.85 V**.

**Step 3 — String Voc.** 12 × 40.85 = **490.2 V**. That's under the inverter's 600 V and the module's 1,000 V. ✓

**Step 4 — Check how many more modules would fit.** 600 ÷ 40.85 = 14.7, so **14 modules** is the maximum per string with this inverter at −15 °C. (Chapter 7 does this formally; NEC 690.7 also allows other methods.)

**Step 5 — Hot-day Vmp.** Datasheets often don't list a Vmp coefficient; a common approximation uses the Pmax coefficient. At a 70 °C cell temperature: ΔT = +45 °C, change = −0.34 × 45 = −15.3 %. Vmp ≈ 30.8 × 0.847 = 26.1 V per module, × 12 = **313 V**. The designer then checks that this stays above the inverter's minimum MPPT voltage.

{{widget:string-sizing voc=37.0 coeff=-0.26 tmin=-15 vmax=600}}

## Check your understanding

```quiz
Q: Why does the NEC (110.14(D)) require a calibrated torque tool for terminals with a specified torque?
- To speed up installation
* Loose or over-tightened terminals overheat or damage conductors; a calibrated tool achieves the specified value
- Because impact drivers are illegal on job sites
- So inspectors can count fasteners
> Incorrect torque is a leading cause of hot connections and failures. The code requires achieving the manufacturer's torque with a calibrated tool.

Q: Two connectors from different manufacturers snap together firmly. May you use them as a mated pair?
- Yes, if they latch
- Yes, if both say "MC4-compatible"
* No, unless they're listed and specified by the manufacturer(s) for mating with each other
- Yes, with electrical tape over the joint
> Intermating different brands violates their listings (NEC 110.3(B)) and is a known fire cause.

Q: Which datasheet value is used for cold-temperature maximum string voltage?
- Vmp
- Isc
* Voc with its temperature coefficient
- Pmax
> Maximum voltage occurs at open circuit on the coldest day, so you correct Voc using its temperature coefficient.

Q: You'll measure string voltage on a 1,000 V commercial system. Your meter is rated CAT III 600 V. You should…
- Use it carefully with one hand
* Use a meter (and leads) rated for at least the system's maximum DC voltage and the location's category
- Use the meter's highest range
- Measure only half the string at a time
> The meter's voltage and category rating must equal or exceed what it will be exposed to.

Q: The datasheet says "Maximum series fuse rating: 25 A". This tells you…
- The module produces 25 A
* The largest overcurrent protective device allowed to protect the module
- The inverter's input fuse size
- The wire must be rated 25 A
> It's the maximum OCPD rating that protects the module from reverse fault current.

Q: What does a DC-capable clamp meter let you confirm before unplugging a PV connector?
- That the module is grounded
- That the voltage is zero
* That no current is flowing in the conductor
- That the connector is the right brand
> Connectors must never be separated under load; a DC clamp reading of zero confirms no current is flowing.
```
