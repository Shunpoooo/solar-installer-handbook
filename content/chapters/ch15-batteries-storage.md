---
id: ch15
number: 15
part: 3
title: Batteries & Energy Storage
lede: A battery turns a solar system from "makes power when the sun shines" into "has power when you need it," and it also brings new electrical, fire and code requirements that an installer has to understand before touching one.
minutes: 24
nec: 706 · 480 · 710 · 705 · UL 9540 · NFPA 855 · IRC R328 (2021) / R330 (2024)
sources:
  - NFPA 70 (NEC) 2023 | Art. 706 Energy Storage Systems, 480 Stationary Standby Batteries, 710 Stand-Alone Systems, 705 Interconnected Power Production Sources | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - NFPA 855 | Standard for the Installation of Stationary Energy Storage Systems | https://www.nfpa.org/codes-and-standards/nfpa-855-standard-development/855
  - NFPA blog: Residential energy storage system regulations | NFPA 855 / IRC limits for dwellings | https://www.nfpa.org/news-blogs-and-articles/blogs/2021/10/01/residential-energy-storage-system-regulations
  - UL Q&A: Marking energy storage systems for residential use | UL 9540 20 kWh residential unit limit; UL 9540A when units are closer than 3 ft | https://www.ul.com/news/qa-marking-energy-storage-systems-residential-use
  - UL Code Authorities: ESS separation and maximum quantities, 2021 residential requirements | 20 kWh unit, 40/80 kWh aggregate by location | https://code-authorities.ul.com/wp-content/uploads/sites/46/2021/08/ESS-Separation-Max-Quantities-2021-Residential-Requirements-002_TLrev_08272021-002.pdf
  - PNNL Building America: Design and installation of electrical energy storage systems, code compliance brief | IRC ESS location requirements | https://basc.pnnl.gov/code-compliance/design-and-installation-electrical-energy-storage-systems-code-compliance-brief
  - ICC 2021 International Residential Code | R328 Energy storage systems (renumbered R330 in the 2024 IRC) | https://codes.iccsafe.org/content/IRC2021P2/chapter-3-building-planning
  - Sandia National Laboratories: Energy storage safety | Thermal runaway and ESS safety research | https://www.sandia.gov/ess/
---

