---
id: ch17
number: 17
part: 3
title: Operations, Maintenance & Monitoring
lede: A PV system is designed to run for 25 years or more, and the difference between one that does and one that quietly loses a fifth of its output is monitoring, periodic inspection and knowing what failure looks like.
minutes: 21
nec: 690.4(C) · 690.12 · 690.11 · 110.3(B)
sources:
  - NREL: Best Practices for Operation and Maintenance of Photovoltaic and Energy Storage Systems, 3rd ed. | O&M practices, inspection intervals and safety | https://www.nrel.gov/docs/fy19osti/73822.pdf
  - IEC 61724-1 | PV system performance monitoring; performance ratio definitions
  - IEC TS 62446-3 | Outdoor infrared thermography of PV modules and plants
  - IEC 62446-1:2016+AMD1:2018 | Testing, documentation and maintenance of grid-connected PV systems | https://webstore.iec.ch/en/publication/63726
  - NREL PVWatts Calculator | Expected production for comparison with actual | https://pvwatts.nrel.gov/
  - NREL: Photovoltaic degradation rates, an analytical review (Jordan & Kurtz) | Typical module degradation rates | https://www.nrel.gov/docs/fy12osti/51664.pdf
  - Sandia PV Performance Modeling Collaborative: Soiling losses | Soiling and cleaning | https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/shading-soiling-and-reflection-losses/soiling-losses/
  - OSHA Electrical and Fall Protection | Safety during service | https://www.osha.gov/electrical
---

Turning a system on isn't the end of the job. It's the beginning of the system's working life. Modules, inverters and connectors sit outside for decades through heat, cold, UV, wind, rain, snow and animals, and some parts will fail. **Operations and maintenance** (O&M) is how you find problems early, fix them safely, and keep the system producing what the customer was promised.

Residential systems usually need little routine maintenance compared with most equipment. The real skills are **reading the monitoring data**, **knowing what normal looks like**, and **recognizing the common failure modes** when you see them.

