---
id: ch11
number: 11
part: 2
title: Interconnection (Article 705)
lede: Where and how the inverter connects to the building's electrical system decides whether a panel upgrade is needed, how big the system can be, and whether the utility will sign off. Here are the 120% rule, supply-side taps and the path to permission to operate.
minutes: 24
nec: 705.11 · 705.12 · 705.13 · 705.28 · 705.30
sources:
  - NFPA 70 (NEC) 2023 | Art. 705 Parts I and II (705.11, 705.12, 705.13, 705.28, 705.30) | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - IAEI Magazine: Supply side PV system connections | The solution for larger PV on dwellings | https://iaeimagazine.org/columns/photovoltaic/supply-side-pv-system-connections-the-solution-for-larger-pv-installations-on-dwellings/
  - IAEI Magazine: Connecting PV power systems to the utility, two options | Load side vs. supply side | https://iaeimagazine.org/columns/photovoltaic/connecting-photovoltaic-power-systems-to-the-utility-two-options/
  - EC&M: NEC requirements for interconnected power sources | 705.11 service-conductor rules, 705.12 | https://www.ecmweb.com/national-electrical-code/code-basics/article/55136607/nec-requirements-for-interconnected-power-sources
  - Mike Holt Forum: 120% rule and end-of-busbar (2023 numbering discussion) | 705.12(B)(2) and (B)(3) in 2023 | https://forums.mikeholt.com/threads/120-rule-and-end-of-busbar.2580629
  - Mike Holt: 2020 NEC 705.13 power control systems (PDF) | PCS current limits | https://www.mikeholt.com/files/PDF/20_SOLAR_705.13.pdf
  - City of Phoenix: Technical review on PCS (705.13) | AHJ acceptance of PCS | https://www.phoenix.gov/content/dam/phoenix/pddsite/documents/trt/external/dsd_trt_pdf_00238.pdf
  - NREL: Model interconnection procedures | Utility interconnection process overview | https://nrel.gov/grid/ieee-standard-1547/model-interconnection-procedures
  - Solar Power World: States can use updated guide to streamline interconnection rules | IREC 2023 Model Procedures | https://www.solarpowerworldonline.com/2023/08/states-can-use-updated-guide-streamline-clean-energy-interconnection-rules/
---

So far the inverter has made AC power. Now that power has to join the building's wiring and, through the service, the utility grid. Article 705 (Interconnected Electric Power Production Sources) governs that connection. For a new installer, it decides three practical things:

1. **Can the existing main panel take the solar breaker**, or does the customer need a panel upgrade, a main breaker derate or a supply-side connection?
2. **How big can the system be** without overloading the panel's busbar?
3. **What paperwork** gets the utility to let you turn it on?