For years, a grid-tied solar system had one job: make energy during the day and push the extra to the grid. When the grid went down, the inverter shut off (that's the anti-islanding protection from [Chapter 10](#/ch/ch10)) and the house went dark, even with sun on the roof. Batteries change that. They're now part of a large share of residential sales, so every installer needs to understand them.

Batteries are also the most hazardous equipment you'll install. They store a lot of energy in a small box, can't be fully "turned off," and can catch fire if they're damaged, defective or installed wrong. This chapter covers how they work, how to talk about them correctly, the codes that govern them, and a worked sizing example.

:::danger Batteries are always energized
A battery's terminals are live even when every breaker and disconnect is off, and a short circuit across a battery can deliver thousands of amps in an instant, enough to vaporize a wrench and cause severe burns. Work on ESS only after manufacturer-specific training ([Chapter 2](#/ch/ch02/battery-hazards-a-preview) previews the hazards) and under qualified supervision, use insulated tools, remove rings and watches, and follow the manufacturer's shutdown and lockout procedure exactly. This handbook supplements hands-on training. It does not replace it.
:::

## Why add storage?

Customers buy batteries for three main reasons, and the reason changes how the system is designed:

1. **Backup power.** Keep important loads (refrigerator, lights, internet, well pump, medical equipment) running during outages. The system must be able to **[[island]]**: disconnect from the grid and run the house by itself.
2. **Self-consumption.** Store daytime solar instead of exporting it, and use it in the evening. This matters most where the utility pays little for exported energy (net billing instead of full net metering).
3. **Time-of-use (TOU) savings.** Charge from solar when energy is cheap and discharge during the expensive evening peak. Some utilities and programs also pay battery owners to discharge during grid emergencies (often called virtual power plant or demand response programs).

Most residential batteries do all three, switching modes by schedule or app setting. Ask the customer which matters most. A backup-first customer needs enough reserve kept in the battery at all times. A TOU customer wants it emptied every evening.

## Battery basics: kWh, kW, DoD and efficiency

### kWh vs kW: the tank and the faucet

These two units are the most commonly confused numbers in storage sales, and getting them wrong leads to unhappy customers.

- **Energy capacity, in kWh** (kilowatt-hours), is *how much* the battery stores: the size of the tank. A 13.5 kWh battery could, in theory, run a 1 kW load for 13.5 hours.
- **Power rating, in kW** (kilowatts), is *how fast* it can deliver energy: the size of the faucet. A battery rated 5 kW continuous can run loads totaling 5 kW at once, no matter how full it is.

A battery can have plenty of kWh but not enough kW to start a well pump or run a central air conditioner. Motors also draw a short **surge** (several times their running current) when they start, so check the battery/inverter's **peak or surge rating** too. Both numbers have to fit the customer's loads.

### Depth of discharge and usable capacity

**[[Depth of discharge]]** (DoD) is how much of the battery's capacity is used, as a percentage. Draining a 10 kWh battery down to 2 kWh left is 80% DoD. Using batteries more deeply wears them out faster, so manufacturers set limits:

- **Usable capacity** = nominal capacity × allowed DoD. Many lithium products list their usable capacity directly on the datasheet; others list nominal capacity and a DoD. Read which one you're looking at.
- Lithium iron phosphate batteries are typically designed to use most of their capacity every day. Lead-acid batteries last far longer if they're routinely discharged only to around **50%**.

### Round-trip efficiency

Charging and discharging a battery loses some energy as heat in the battery and the power electronics. **[[Round-trip efficiency]]** is energy out divided by energy in. If you put in 10 kWh and get back 9 kWh, the round-trip efficiency is 90%. Datasheets state whether it's measured at the DC battery terminals or AC-to-AC through the inverter (AC numbers are lower because they include the inverter's losses). Lithium systems are typically far more efficient than lead-acid.

### Cycle life and warranties

A **cycle** is one full charge and discharge. Manufacturers warrant batteries for a number of years, a total energy throughput (MWh), or a remaining capacity (for example, a percentage of original capacity at the end of the warranty), whichever comes first. Read the warranty terms: they often depend on temperature, installation per the manual, and staying connected to the internet for monitoring.

## Battery chemistries

| | **LFP** (lithium iron phosphate) | **NMC** (lithium nickel manganese cobalt oxide) | **Lead-acid** (flooded, AGM, gel) |
|---|---|---|---|
| Energy density | Moderate | High (smaller and lighter for the same kWh) | Low (large and heavy) |
| Thermal stability | Best of the lithium types; higher temperature before thermal runaway | Lower thermal runaway onset; more energetic failures | Doesn't undergo lithium-style thermal runaway, but flooded types vent hydrogen gas when charging |
| Cycle life | Long; thousands of cycles | Good, typically less than LFP | Short when deeply cycled |
| Usable DoD | High | High | About 50% for long life |
| Maintenance | None (sealed, managed by BMS) | None (sealed, managed by BMS) | Flooded: watering, ventilation, equalizing. Sealed: less |
| Where you'll see it | Most new residential ESS | Some residential ESS, many EVs | Older off-grid systems, telecom, standby UPS |

Every lithium battery system has a **[[BMS]]** (battery management system): electronics that monitor each cell's voltage and temperature, balance the cells, and disconnect the battery if anything goes out of range. The BMS is a critical safety device. Never bypass it.