:::danger A system that's "off" is still energized
Opening the AC disconnect or initiating rapid shutdown does **not** de-energize the modules. They produce voltage whenever light reaches them. Rapid shutdown only reduces the voltage on controlled conductors to the limits in NEC 690.12, and depending on the system design, conductors inside the array may still carry hazardous voltage ([Chapter 10](#/ch/ch10)). Before servicing, follow the manufacturer's shutdown procedure, verify absence of voltage with a tested meter, never disconnect DC connectors under load, and use proper fall protection on roofs ([Chapter 2](#/ch/ch02)). This handbook supplements hands-on training under qualified supervision. It does not replace it.
:::

## Monitoring platforms

Almost every modern residential system includes **monitoring**: the inverter, microinverters or optimizers report production data over the internet to a web portal and phone app. Monitoring is your first and best maintenance tool, because most problems show up in the data before anyone notices them on the roof.

### Inverter-level vs module-level monitoring

- **Inverter-level monitoring** reports what each string inverter produces: total power, energy per day, and often voltage and current for each MPPT input or string. It can tell you "string 2 is low," but not which module is the problem.
- **Module-level monitoring** comes with microinverters or DC optimizers ([Chapter 10](#/ch/ch10)) and reports each module's output. A single underperforming module, a failed microinverter, or a shade problem on one corner shows up immediately on the array map.

Many systems also add **consumption monitoring**: current transformers (CTs) on the service conductors that measure how much energy the home uses and how much is imported and exported. With batteries, the monitoring also shows state of charge, charge and discharge, and backup events.

### Communication: the most common "failure"

Monitoring needs an internet connection: the customer's Wi-Fi, an Ethernet cable, or a cellular modem. The single most common monitoring "outage" isn't a broken system at all. The customer changed their router or Wi-Fi password and the gateway lost its connection. Before you roll a truck for "zero production," check whether the system is producing and only the reporting stopped. Many inverters show production on their own display or local app even when the cloud link is down.

:::tip Set up alerts and actually read them
Most platforms can email or text the installer when a device stops reporting, an inverter faults, or production falls below expected. A good O&M program routes those alerts to someone whose job it is to triage them. A good habit is to check a new system's data after its first sunny week, when problems from installation are most likely to show up.
:::

## Performance: expected vs actual

To know whether a system is healthy, you have to know what it *should* produce. That depends on the weather, so comparing this June with last June, or with the annual estimate divided by twelve, can mislead you.

### Specific yield

**[[Specific yield]]** is energy produced per kW of installed DC capacity: kWh/kWp (kilowatt-hours per kilowatt peak). It lets you compare systems of different sizes. If a 7.2 kW system makes 950 kWh in a month, its specific yield is 950 ÷ 7.2 = **132 kWh/kWp** for the month. Neighboring systems with similar orientation should be in the same range.

### Performance ratio

The **[[performance ratio]]** (PR) compares what the system actually produced with what it would have produced if it converted sunlight at its nameplate (STC) efficiency with zero losses. It's defined in the monitoring standard IEC 61724-1:

PR = actual energy (kWh) ÷ [ plane-of-array insolation (kWh/m²) × array rating (kWp) ÷ 1 kW/m² ]

Because insolation is in the formula, PR removes most of the effect of weather. A healthy system's PR stays roughly constant from month to month, typically somewhere around **0.75 to 0.85** for residential systems (lower in hot months because of temperature losses). A falling PR means something is wrong: soiling, shade from a growing tree, a failed string, a tripped breaker or a degrading component.

### Worked example: is this system healthy?

**Known:** A **7.2 kWp** system. In May, the plane-of-array insolation (from an on-site sensor or a satellite weather service) was **165 kWh/m²**, and the system produced **950 kWh**.

1. **Ideal energy:** 165 kWh/m² × 7.2 kWp ÷ 1 kW/m² = **1,188 kWh**.
2. **PR for May:** 950 ÷ 1,188 = **0.80**. That's a healthy baseline.

In June, the insolation is **150 kWh/m²** (cloudier), and the system produced **760 kWh**.

3. **Expected June energy at the same PR:** 0.80 × 150 × 7.2 = **864 kWh**.
4. **Actual vs expected:** 760 ÷ 864 = **0.88**, so 12% below expected for the weather it actually had. (The June PR is 760 ÷ 1,080 = 0.70.)
5. **Conclusion:** the cloudy month explains some of the drop from May, but not all of it. A 12% shortfall is roughly one string out of eight, a heavy soiling event, or a partly failed inverter. Check the module-level or string data for the low performer before going up on the roof.

This is **weather-normalized** comparison: compare actual production against expected production for the *actual* weather, not against a typical-year estimate. Many monitoring platforms do it for you using satellite irradiance data, and you can model expected production yourself with PVWatts.

![A bar chart of monthly expected and actual production for a residential system over one year. Expected production rises from about 560 kWh in December and 620 kWh in January to about 1,200 kWh in July. Actual production tracks within about 3% of expected every month except August, where actual is 810 kWh against 1,120 kWh expected (72%), highlighted in red with a note that an inverter fault left one of two strings offline for 17 days. The annual total is 10,557 kWh actual vs 10,910 kWh expected.](images/ch17-monitoring-chart.svg "Figure 17.1 · Weather-normalized expected vs actual production. Healthy months land within a few percent of expected; August stands out because one string was offline.")

### Degradation

Modules slowly lose output over time. NREL's large review of field data found median degradation rates around **0.5% per year** for crystalline silicon modules, with newer modules often doing better. That's why the performance warranty (below) declines a little each year. Degradation is slow and steady. A sudden drop is a failure, not degradation.

## Soiling and cleaning

**[[Soiling]]** is dirt, dust, pollen, bird droppings, leaves, ash or snow on the module glass that blocks light. How much it matters depends heavily on climate and tilt:

- In places with regular rain, tilted residential arrays are mostly washed clean naturally, and soiling losses are usually small.
- In dry, dusty climates, or near farms, highways, construction or industry, losses can grow week by week between rains.
- **Low-tilt or flat arrays** don't shed dirt well, and dirt collects along the bottom frame edge.
- **Bird droppings** and leaves are worse than they look: they can shade whole cells, which forces current through the bypass diode and can cause hot spots.

### Cleaning safely

If monitoring or inspection shows soiling is costing real energy, clean according to the **module manufacturer's instructions**, because the wrong method can void the warranty or damage the anti-reflective coating:

- Use soft brushes or sponges and clean water (deionized or low-mineral water avoids spots). Mild soap only if the manufacturer allows it.
- **No** pressure washers, abrasive pads, harsh chemicals, or metal scrapers.
- Avoid splashing cold water on hot glass in the middle of a hot day. Early morning or evening is better.
- Never walk on modules. Don't lean ladders against them.
- Roof cleaning is roof work: fall protection, and a wet roof plus wet modules is very slippery. Many homeowners are better off hiring a trained service company.

## Periodic inspections and testing

How often to inspect depends on the system, the climate and the O&M contract. Many residential installers do a check at the end of the first year (workmanship issues show up early) and then every few years or when monitoring flags a problem. Commercial and utility systems follow scheduled O&M plans. An inspection typically covers:

**Visual and mechanical**
- Modules: cracks, discoloration, burn marks, delamination, backsheet cracking, broken frames.
- Racking: loose or missing clamps, corrosion, broken torque marks, rail movement, roof attachments and flashing.
- Wiring: conductors off the roof, intact insulation, no chewed wires, connectors seated, no signs of overheating.
- Equipment: inverter fans and filters clear, enclosures sealed, labels still readable, no water inside.
- Site: new shade (trees grow), vegetation under ground mounts, drainage, animal nests.

**Electrical testing**
- Repeat key commissioning tests and compare with the commissioning report: string Voc and current, insulation resistance ([Chapter 16](#/ch/ch16)).
- **I-V curve tracing**: an [[I-V curve]] tracer sweeps a string from short circuit to open circuit and plots current against voltage. A healthy curve has a smooth "knee." Steps, notches or a sagging slope point to shading, bypass diode activity, mismatch, high series resistance (bad connections) or degradation.
- **Infrared (IR) thermography**: a thermal camera shows temperature differences across the array while it's operating in good sun. Hot cells, hot bypass diodes, hot connectors and entire modules that are warmer than their neighbors stand out clearly. IEC TS 62446-3 describes how to do this properly (enough irradiance, correct angles, emissivity settings). Drones with thermal cameras make IR scans of large arrays fast.

![Three I-V curves on one chart: current on the vertical axis, voltage on the horizontal axis. A healthy string curve stays flat near short-circuit current, then bends at a sharp knee marked as the maximum power point and drops to open-circuit voltage. A partly shaded string shows a step where bypass diodes turn on, creating two knees. A string with a high-resistance connection shows a curve with a sagging, rounded knee and lower fill factor. Labels mark Isc, Voc and the maximum power point.](images/ch17-iv-curves.svg "Figure 17.2 · Reading I-V curves. Shape tells you what kind of problem you have: a step suggests shading or bypass diodes, a soft knee suggests resistance (connections, wiring, degradation).")

## Common failure modes

Here are the failures you'll see most, what they look like, and what they mean.

![An illustrated module and wiring showing common failure modes, each with a label: a hot spot on one cell shown as a bright thermal spot; snail trails as dark lines along microcracks in a cell; a burned, melted MC4-style connector from a poor or cross-mated connection; potential-induced degradation shown as darker cells near the frame edges in an electroluminescence-style view; chewed wire insulation from an animal under the array, with a mesh critter guard as the fix; and an inverter display showing an insulation or ground-fault error.](images/ch17-failure-modes.svg "Figure 17.3 · Common failure modes and how each one shows up: by eye, by thermal camera, in the I-V curve, or as an inverter fault code.")

### Connectors

Connector failures are among the most common and most dangerous problems. Causes: connectors not fully clicked together, **cross-mating** different brands (not allowed unless listed as compatible), poor crimps on field-made connectors, water getting in, or strain from wires pulled tight. A bad connection has higher resistance, heats up, can melt the housing and can start a **DC arc**, which is why the NEC requires arc-fault protection on most PV systems (690.11). Look for discoloration, melting or a burnt smell. IR scans find hot connectors before they fail.

### Hot spots

A **[[hot spot]]** is a cell that's much hotter than its neighbors. It happens when a cell can't carry the string's current: it's shaded, cracked, soiled, or defective, so it dissipates power as heat instead of producing it. Bypass diodes limit the damage, but persistent hot spots can brown or burn the backsheet and degrade the module. Thermal imaging finds them easily.

### Potential-induced degradation (PID)

In a long string, modules near one end sit at a large voltage relative to their grounded frames. In heat and humidity, that voltage can drive tiny leakage currents that degrade the cells, gradually cutting module output, often worst at one end of the string. This is **[[PID]]**. It's managed with PID-resistant modules, and some inverters and add-on devices counteract it by controlling the array's potential to ground. PID shows up as slowly declining string performance and characteristic patterns in electroluminescence (EL) images.

### Snail trails and microcracks

**[[Snail trails]]** are dark, branching lines across cells that look like a snail crawled across the module. They usually follow **microcracks**, tiny cracks in the cells caused by rough handling, walking on modules, heavy snow or hail, or manufacturing defects. The discoloration itself is mostly cosmetic, but the cracks underneath can disconnect parts of cells and grow over time, leading to hot spots and power loss. This is one more reason never to step on, drop or stack modules carelessly.

### Inverter faults

Inverters are the component most likely to need repair or replacement during a system's life. Common fault codes include:

- **Grid faults**: grid voltage or frequency out of range. Often caused by the utility, not the system. If they repeat, check the AC connections, the conductor size (voltage rise), and the utility service.
- **Insulation or ground faults**: the inverter measured low insulation resistance or ground-fault current in the DC circuits. Usually a damaged conductor, water in a connector or box, or a module fault. Troubleshoot with an insulation resistance test string by string ([Chapter 12](#/ch/ch12)).
- **Arc faults**: the arc-fault detector tripped. Treat it seriously: find the bad connection.
- **Over-temperature**: blocked airflow, failed fans, or an inverter installed in direct afternoon sun against the manual's instructions.
- **Communication faults**: microinverters or optimizers not reporting to the gateway.

### Critter damage

Squirrels, rats and birds love the shaded, sheltered space under a rooftop array. They nest there and chew wire insulation, which can cause ground faults and arcs. Pigeons add droppings and debris. Many installers add **critter guards** (mesh screens around the array perimeter) in areas where animals are a known problem. Clean out nests safely, repair or replace damaged conductors properly, and check for chewed wires whenever a ground fault appears.

:::field The ground fault that only happened in the morning
An inverter faulted with an insulation error every morning around 8 a.m. and cleared by noon. The cause: a squirrel had chewed through the insulation on one conductor under the array. Dew bridged the damaged spot to the rail in the morning; once the sun dried it, the insulation resistance recovered. An insulation resistance test on each string, done early in the morning, found the bad string, and a careful look under the modules found the chewed wire and the nest. Intermittent faults often follow moisture, temperature or time of day. Write down *when* faults happen, not just *that* they happen.
:::

## Warranties and documentation

### Types of warranties

- **Module product warranty**: covers defects in materials and workmanship (a failed junction box, delamination). Commonly 10 to 25 years, depending on the manufacturer.
- **Module performance (power) warranty**: guarantees the module will still produce a percentage of its rated power over time, commonly 25 to 30 years. Most are **linear**: a guaranteed minimum for year 1, then a fixed maximum loss per year.
- **Inverter warranty**: string inverters commonly have around 10 to 12 years standard, often extendable. Microinverters and optimizers commonly carry 20 to 25 years.
- **Battery warranty**: commonly about 10 years, with a throughput or remaining-capacity limit ([Chapter 15](#/ch/ch15)).
- **Workmanship warranty**: the installer's own warranty on the installation itself (roof penetrations, wiring). Terms vary widely by company.

Warranty terms differ by manufacturer and product line, so always read the actual warranty document.

#### Worked example: a linear performance warranty

A datasheet guarantees at least **98%** of rated power at the end of year 1, then no more than **0.45%** loss per year after that, through year 25.

1. **Years of additional loss after year 1:** 25 − 1 = **24 years**.
2. **Total additional loss:** 24 × 0.45% = **10.8%**.
3. **Guaranteed at year 25:** 98% − 10.8% = **87.2%** of rated power.
4. **For a 400 W module:** 0.872 × 400 W = **348.8 W** minimum at STC in year 25.

A module producing well below its warranted curve (measured properly, at STC-corrected conditions) may qualify for a warranty claim. That takes good test data: an I-V curve trace, irradiance and temperature measurements, and the serial number.

### Documentation

Good records make O&M faster and warranty claims possible:

- **As-built plan set**, string map and serial-number map (which module and microinverter is where).
- The **commissioning report** as the baseline for every future test.
- **Service log**: every visit, what was found, what was done, test results, parts replaced, and photos.
- Warranty documents, registration confirmations and manufacturer RMA (return) numbers.
- Monitoring history exports for any warranty or performance claim.

:::code NEC 690.4(C) · 110.3(B)
Under NEC 690.4(C), the installation of PV equipment, wiring and interconnections must be done only by qualified persons, and NEC 110.3(B) requires listed equipment to be installed and used according to its instructions. That applies to service too: replacement parts must be compatible with the listing (for example, the same connector type, a listed replacement module, a racking component from the same system), or you can void the listing and create a hazard.
:::

### Safety during service

Service work combines every hazard in this book: roofs, energized DC that can't be turned off, possible damaged equipment, batteries, and sometimes animals or insects. A few rules that keep experienced techs safe:

- Review the monitoring data and the as-built documents **before** you go, so you know what you're walking into.
- Follow the manufacturer's shutdown sequence (typically AC first, then DC), and verify absence of voltage with a meter you've tested on a known source.
- Never disconnect DC connectors under load. Shut down the inverter first and confirm with a DC clamp meter that the string current is zero, or cover the modules if the manufacturer's procedure calls for it.
- Treat burned, melted or damaged equipment as energized and potentially unstable. Damaged batteries need the manufacturer's procedure.
- Inspect from the ground, with binoculars, a thermal camera or a drone, before climbing when possible.
- Watch for wasps and nests under arrays before reaching in.

## Check your understanding

```quiz
Q: A customer calls: the app has shown zero production for a week, but the inverter display shows it's producing. What's the most likely cause?
* The monitoring lost its internet connection, for example after a router or Wi-Fi password change
- The modules have failed
- Potential-induced degradation
- The rapid shutdown switch was activated
> If the inverter is producing, only the reporting stopped. Lost Wi-Fi is the most common monitoring "outage." Reconnect the gateway before rolling a truck.

Q: A 6.0 kWp system received 140 kWh/m² of plane-of-array insolation in a month and produced 672 kWh. What's its performance ratio?
- 0.70
* 0.80
- 0.86
- 1.12
> Ideal energy = 140 × 6.0 = 840 kWh. PR = 672 ÷ 840 = **0.80**.

Q: Why is weather-normalized comparison better than comparing this month to the annual estimate divided by 12?
- It isn't; dividing by 12 is accurate
* Production varies by season and weather, so expected production must use the actual insolation for that period
- It removes degradation from the data
- It's required by the NEC
> Summer months produce far more than winter months, and cloudy months less than sunny ones. Compare actual against expected for the weather that actually happened.

Q: An I-V curve shows a step with two "knees." What does that most likely indicate?
- Perfectly healthy string
* Partial shading or mismatch causing bypass diodes to turn on
- The string is open-circuited
- The inverter is clipping
> A step means part of the string can't carry the same current, so bypass diodes turn on. Shading, soiling or a damaged cell group are typical causes.

Q: A performance warranty guarantees 98% in year 1 and no more than 0.5% loss per year after that. What's the guaranteed minimum at year 25?
- 85.5%
* 86.0%
- 87.5%
- 80.0%
> 98% − (24 years × 0.5%) = 98% − 12% = **86.0%**.

Q: Which of these is the safest way to remove a soiling layer from modules?
- Pressure washer from the ground
- Steel wool and dish soap
* Soft brush and clean water, following the module manufacturer's instructions
- Walking on the modules with a squeegee
> Pressure washers, abrasives and walking on modules can damage the glass coating, cells and seals and can void the warranty.
```