:::danger Interconnection work is live-service work
Load-side and especially supply-side connections are made in service equipment where the utility conductors are *always* energized unless the utility pulls the meter or opens its disconnect. Arc-flash and shock hazards are severe. This work is done by qualified, licensed electricians with proper PPE, often with the utility coordinating a disconnect. As an apprentice you observe and assist under supervision. See [Chapter 2](#/ch/ch02).
:::

## Load side vs. supply side: where can the inverter connect?

The **service disconnect** (usually the main breaker) divides the building's wiring into two worlds:

- **Supply side (line side):** between the utility meter and the main breaker. These conductors are **service conductors**. They're protected only by the utility's transformer fuse, which isn't designed to protect your equipment.
- **[[Load-side connection|Load side]]:** everything after the main breaker: the main panel busbar, feeders, subpanels and branch circuits.

![Two single-line diagrams side by side. Left, LOAD-SIDE CONNECTION (705.12): the utility feeds a meter, then a 200 A main breaker at the top of a 200 A busbar; branch breakers hang off the busbar, and a 40 A PV backfed breaker sits at the bottom (opposite end) of the busbar, connected to an AC disconnect and the inverter. A note says the busbar is limited by the 120% rule. Right, SUPPLY-SIDE CONNECTION (705.11): the utility feeds a meter, then a tap between the meter and the main breaker leads to a fused PV disconnect (service-rated), then to the inverter. The 200 A main and busbar are unchanged. A note says the size is limited by the service conductor and service rating, not the busbar.](images/ch11-load-vs-supply-side.svg "Figure 11.1 · Load-side vs. supply-side interconnection. A load-side connection lands on the panel busbar (705.12); a supply-side connection taps the service conductors ahead of the main (705.11).")

| | Load-side (705.12) | Supply-side (705.11) |
|---|---|---|
| Where | Backfed breaker in a panel, or a feeder tap after the main | Between the meter and the service disconnect |
| Typical limit | Busbar/conductor rating, 120% rule | Service conductor ampacity and service rating |
| Effort | Easiest: one breaker | Requires a service-rated fused disconnect, often a utility disconnect and permit |
| Common use | Most residential systems up to ~7.6–11.4 kW on 200 A panels | Larger residential, panels with no room, small commercial |

## Load-side connections and the 120% rule (705.12)

### Why a busbar can be overloaded

A panel's **[[busbar]]** is rated for a certain current (for example 200 A). With utility power alone, the main breaker at the top protects the busbar: total current can never exceed 200 A without the main tripping.

Add a solar breaker and the busbar now has **two sources**: the utility through the main, and the inverter through the backfed breaker. Picture a busbar with the main at the top and the solar breaker *right next to it*. Loads below could draw 200 A from the utility plus inverter current, and the busbar section below the two feeds could carry more than 200 A while neither breaker trips. That's the overload Article 705 prevents.

Put the solar breaker at the **opposite end** from the main, and the currents enter from both ends. No single point on the busbar sees more than the larger of the two contributions. Because busbars have some thermal margin, the NEC allows a **20% allowance** for this arrangement.

![Drawing of a vertical panelboard busbar. A 200 A main breaker at the top feeds the bus from the utility (current arrow downward). A 40 A PV backfed breaker at the very bottom feeds inverter current upward. Branch load breakers line both sides of the bus in between. Arrows show utility current decreasing down the bus and PV current decreasing up the bus, so no point exceeds the bus rating. Beside it, a box with the formula: Main OCPD + 1.25 × inverter output current ≤ 1.2 × busbar rating, and the example 200 + 1.25 × 31.7 = 239.6 A ≤ 240 A. A required warning label near the PV breaker reads 'WARNING: POWER SOURCE OUTPUT CONNECTION. DO NOT RELOCATE THIS OVERCURRENT DEVICE.'](images/ch11-busbar-opposite-end.svg "Figure 11.2 · The 120% rule. With the PV breaker at the opposite end of the busbar from the main, currents enter from both ends and no point on the bus is overloaded.")

### The busbar options in 705.12

The 2023 NEC gives several ways to qualify a panelboard busbar for a load-side connection. The three you'll use most:

1. **The 100% option.** 125% of the inverter output current + the rating of the OCPD protecting the busbar ≤ **100%** of the busbar ampacity. Breaker location doesn't matter. *(705.12(B)(1) in 2023.)*
2. **The [[120% rule]].** 125% of the inverter output current + the rating of the OCPD protecting the busbar ≤ **120%** of the busbar ampacity, **and** the PV breaker is at the **opposite end** of the busbar from the main (supply) breaker, **and** a permanent warning label next to the PV breaker says not to relocate it. *(705.12(B)(2) in 2023; it was 705.12(B)(3)(2) in 2020 and 705.12(B)(2)(3)(b) in 2017.)*
3. **The sum rule ("100% of breakers").** The sum of the ratings of **all** overcurrent devices on the busbar, both loads and sources, **not counting** the main breaker protecting the busbar, must not exceed the busbar ampacity. A label is required warning not to add load breakers. *(705.12(B)(3) in 2023.)*

705.12(B) also contains options for **center-fed panelboards** in dwellings (where the PV breaker may be at either end of the busbar if the 120% calculation is met, but not near the center feed), and for connections designed under engineering supervision. Section numbers have moved between editions, so cite the edition your AHJ enforces.

:::code NEC 705.12 · The 120% rule in one line
**Main OCPD + 1.25 × inverter continuous output current ≤ 1.2 × busbar rating** (PV breaker at the opposite end from the main, plus warning label). Use the inverter's **continuous output current from the datasheet**, times 1.25, *not* the backfed breaker size. Since the 2017 NEC the rule uses 125% of the inverter output current rather than the breaker rating.
:::

### Inverter output current and the backfed breaker

- **Inverter output circuit current** = the inverter's rated **maximum continuous output current** (datasheet). For a 7.6 kW, 240 V inverter that's about 31.7 A (many datasheets round to 32 A).
- Because inverter output is **continuous** (3 hours or more), conductors and the OCPD are sized at **125%** of that current (705.28 and 705.30): 1.25 × 31.7 A = 39.6 A, so use a **40 A** breaker (never more than the inverter's maximum OCPD).
- The [[backfed breaker]] must be **suitable for backfeeding**. Breakers marked "Line" and "Load" aren't. Plug-in breakers backfed by listed interactive inverters don't need the extra hold-down fastener that 408.36(D) otherwise requires for backfed breakers.
- Microinverter or multiple-inverter systems: add the continuous output currents of all inverters on the busbar, then multiply by 1.25.

### Worked example 1: 200 A busbar, 200 A main

**Known:** Main panel with a 200 A busbar and a 200 A main breaker at the top. Customer wants a **7.6 kW** inverter (max continuous output 31.7 A at 240 V). Later the salesperson asks about a **9.6 kW** inverter (40.0 A).

**Find:** Do they pass the 120% rule? What's the largest inverter current allowed?

**Rule:** 200 + 1.25 × I_inv ≤ 1.2 × 200.

**Solve:**
1. Busbar allowance: 1.2 × 200 A = **240 A**.
2. Room for PV: 240 A − 200 A = **40 A** (this is 125% of the inverter current).
3. Max inverter continuous current: 40 A ÷ 1.25 = **32 A** (about 7.68 kW at 240 V).
4. 7.6 kW: 200 + 1.25 × 31.7 = 200 + 39.6 = **239.6 A ≤ 240 A** ✔ (with the breaker at the opposite end, plus the label).
5. 9.6 kW: 200 + 1.25 × 40.0 = 200 + 50.0 = **250 A > 240 A** ✘

**Check:** 7.6 kW passes by only 0.4 A, which is why 7.6 kW is such a common residential inverter size for 200 A/200 A panels. The 9.6 kW fails, so it needs one of the alternatives in the next section.

{{widget:busbar-120 bus=200 main=200 inverter=31.7}}

### Worked example 2: 225 A busbar, 200 A main

Many panels have a **225 A busbar with a 200 A main**. That "extra" busbar rating is valuable.

**Known:** 225 A busbar, 200 A main at the opposite end. Proposed **11.4 kW** inverter, 47.5 A continuous output at 240 V.

**Solve:**
1. Busbar allowance: 1.2 × 225 A = **270 A**.
2. Room for PV: 270 − 200 = **70 A**, so the max inverter current = 70 ÷ 1.25 = **56 A** (≈ 13.4 kW at 240 V).
3. Check 11.4 kW: 200 + 1.25 × 47.5 = 200 + 59.4 = **259.4 A ≤ 270 A** ✔
4. Backfed breaker: 1.25 × 47.5 = 59.4 A, so use a **60 A** breaker (if the inverter allows 60 A max OCPD).

**Check:** The same 9.6 kW inverter that failed in Example 1 passes easily here: 200 + 50 = 250 A ≤ 270 A. Always read the panel's label for the **busbar** rating. Don't assume it equals the main breaker.

### Sum-rule example

A 200 A busbar in a small house has load breakers totaling 140 A (excluding the main). Adding a 40 A PV breaker gives 180 A ≤ 200 A, so it passes the sum rule even with the PV breaker next to the main. Most full panels fail this test quickly, which is why the 120% rule is the everyday tool.

## When the 120% rule fails: options

### Main breaker derate

If the loads allow it, you can **replace the main breaker with a smaller one** to open up room on the busbar. With a 200 A busbar and a 175 A main: 240 − 175 = 65 A, so the max inverter current = 65 ÷ 1.25 = **52 A**. The 9.6 kW inverter from Example 1 now passes: 175 + 50 = **225 A ≤ 240 A** ✔.

:::warning A derate needs a load calculation
A smaller main breaker reduces how much the house can draw from the utility. Before you derate, a **[[load calculation]] per Article 220** must show the building's calculated load fits the new main rating. Never derate to "make the solar fit" without that check. Many AHJs require the calculation in the permit set, and a customer who later adds an EV charger or heat pump can end up with nuisance trips.
:::

### Other common solutions

- **Panel upgrade:** replace the main panel with one that has a higher busbar rating (e.g., 225 A bus/200 A main), or one designed with a dedicated PV/solar-ready breaker space.
- **Supply-side connection (705.11):** bypass the busbar entirely (next section).
- **Feeder or subpanel connections:** connect on a feeder (for example in a subpanel feeder or with a listed feeder tap), applying the feeder and tap ampacity rules in 705.12.
- **[[Power control system]] (PCS, 705.13):** a listed system that monitors currents and limits inverter or battery output, so the busbar or conductor never exceeds its rating. The **PCS-controlled current** (the setpoint) can be used in the 705.12 calculations instead of the inverter's full rating. PCS equipment is listed (for example to the UL 1741 PCS requirements), and the settings must be protected from unauthorized changes. PCS is increasingly used with batteries and large inverters. Commentary on the 2026 NEC reports that PCS requirements were reorganized; check your adopted edition.

## Supply-side connections (705.11)

A **[[supply-side connection]]** connects the inverter output to the service conductors between the meter and the service disconnect. The 2023 NEC renamed 705.11 **"Source Connections to a Service"** and made clear that the conductors from the tap point to the PV disconnect **are service conductors**, with all the service-conductor rules that brings.

Key points (2023):

- **Size limit:** the sum of the power source continuous output ratings can't exceed the **service rating** (705.11(A)). A 200 A service can't host more than 200 A of inverter continuous output on the supply side.
- **Conductors:** sized at no less than 125% of the inverter continuous output current, and commentary on 705.11(B) gives a minimum of **6 AWG copper or 4 AWG aluminum**.
- **Overcurrent protection and disconnect:** the PV disconnect acts like a second service disconnect. It's typically a **fused, service-rated** disconnect located near the tap point, with overcurrent protection determined under Article 230 Part VII.
- **The tap itself** must not violate any equipment listing. Use listed connectors such as insulation-piercing taps on service conductors, or the listed line-side tap provisions of a meter-main. Never double-lug the main breaker terminals unless they're listed for two conductors.
- **Bonding and grounding:** the PV service disconnect enclosure is bonded like service equipment (2023 added specific bonding and grounding requirements in 705.11).
- **Utility coordination:** most utilities require notification, and many require the meter pulled or their disconnect opened to work on service conductors.

**When it makes sense:** a 200 A/200 A panel with an 11.4 kW inverter (59.4 A at 125%), when a panel upgrade costs more than a supply-side disconnect. It's also the usual fix when the main panel has no free breaker space at all.

:::field Read the panel label first
Before any design, take a clear photo of the panel's label (busbar rating, manufacturer, model, short-circuit rating) and the main breaker. Note whether the panel is **center-fed** (main breaker in the middle of the busbar), whether there's space at the end opposite the main, and whether the breakers are the listed type for that panel. A designer can't apply the 120% rule from a blurry photo, and a wrong busbar assumption can cost a panel upgrade on install day.
:::

## The utility interconnection process

Even a code-perfect installation can't export until the utility approves it. The details vary by state and utility, but the sequence is usually:

![Five-step horizontal timeline: 1 Application (one-line diagram, site plan, datasheets, UL 1741 SB); 2 Approval to install (utility screens the feeder, may set limits); 3 Install and AHJ inspection; 4 Meter exchange or witness test; 5 PTO, Permission to Operate, when normal export begins. A red banner warns not to energize for normal export before PTO.](images/ch11-utility-process.svg "Figure 11.3 · The typical utility interconnection sequence. Inspection approval comes from the AHJ; permission to export comes from the utility.")


1. **Application.** Submit the interconnection application with the one-line diagram, site plan, equipment datasheets (inverter certifications such as UL 1741 SB), and system size. Small inverter systems usually go through a **simplified or Level 1** review. IREC's 2023 Model Interconnection Procedures, which many states use as a template, recommend this simplified path for certified inverter-based systems in the tens-of-kilowatts range.
2. **Approval to install.** The utility reviews the circuit for capacity, sometimes requiring upgrades or export limits on crowded feeders.
3. **Install and AHJ inspection.** The local building department inspects to the adopted NEC and issues final sign-off.
4. **Meter exchange and/or witness test.** The utility installs a **bi-directional (net) meter** and may witness the commissioning.
5. **[[PTO|Permission to Operate (PTO)]].** The written approval to energize and export. **Don't turn the system on for export before PTO**, other than brief commissioning tests the utility allows. Unauthorized operation can violate the interconnection agreement.

### Net metering and its variations

- **[[Net metering]]:** exported energy offsets imported energy, often at the full retail rate, over a billing cycle.
- **Net billing / successor tariffs:** exported energy is credited at a lower rate (sometimes time-varying), which makes self-consumption and batteries more valuable.
- **Export limits:** some utilities cap export (for example to zero or a fixed kW). This is enforced with a PCS or inverter settings.

Rules change frequently, so always check the current tariff before promising savings to a customer.

## Check your understanding

```quiz
Q: A panel has a 200 A busbar and a 200 A main breaker. What is the largest inverter continuous output current allowed by the 120% rule?
- 40 A
* 32 A
- 48 A
- 20 A
> 1.2 × 200 = 240 A; 240 − 200 = 40 A of room. That 40 A is **125%** of the inverter current, so 40 ÷ 1.25 = **32 A**.

Q: Under the 120% rule, where must the PV backfed breaker be located?
- Directly below the main breaker
- Anywhere on the busbar
* At the opposite end of the busbar from the main (supply) breaker
- In a separate subpanel only
> The opposite-end location means utility and PV currents enter from both ends, so no point on the busbar exceeds its rating. A warning label is required so nobody moves it later.

Q: A 225 A busbar has a 200 A main. Does an inverter with 47.5 A continuous output pass the 120% rule?
* Yes: 200 + 59.4 = 259.4 A ≤ 270 A
- No: 200 + 47.5 × 1.25 exceeds 225 A
- Yes, but only if the main is derated to 175 A
- No, a 225 A busbar can't use the 120% rule
> 1.2 × 225 = 270 A. 1.25 × 47.5 = 59.4 A. 200 + 59.4 = 259.4 A, which is ≤ 270 A, so it passes.

Q: What must be done before reducing (derating) a main breaker from 200 A to 175 A to fit a solar breaker?
- Nothing; derating is always allowed
- Add a second main breaker
* Perform a load calculation showing the building's load fits the smaller main
- Install a supply-side tap instead
> A smaller main limits how much the house can draw. An **Article 220 load calculation** must show the calculated load fits the new main rating.

Q: In the 2023 NEC, what are the conductors between a supply-side tap and the PV disconnect considered?
- Feeder conductors
- PV output circuit conductors
* Service conductors
- Branch circuit conductors
> 705.11 (2023) treats them as **service conductors**, so service-conductor rules apply, including overcurrent protection under Article 230 Part VII.

Q: When may a homeowner turn on their grid-tied PV system for normal export?
- As soon as the installer finishes wiring
- After the AHJ inspection passes
* After the utility issues Permission to Operate (PTO)
- After the first electric bill arrives
> The AHJ inspection is required, but export starts only after the utility issues **PTO** (often after a meter exchange or witness test).
```