:::field The "it's just a big phone battery" myth
A new tech once picked up a residential lithium battery module with a cracked case after it fell off a dolly, and wanted to "see if it still works." The crew lead stopped him. Physically damaged lithium cells can short internally and go into thermal runaway hours or days later. The module was isolated outdoors, away from the building, and the manufacturer's damaged-battery procedure was followed. Treat any dropped, dented, swollen or water-damaged battery as hazardous until the manufacturer says otherwise.
:::

## How storage connects: AC-coupled vs DC-coupled

There are two main ways to add a battery to a solar system. The difference is **where** the battery joins the circuit, before or after the solar energy is converted to AC.

![Two block diagrams. Top, AC-coupled: PV array to a PV inverter that makes AC, into the main panel. Separately, a battery connects to its own battery inverter, which also connects on the AC side. Solar energy stored in the battery goes through two conversions, DC to AC then AC to DC, and a third back to AC when it is used. Bottom, DC-coupled: PV array and battery both connect on the DC side of a single hybrid inverter through a charge controller or DC-DC converter, and one inverter feeds the AC panel, so solar charges the battery without leaving DC.](images/ch15-ac-dc-coupled.svg "Figure 15.1 · AC-coupled systems add a battery with its own inverter next to an existing PV inverter. DC-coupled systems share one hybrid inverter, so solar charges the battery directly on the DC side.")

### AC-coupled

The battery has its **own battery inverter** (often built into the battery cabinet), and it connects to the home's AC wiring. The solar array keeps its own PV inverter or microinverters.

- **Pros:** Easy to add to an existing solar system (retrofit). Works with almost any PV inverter. The battery can charge from the grid or the solar.
- **Cons:** Solar energy that's stored goes DC → AC (PV inverter) → DC (battery inverter charging) → AC (discharging). Each conversion loses a few percent. During an outage, the battery system must control the PV inverter's output (for example, by shifting frequency) so the PV doesn't overcharge the battery.

### DC-coupled

The PV array and the battery both connect on the **DC side of one hybrid inverter**. Solar charges the battery directly through a charge controller or DC-to-DC converter, without converting to AC first.

- **Pros:** Fewer conversions when charging from solar, so slightly higher efficiency. One inverter instead of two. Can capture solar that would otherwise be clipped when the array is larger than the inverter.
- **Cons:** Harder to retrofit (usually means replacing the existing inverter). Battery and inverter often must be the same brand or approved combination.

### Hybrid and multimode inverters

A **[[hybrid inverter]]** handles PV and battery in one box. In code language, an inverter that can operate both grid-tied (interactive) and stand-alone (islanded) is a **[[multimode inverter]]**. During an outage it opens a transfer device to isolate the house from the grid (so it can't backfeed the utility lines and endanger line workers), then powers the backup loads from the battery and PV. In many systems that transfer function sits in a separate gateway or **microgrid interconnect device**, which senses the grid outage and disconnects the home.

## Backup architectures

### Critical loads (backup loads) panel

The classic approach: move the most important circuits from the main panel to a new **[[critical loads panel]]** (also called a backup loads panel or protected loads panel) fed from the inverter's backup output. During an outage only that panel stays powered.

![Single-line diagram. The utility meter feeds the main service panel. A breaker in the main panel feeds a hybrid inverter's grid port. The inverter connects to the battery on its DC side and to the PV array. The inverter's backup output feeds a separate critical loads panel holding the refrigerator, furnace blower, well pump, lights, internet and some outlets. A transfer switch or relay inside the inverter is shown open during a grid outage, isolating the house from the utility. Large loads such as the central air conditioner, range and dryer remain in the main panel and go dark during outages.](images/ch15-critical-loads.svg "Figure 15.2 · A critical loads panel. During an outage the inverter opens its internal transfer relay, isolates from the grid, and powers only the circuits in the backup panel.")

- **Pros:** Limits loads to what the battery and inverter can carry. A predictable backup.
- **Cons:** Labor to move circuits, and the customer must choose in advance which circuits get backup.

### Whole-home backup

Newer systems can back up the **entire main panel** by placing the transfer device between the meter and the main panel. This needs enough inverter power for the home's big loads, or **load management**: smart breakers, load controllers or relays that automatically shed large loads (EV charger, water heater, air conditioner) when the battery can't support them. The 2023 NEC's power control system rules (705.13) are part of how designers manage busbar and conductor loading in these setups.

Whole-home backup is convenient, but it doesn't make the battery bigger. A customer who runs central air and an EV charger during an outage can drain a battery in a few hours. Set expectations clearly.

## Codes and standards for ESS

Storage pulls in more codes than PV alone. As an installer you don't need to memorize them, but you need to know which ones exist and what they control.

### NEC articles

- **Article 706, Energy Storage Systems.** The main article for residential ESS. Covers listing, disconnecting means (706.15), installation, circuit sizing and markings. ESS must be listed (UL 9540 in practice).
- **Article 480, Stationary Standby Batteries.** Renamed in the 2023 NEC (previously "Storage Batteries"). Covers battery installations that don't fall under 706, such as traditional standby battery banks, with rules on battery racks, ventilation and working space. Articles 480 and 706 point to each other; the 2026 NEC retitles 480 again to "Stationary Batteries."
- **Article 710, Stand-Alone Systems.** Systems that aren't connected to the utility at all (off-grid), and the 2023 NEC also sends ESS that can operate stand-alone here for those requirements.
- **Article 705, Interconnected Electric Power Production Sources.** How the ESS and PV connect to the building's wiring and the grid ([Chapter 11](#/ch/ch11)).

### Product listings

- **[[UL 9540]]**: the safety standard for the **energy storage system** as a whole (battery, BMS, inverter or power conversion, enclosure). The NEC and fire codes call for listed ESS. UL states that the current edition limits an individual residential ESS unit to **20 kWh**.
- **[[UL 9540A]]**: a **test method** (not a pass/fail listing) that measures how thermal runaway spreads: from cell, to module, to unit, to installation. The results let code officials approve closer spacing or larger installations than the default rules allow.
- **UL 1973** (batteries for stationary use) and **UL 1741** (inverters and power conversion) cover the components inside a UL 9540 system.

### NFPA 855 and the IRC: where batteries can go in a home

**NFPA 855** is the fire safety standard for stationary ESS, and the residential rules in the **2021 IRC (Section R328)** follow it closely. The 2024 IRC renumbered the section to **R330**. Key rules for one- and two-family dwellings:

![A cutaway of a house showing where residential ESS may and may not be installed. Green check marks: attached garage (80 kWh aggregate), detached garage or accessory structure (80 kWh), outdoors on an exterior wall or on the ground (80 kWh), utility closet, basement or storage space (40 kWh). Red X marks: bedrooms, and closets or spaces opening directly into bedrooms; general living space is marked as generally not allowed. A rules box lists a 20 kWh maximum per unit, 3 feet between units unless UL 9540A data supports less, and detached garages and accessory structures as also allowed. The garage battery has a bollard in front of it for vehicle impact protection.](images/ch15-ess-locations.svg "Figure 15.3 · Typical IRC/NFPA 855 location and size limits for residential ESS. Local amendments vary, so check the edition your AHJ has adopted.")

- **Allowed locations:** attached or detached garages, detached accessory structures, outdoors on exterior walls or on the ground, and utility closets, basements, or storage or utility spaces.
- **Not allowed:** sleeping rooms, or closets or spaces that open directly into sleeping rooms. Habitable spaces are generally off-limits unless the product and code specifically allow it.
- **Size limits:** individual units of no more than **20 kWh**. Aggregate (total) limits per location: **40 kWh** in utility closets, basements and storage or utility spaces; **80 kWh** in garages, accessory structures, on exterior walls, or outdoors on the ground.
- **Spacing:** units are generally kept **3 feet apart** unless UL 9540A test results show that closer spacing won't spread a fire, as the manufacturer's listing documents describe.
- **Protection:** ESS in garages need protection from vehicle impact (bollards or barriers) when they're in a vehicle's path. Rooms with ESS need fire detection per the code, and interior walls and ceilings of attached garages or other rooms may need fire-resistant protection (for example, gypsum board).

:::code NFPA 855 · IRC R328 (2021) / R330 (2024) · NEC 706
Fire and building rules for batteries are among the most locally amended in the country. Some jurisdictions are stricter than NFPA 855 (for example, limiting interior locations or reduced spacing), and some still enforce older editions. Before you lay out a battery, confirm the adopted code edition and any local fire department policy, and follow the manufacturer's installation manual, which often has its own clearance and environmental requirements (temperature range, flood elevation, ventilation, sunlight).
:::

## Battery safety and thermal runaway

**[[Thermal runaway]]** is the failure mode everyone worries about with lithium batteries. A cell overheats (from an internal short, overcharging, physical damage or external fire). The heat triggers chemical reactions inside the cell that release more heat, which heats the cell further, and the cell can vent flammable, toxic gases and catch fire. That heat can then spread to neighboring cells: **propagation**. This is why the codes care so much about unit size, spacing, location and UL 9540A testing.

How installers keep the risk low:

- **Use only listed, matched equipment.** UL 9540 listed systems, with the batteries, inverter and gateway the manufacturer specifies.
- **Inspect on delivery.** Reject cartons that are crushed, punctured or wet. Never install a dropped or damaged module.
- **Respect the environment limits.** Most batteries have operating and charging temperature ranges. Keep them out of direct sun where the manual says so, above flood levels, and away from heat sources.
- **Torque and terminate correctly.** Loose high-current connections overheat. Torque to spec and torque-mark them ([Chapter 16](#/ch/ch16)).
- **Follow the commissioning procedure.** Firmware updates, BMS checks, and the manufacturer's startup app or checklist are part of the installation, not optional extras.
- **Know the emergency plan.** Where the ESS disconnect is, how the system shuts down, and the manufacturer's emergency response guide. Fire departments rely on correct labels and disconnect locations.

:::warning If a battery is hissing, smoking, swelling or smells sweet or solvent-like
Don't try to fix it. Get everyone away from it, out of the building if it's indoors, call 911, and tell responders it's a lithium battery energy storage system. Lithium battery fires can produce flammable and toxic gases, and can reignite long after they appear to be out.
:::

## Sizing storage: a worked example

A customer wants backup for essential loads during outages. They have a gas furnace, a well and a home office. You list the loads they want backed up, with running power and estimated hours of use per day during an outage:

| Load | Running watts | Hours/day | Energy (Wh/day) |
|---|---|---|---|
| Refrigerator (compressor cycles; 60 W average) | 150 | 24 at 60 W avg | 60 × 24 = **1,440** |
| Gas furnace blower | 400 | 6 | 400 × 6 = **2,400** |
| Well pump | 1,000 | 1.5 | 1,000 × 1.5 = **1,500** |
| LED lighting | 100 | 5 | 100 × 5 = **500** |
| Internet modem + router | 20 | 24 | 20 × 24 = **480** |
| Phone and laptop charging | 60 | 3 | 60 × 3 = **180** |
| Microwave | 1,100 | 0.25 | 1,100 × 0.25 = **275** |
| TV | 100 | 4 | 100 × 4 = **400** |
| **Total** | **2,930 if all on at once** | | **7,175 Wh/day** |

**Step 1: Daily energy.** Add the last column: 1,440 + 2,400 + 1,500 + 500 + 480 + 180 + 275 + 400 = **7,175 Wh = 7.18 kWh per day**.

**Step 2: Days of autonomy.** **[[Autonomy]]** is how many days the battery must carry the loads with no recharge. Solar will usually recharge it on sunny days, but plan for a cloudy storm day. The customer wants **1 day** without solar.

**Step 3: Account for inverter losses.** With an inverter efficiency of about 95%, the battery must deliver 7.175 ÷ 0.95 = **7.55 kWh** to give the loads 7.175 kWh.

**Step 4: Convert usable to nominal.** If the battery allows **90% DoD**, the nominal capacity needed is 7.55 ÷ 0.90 = **8.39 kWh**. A battery whose datasheet lists about 10 kWh *usable* covers it with some margin for aging and cold weather. For **2 days** of autonomy: 2 × 7.175 ÷ 0.95 ÷ 0.90 = **16.8 kWh** nominal, which might mean two battery units. That's still within the 20 kWh-per-unit limit, and the aggregate fits even an interior utility space (40 kWh).

**Step 5: Check power, not just energy.** If every load ran at once, that's **2,930 W**, so the inverter/battery must supply at least about 3 kW continuous. The **well pump** is the tricky load: motors can draw several times their running current for a moment at startup. Check the pump's starting (locked-rotor) current and confirm the inverter's surge rating can handle it, or plan a soft starter.

**Check:** a quick sanity check is that 7.2 kWh/day is about a quarter of this household's normal ~29.6 kWh/day ([Chapter 13](#/ch/ch13)'s example customer), which makes sense for a backup-only load list without air conditioning.

:::tip Compare chemistries with the same math
With the same loads and a lead-acid bank limited to 50% DoD, the nominal capacity for 1 day would be 7.55 ÷ 0.50 = **15.1 kWh**, nearly twice the lithium figure, before adding lead-acid's lower efficiency. That's a big reason most new residential storage is lithium.
:::

## Check your understanding

```quiz
Q: A customer asks why their 13.5 kWh battery can't start their central air conditioner. Which spec most likely explains it?
- The battery's energy capacity (kWh) is too small
* The battery/inverter's power or surge rating (kW) is too low for the motor's startup
- The round-trip efficiency is too low
- The depth of discharge is too high
> kWh is the size of the tank; kW is the size of the faucet. Motors draw a big surge when starting, which must fit within the inverter's peak/surge power rating.

Q: What is the main difference between AC-coupled and DC-coupled storage?
- AC-coupled uses lead-acid; DC-coupled uses lithium
* AC-coupled connects the battery through its own inverter on the AC side; DC-coupled shares one hybrid inverter and charges from PV on the DC side
- DC-coupled systems can't provide backup power
- AC-coupled systems don't need any inverter
> AC-coupled is easy to retrofit next to an existing PV inverter. DC-coupled avoids extra conversions when charging from solar.

Q: Under the 2021 IRC / NFPA 855 residential rules, what is the maximum energy rating of an individual ESS unit?
- 10 kWh
* 20 kWh
- 40 kWh
- 80 kWh
> Individual units are limited to 20 kWh. 40 kWh and 80 kWh are aggregate limits for certain locations.

Q: Which location is NOT allowed for a residential ESS under the 2021 IRC?
- Attached garage
- Outdoors on an exterior wall
- Basement utility space
* A closet that opens directly into a bedroom
> ESS are prohibited in sleeping rooms and in closets or spaces opening directly into sleeping rooms.

Q: A home needs 6.0 kWh per day of backup energy for 1 day. Inverter efficiency is 95% and the battery allows 90% DoD. What nominal battery capacity is needed?
- 5.1 kWh
- 6.0 kWh
* About 7.0 kWh
- 12.0 kWh
> 6.0 ÷ 0.95 = 6.32 kWh from the battery; 6.32 ÷ 0.90 = **7.02 kWh** nominal.

Q: What does UL 9540A do?
- It lists batteries as safe for any indoor location
* It's a test method that measures how thermal runaway propagates, used to justify spacing and installation decisions
- It sets the NEC wire sizes for battery circuits
- It's the inverter anti-islanding standard
> UL 9540 lists the ESS; UL 9540A is a fire propagation test method whose results code officials use to approve spacing or larger installations.
```
