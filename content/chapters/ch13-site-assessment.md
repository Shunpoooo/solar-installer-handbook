---
id: ch13
number: 13
part: 3
title: Site Assessment
lede: Before a single module is ordered, someone has to walk the site and answer five questions: how much energy the customer uses, how much sun reaches the roof, whether the roof can carry an array, whether the electrical service can accept it, and where the firefighters need to walk.
minutes: 22
nec: 705.12 · 230.70 · 250.50 · IRC R324 (2021) / R329 (2024) · IFC 1205
sources:
  - NREL PVWatts Calculator | Production estimates from NSRDB weather data; default system losses 14% | https://pvwatts.nrel.gov/
  - NREL National Solar Radiation Database (NSRDB) | Irradiance and weather data | https://nsrdb.nrel.gov/
  - PVEducation: Solar radiation, peak sun hours, sun position | Definitions of irradiance and insolation | https://www.pveducation.org/pvcdrom/properties-of-sunlight/average-solar-radiation
  - NOAA Solar Calculator | Sun position by date and location | https://gml.noaa.gov/grad/solcalc/
  - NOAA magnetic declination calculator | Correcting compass readings to true north | https://www.ngdc.noaa.gov/geomag/calculators/magcalc.shtml
  - ICC 2021 International Residential Code | R324 Solar energy systems (R324.6 roof access and pathways) | https://codes.iccsafe.org/content/IRC2021P2/chapter-3-building-planning
  - ICC 2021 International Fire Code | Section 1205 Solar photovoltaic power systems | https://codes.iccsafe.org/content/IFC2021P1/chapter-12-energy-systems
  - Minnesota DLI fact sheet: Residential solar | Plan-view measurement of pathways and setbacks | https://www.dli.mn.gov/sites/default/files/pdf/fs_res_solar.pdf
  - NFPA 70 (NEC) 2023 | 705.12 load-side connections; 250.50 grounding electrode system | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - OSHA Fall Protection | Roof access during site surveys | https://www.osha.gov/fall-protection
---

A good install starts weeks earlier, with a **site assessment** (also called a site survey or site audit). The site assessor is the person who notices the 30-year-old roof, the full panel with no room for a breaker, and the oak tree that will shade half the array by 2 p.m. in December. Everything they miss becomes a change order, a failed inspection, or an unhappy customer.

As a new installer you may not lead site surveys right away, but you will be sent up to "grab some photos" or "measure the rafters." This chapter teaches you what the designer needs and why, so the information you bring back is complete and correct the first time.

:::danger A site survey is roof work
Walking a roof to measure it carries the same fall hazard as installing on it. Use the same fall protection, ladder setup and weather judgment covered in [Chapter 2](#/ch/ch02). If the roof is steep, wet, fragile (old tile, slate, brittle shingles) or you are not trained and equipped, take your measurements from the ground, the attic, or a drone, and say so in your notes. This handbook supplements hands-on training under qualified supervision. It does not replace it.
:::

## Customer energy usage

The first question is not technical: **what is the system for?** Most residential customers want to offset some or all of their electric bill. Some also want backup power ([Chapter 15](#/ch/ch15)). The answer sets the system size.

### Read 12 months of bills

Ask for **12 consecutive months** of utility bills, or a usage download from the utility's website. One month is not enough, because usage swings with the seasons: air conditioning in summer, electric heat or longer lighting hours in winter. Twelve months captures a full cycle.

On each bill, find the **energy used** in [[kWh]] (kilowatt-hours). Ignore the dollar amount for sizing: rates, fees and taxes change, but kWh is what the array has to produce. Also note:

- **Rate plan.** A flat rate, a tiered rate, or a [[TOU|time-of-use]] rate. Under time-of-use, energy costs more in the late afternoon and evening. That changes whether a battery or a west-facing array makes sense.
- **[[Net metering]] or net billing terms.** How the utility credits exported energy. This affects how big it makes sense to go.
- **Service address, meter number and account holder.** You'll need these for the interconnection application ([Chapter 11](#/ch/ch11)).
- **Planned changes.** An electric vehicle, heat pump, pool or new addition will raise usage. Ask about them now.

:::tip Ask about the future, not just the past
A customer who buys an electric vehicle next year can add 2,000–4,000 kWh a year of charging, depending on how far they drive. Adding modules later costs much more than sizing for it now (new permit, new trip to the roof, maybe a new inverter). Ask "Are you planning an EV, heat pump, or any big electrical changes in the next few years?" on every survey.
:::

### Worked example: sizing from usage

A customer hands you 12 months of bills:

| Month | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kWh | 980 | 860 | 790 | 650 | 700 | 950 | 1,210 | 1,260 | 1,020 | 760 | 720 | 900 |

**Known:** the twelve monthly values. For this roof's tilt and azimuth, PVWatts reports about **4.8 peak sun hours per day** on the plane of the array (we'll define that next). The shade survey found **92% solar access**. Use a typical **14% system loss** (derate factor 0.86).

**Find:** the DC array size that offsets about 100% of annual usage.

1. **Annual usage:** 980 + 860 + 790 + 650 + 700 + 950 + 1,210 + 1,260 + 1,020 + 760 + 720 + 900 = **10,800 kWh/yr** (average 900 kWh/month, about 29.6 kWh/day).
2. **Yield per kW of array, unshaded:** 4.8 h/day × 365 days × 0.86 = **1,506.7 kWh per kW per year**.
3. **Account for shade:** 1,506.7 × 0.92 = 1,386.2 kWh per kW per year.
4. **Array size:** 10,800 ÷ 1,386.2 = **7.79 kW DC**.
5. **Round to whole modules:** with 400 W modules, 7,790 ÷ 400 = 19.5, so **20 modules = 8.0 kW DC**.
6. **Check:** 8.0 kW × 1,386.2 = about **11,090 kWh/yr**, about 103% of usage. Close enough. A designer would confirm with a full PVWatts or design-software run, and check whether the utility caps system size at a percentage of historical usage (many do).

This is a first estimate, not a production guarantee. Real tools model hour-by-hour weather, temperature and the exact shade profile. Try the numbers for your own area on the [Sun & Energy estimator](#/sun).

## Solar resource: irradiance, insolation and peak sun hours

Two words sound alike and get mixed up constantly. Learn them now:

- **[[Irradiance]]** is solar *power* per area, at an instant, measured in **W/m²** (watts per square meter). Bright noon sun on a clear day delivers roughly 1,000 W/m² on a surface facing the sun. That value is why module datasheets rate power at 1,000 W/m² (Standard Test Conditions, [Chapter 4](#/ch/ch04)).
- **[[Insolation]]** (also called *irradiation*) is solar *energy* per area, added up over time, measured in **kWh/m²** per day, month or year. It's the area under the irradiance curve.

Think of irradiance as the speed of water out of a hose and insolation as how many gallons filled the bucket by the end of the day.

**[[Peak sun hours]]** turn insolation into an easy number. If a surface receives 4.8 kWh/m² in a day, that's the same energy as 4.8 hours of 1,000 W/m² "peak" sun, so the site gets **4.8 peak sun hours**. The sun actually shines 10–14 hours, mostly weaker than 1,000 W/m². Peak sun hours squeeze it into the equivalent number of full-strength hours. Multiply peak sun hours by the array's kW rating and you get a rough daily kWh before losses.

### Where the data comes from

Don't guess sunshine. In the United States, use free NREL tools:

- **NSRDB** (National Solar Radiation Database) holds decades of satellite-derived irradiance and weather for nearly every location.
- **PVWatts** uses NSRDB weather data to estimate hour-by-hour production for a system you describe (location, size, tilt, azimuth, losses). Its long-standing default system loss is **14%**, which lumps soiling, wiring, mismatch, connections, nameplate tolerance, availability and similar losses. Shade is one input you should change based on your survey.

Commercial design platforms (aerial-imagery and 3D modeling software) use the same kind of weather data with a 3D model of the roof and trees. Whatever tool you use, the inputs come from your survey: tilt, azimuth, shading and roof dimensions.

## Sun path, orientation and tilt

The sun's path across the sky changes with the seasons. In the Northern Hemisphere it always passes to the **south** at midday, so south-facing surfaces collect the most energy. In summer it rises north of east, climbs high and sets north of west. In winter it rises south of east, stays low and sets south of west.

![Sun path diagram for 40° north latitude showing three arcs across the sky: the June solstice arc rising in the northeast at about 59° azimuth, peaking 73° above the southern horizon at solar noon and setting in the northwest; the equinox arc rising due east, peaking at 50°; and the December solstice arc rising in the southeast at about 121°, peaking only 27° high and setting in the southwest. The horizontal axis is compass azimuth from northeast to northwest, the vertical axis is elevation above the horizon, and a shaded band marks the 9 a.m. to 3 p.m. solar window.](images/ch13-sun-path.svg "Figure 13.1 · The sun's path at 40° N. The low December sun is the reason winter shading matters so much: a tree that never touches the array in June can shade it for hours in December.")

At solar noon the sun's elevation (height above the horizon) is about **90° − latitude + declination**, where the declination swings from +23.4° at the June solstice to −23.4° at the December solstice. At 40° N that's 73.4° in June, 50° at the equinoxes and only 26.6° in December. The NOAA Solar Calculator in the sources will give exact sun positions for any day and place.

### Azimuth and tilt

Two angles describe how a roof faces the sun:

- **[[Azimuth]]** is the compass direction the roof surface faces, measured clockwise from **true north**: 90° = east, 180° = south, 270° = west.
- **[[Tilt angle|Tilt]]** is the angle of the surface above horizontal. A flat roof is 0°. Roof pitch is usually given as "rise over 12": a 6/12 roof rises 6 inches per 12 inches of run, which is arctan(6/12) = **26.6°**.

![A compass rose with true north at the top, showing azimuth angles 90° east, 180° south and 270° west, with a highlighted wedge between about 135° and 225° labeled best range for Northern Hemisphere. Next to it, a side view of a roof showing tilt angle measured from horizontal, with a conversion table of common roof pitches: 4/12 = 18.4°, 6/12 = 26.6°, 8/12 = 33.7°, 12/12 = 45°.](images/ch13-azimuth-tilt.svg "Figure 13.2 · Azimuth is the direction a roof faces (clockwise from true north); tilt is its angle from horizontal. Read roof pitch with a digital level or a pitch gauge and convert it to degrees.")

:::warning Compasses point to magnetic north
A compass points to *magnetic* north, which can be more than 10° away from true north depending on where you are in the US. Software and PVWatts expect **true** azimuth. Either use a phone app set to true north, read azimuth from aerial imagery in the design software, or correct your compass reading with the local [[magnetic declination]] (NOAA calculator in the sources). Keep the compass away from steel rails, vents and vehicles, which pull the needle.
:::

### What you lose facing east or west

A common customer question is "my best roof faces west, is it worth it?" Usually, yes. In much of the continental US, an east- or west-facing roof at a moderate pitch typically produces somewhere around 10–20% less per year than the same array facing due south. The exact loss depends on latitude, tilt and climate, so model it in PVWatts rather than quoting a rule of thumb. North-facing roofs lose much more as the pitch increases. Low-pitch north faces are sometimes usable, steep ones rarely.

West-facing arrays have an extra twist: they produce more in the late afternoon. Under a time-of-use rate, those afternoon kWh may be worth more than south-facing midday kWh.

Tilt matters less than most people expect. For a fixed array, the annual optimum tilt is roughly near the latitude, but the curve is flat near the top: being 10–15° off costs only a few percent. Mounting flush to the roof, at whatever pitch it has, is almost always the right call on a house. Play with tilt and latitude below and watch how the noon sun angle and the angle of incidence change.

{{widget:sun-angle lat=40 tilt=27}}

## Shading analysis

Shade is the biggest single reason real systems underperform. Even a small shadow on part of a module can cut that module's output sharply, because shaded cells force current through the module's bypass diodes ([Chapter 3](#/ch/ch03)). So you measure shade instead of eyeballing it.

### The solar window and solar access

The **[[solar window]]** is the band of sky the sun passes through over the year, from the high summer arc to the low winter arc. For most systems, what matters most is the part of that band between roughly 9 a.m. and 3 p.m., when most of the energy arrives. Any tree, chimney, neighboring building or dormer that pokes into that window will cast shade on the array at some point.

Shade tools report a few key numbers:

- **[[Solar access]]**: the percentage of available sunlight that reaches a point *after* shading. 100% = no shade.
- **Tilt and orientation factor (TOF)**: the energy at your tilt and azimuth compared with the ideal tilt and azimuth for that location, with no shade.
- **[[TSRF]]** (total solar resource fraction): solar access × TOF. It tells you what fraction of the ideal unshaded resource the spot actually gets. Many incentive programs and installers set minimum TSRF or solar access thresholds for a roof to qualify.

![A side view of a house with a south-facing roof and a tall tree to the south. The steep June sun rays at 73 degrees pass over the tree to the array, while the low December sun at 27 degrees is blocked by the tree crown, casting a shadow wedge across the lower modules. An inset horizon chart, as seen from the array, shows the tree silhouette rising into the December sun-path arc so the winter arc is shaded from about 10:45 a.m. to 1:30 p.m., while the June and equinox arcs stay clear.](images/ch13-shading.svg "Figure 13.3 · The same tree can be harmless in summer and costly in winter. Horizon-tracing tools overlay obstructions on the sun-path arcs so you can see exactly which hours and months are shaded.")

### Tools for measuring shade

You'll see several approaches in the field. Learn whichever your company uses:

- **Fish-eye or horizon-tracing instruments.** An electronic device with a fish-eye camera, or a traditional reflective-dome instrument, held at the array location. It records the skyline and overlays the sun's path to calculate solar access for each month. Take readings at several points, usually at the array's corners and edges and anywhere a shadow looks likely.
- **Drones.** A drone flight captures roof photos and 3D models without anyone climbing the roof, which is safer and fast. Follow FAA rules for commercial drone use.
- **Design software.** Aerial imagery, LIDAR data and 3D modeling platforms estimate shade from trees and buildings remotely, and they're the standard first pass for most sales teams. Field readings or drone data confirm the model, especially when trees have grown or been removed since the imagery was taken.

:::field Look at the trees from the customer's side, too
On one survey the remote design looked perfect because the aerial image was from winter, after the neighbor's maples had dropped their leaves. Note who owns each tree, whether it's deciduous or evergreen, and roughly how tall it is. Ask whether the customer is willing and able to trim or remove it. Trees grow: a 20-foot tree that just clears the array today won't in ten years.
:::

## Roof assessment

The roof has to outlast the array, keep water out after you drill holes in it, and hold the extra weight and wind loads.

### Age, material and condition

- **Age.** An asphalt shingle roof typically lasts 20–30 years. If it has fewer years left than the solar system's expected 25+ years of life, recommend reroofing *before* installation. Removing and reinstalling an array for a reroof later costs the customer thousands.
- **Material.** Composition (asphalt) shingle, concrete or clay tile, metal (standing seam or corrugated), slate, wood shake, or a flat/low-slope membrane. Each uses a different attachment and flashing method ([Chapter 14](#/ch/ch14)). Note the number of shingle layers too: many jurisdictions limit layers, and multiple layers affect attachment length.
- **Condition.** Look for curling, cracked or missing shingles, granule loss, soft spots underfoot, sagging, moss, leaks or water stains in the attic, and damaged flashing at chimneys and vents. Photograph everything, including pre-existing damage, so it isn't blamed on your crew later.

### Structure: rafters, trusses, spacing and span

Inside the attic, identify what holds up the roof:

- **[[Rafter|Rafters]]** are individual sloped boards (2×6, 2×8 and so on), common in older and custom homes.
- **[[Truss|Trusses]]** are factory-built triangular frames, usually from 2×4s joined with metal gusset plates. Most newer production homes use trusses.

Record:

- **Member size** (actual dimensions, e.g. a "2×6" measures about 1½ × 5½ in).
- **Spacing**, center to center: usually **16 or 24 inches on center (o.c.)**. Spacing sets where your attachments can land.
- **Span**: the unsupported length of the rafter or truss chord between supports (walls, purlins, beams). Longer spans flex more.
- **Decking**: plywood, OSB, or old plank (skip) sheathing, and its thickness.
- **Damage**: cracked or notched members, rot, sagging, previous fire damage, or homemade repairs.

The racking engineer or a structural engineer uses these numbers to confirm the roof can carry the array's dead load plus code wind and snow loads. Many jurisdictions accept a simple structural letter or span-table check for typical residential arrays. Others require stamped calculations. Your job is to give them accurate measurements.

## Electrical assessment

The electrical survey decides how the system connects to the home ([Chapter 11](#/ch/ch11)), and whether it needs an expensive main panel upgrade. Photograph everything with the dead-front cover **on**, unless you are qualified and authorized to remove it.

:::danger Main panels are energized
The service conductors on the line side of the main breaker are live even with the main breaker off, and they have no overcurrent protection except the utility's transformer fuse. Removing a panel cover is energized work that requires training, PPE and authorization ([Chapter 2](#/ch/ch02)). Most surveys can get what they need from the panel label, breaker markings and a photo through the open door.
:::

Record:

- **Service size and main breaker rating** (100 A, 150 A, 200 A…). The main breaker's handle is marked.
- **[[Busbar]] rating**, from the panel label (often inside the door). The busbar is the metal bar the breakers clamp onto. It is not always the same as the main breaker: a 225 A busbar with a 200 A main is common, and it allows a larger solar breaker under the 120% rule.
- **Panel manufacturer and model**, and its condition (rust, scorch marks, double-tapped breakers, recalled models). Some panels are not listed to accept back-fed breakers, or the AHJ won't accept them.
- **Open breaker spaces**, and whether the bottom position (opposite the main) is available.
- **Service entrance type**: overhead or underground, and whether there's room for a supply-side (line-side) tap if needed.
- **Meter location** and the meter number. The utility may need room for a production meter or an AC disconnect within sight of the meter.
- **[[Grounding electrode]] system**: ground rods, connection to a metal water pipe, a concrete-encased electrode (Ufer), and the grounding electrode conductor size and condition (NEC 250.50 requires bonding together the electrodes that are present).
- **Path for conduit and equipment**: where the inverter, disconnects and conduit runs will go, and the distance from array to panel (for voltage drop, [Chapter 8](#/ch/ch08)).

### Quick check: will a back-fed breaker fit?

For the common load-side connection at the opposite end of the busbar from the main, NEC 705.12(B) (the 120% rule) allows the main breaker plus the solar breaker (sized at 125% of inverter output current) to total up to 120% of the busbar rating. With a **200 A busbar and a 200 A main**:

- 120% × 200 A = 240 A allowed. 240 − 200 = **40 A** maximum solar breaker.
- A 40 A breaker covers an inverter output of up to 40 ÷ 1.25 = **32 A** continuous.
- At 240 V, 32 A × 240 V = **7,680 W** of inverter AC output.

So our 8.0 kW DC example array on a typical 7.6 kW inverter fits. A bigger system would need a different interconnection method (supply-side connection, a main breaker derate, or a panel upgrade). Check it with the calculator:

{{widget:busbar-120 bus=200 main=200 inverter=32}}

## Fire setbacks and roof access pathways

Firefighters may need to walk the roof to cut ventilation holes or reach a window. Solar modules are slippery, can't be cut, and can be energized. So fire codes reserve clear paths on the roof, and they shape the array layout from the very first sketch.

For one- and two-family dwellings and townhouses, the rules are in the International Residential Code (**2021 IRC R324.6**; the 2024 IRC renumbered the solar section to **R329**). The International Fire Code (**IFC 1205**) carries matching residential rules plus separate rules for commercial buildings. The basic 2021 IRC residential requirements are:

- **At least two access pathways**, each at least **36 inches** wide, on separate roof planes, running from the lowest roof edge (eave) to the ridge. At least one is on the street or driveway side of the roof.
- **Ridge setbacks**: on a horizontal ridge, a clear strip on **both sides** of the ridge: **18 inches** when the array covers 33% or less of the roof's plan-view area, and **36 inches** when it covers more. Sprinklered homes can qualify for relief in some cases.
- **Emergency escape and rescue openings**: modules can't be placed directly below a bedroom egress window that opens onto the roof. A pathway at least 36 inches wide is kept clear to it.
- **Measured in plan view** (from above, like an aerial photo), not along the slope.
- **Exemptions**: roofs with a slope of 2:12 or less, and cases where the code official waives access (for example when rooftop operations won't be used), may not need pathways.

![Plan view of a gable roof drawn to scale. A 24-module array fills the south plane. Green dashed strips show a 36-inch access pathway from eave to ridge on the south plane and another on the north plane, with an optional one at the east end. An amber hatched strip shows the 18-inch clear setback on both sides of the ridge. A side panel explains the pathway rule, the 33% ridge-setback rule, the no-modules-below-a-bedroom-escape-window rule, and works the example: about 311 square feet of array on a 1,064 square foot roof is 29%, so an 18-inch ridge setback applies.](images/ch13-fire-setbacks.svg "Figure 13.4 · Typical 2021 IRC roof access layout for a home. Lay out setbacks first, then fill the remaining roof area with modules.")

:::code IRC R324.6 (2021) / R329 (2024) · IFC 1205
Fire setback rules are among the most heavily amended codes in the US. Some states and fire departments use stricter, looser or completely different rules (California, for example, follows its own fire code version). Always check the code edition and local amendments your AHJ and fire department have adopted, and treat the numbers above as the model-code baseline, not a guarantee. Commercial buildings follow different IFC rules (for example, a clear perimeter of 6 feet around the roof edge, reduced to 4 feet when either axis of the building is 250 feet or less).
:::

## The site survey photo checklist

The designer, engineer and permit office will never see the house. Your photos *are* the site. Take more than you think you need, in good light, with something for scale, and label them. A typical checklist:

**Outside**
- [ ] Front of the house with the address visible
- [ ] Every roof plane, from the ground, plus a wide shot showing trees and nearby buildings
- [ ] Close-ups of the roof surface: shingle type and condition, number of layers at an edge, tile profile, or seam spacing on metal
- [ ] Every vent, skylight, chimney, satellite dish and other roof obstruction
- [ ] Pitch reading on each plane (digital level on the roof or rafter)
- [ ] Shade readings at each corner of each proposed array area
- [ ] Gutter and eave height (for ladder setup and fall-protection planning)

**Attic**
- [ ] Rafters or trusses with a tape measure showing size and spacing
- [ ] Span measurements and any purlins, braces or bearing walls
- [ ] Decking type and thickness; any rot, water stains or damage

**Electrical**
- [ ] Meter, with the meter number readable
- [ ] Main panel, door open, dead front on: the whole panel, then each label (busbar rating, model), the main breaker, and every breaker
- [ ] Any subpanels, with their feeder breaker
- [ ] Grounding electrode conductor and its connections (rod, water pipe)
- [ ] Proposed locations for inverter, disconnects, battery, and the conduit route
- [ ] Utility service drop or underground service entrance

**Paperwork**
- [ ] 12 months of usage, rate plan, and any planned load changes
- [ ] HOA restrictions, customer preferences ("no modules on the front of the house"), and gate codes or pets

:::tip Name photos so a stranger can use them
"IMG_4471.jpg" means nothing in the office. Use the survey app's labels, or rename photos like `attic-rafters-south-plane.jpg`. Put a tape measure in every structural photo and a hand or pen in close-ups for scale. Missing photos are the top reason designers send a crew back out, and a second truck roll costs your company a half day.
:::

## Check your understanding

```quiz
Q: A customer's bills show 10,800 kWh per year. Which unit should you use to size the system?
- Dollars per month, because that's what the customer cares about
* Kilowatt-hours, because that's the energy the array must produce
- Kilowatts, because that's the inverter rating
- Peak sun hours, because that's the solar resource
> The array has to produce **energy** (kWh). Dollar amounts include rates, fees and taxes that change over time, and kW is a rate of power, not an amount of energy.

Q: A site receives 5.2 kWh/m² of insolation on the array plane in a day. How many peak sun hours is that?
- 1.0 peak sun hours
- 2.6 peak sun hours
* 5.2 peak sun hours
- 12 peak sun hours, the length of the day
> One peak sun hour = 1 kWh/m² (one hour at 1,000 W/m²). So 5.2 kWh/m² = 5.2 peak sun hours, even though the sun is up much longer.

Q: Your compass reads 180° on a roof, but local magnetic declination is 12° east. What should you do?
- Use 180° in PVWatts, because compasses are always accurate
* Correct the reading to true azimuth (or read it from aerial imagery), because PVWatts and design software expect true north
- Rotate the array 12° on the roof to make it face true south
- Nothing: azimuth doesn't affect production
> Compasses point to magnetic north. Design tools use **true** azimuth, so correct for declination (east declination: true = magnetic + declination, here 192°) or take azimuth from imagery.

Q: Why does winter shading deserve special attention in a shade survey?
- Modules are less efficient in cold weather
* The sun is much lower in the sky in winter, so obstructions that miss the array in summer can shade it
- Snow reflects light onto the array
- Inverters shut down below freezing
> At 40° N the noon sun is about 73° high in June but only about 27° high in December. Low winter sun casts long shadows.

Q: A home has a 200 A busbar and a 200 A main breaker. Under the 120% rule, what is the largest back-fed solar breaker allowed at the opposite end of the busbar?
- 20 A
* 40 A
- 60 A
- 240 A
> 120% × 200 A = 240 A. Subtract the 200 A main: 40 A for the solar breaker, which covers up to 32 A of continuous inverter output.

Q: Under the 2021 IRC, how wide must each residential roof access pathway be?
- 12 inches
- 18 inches
* 36 inches
- 6 feet
> At least two pathways, each at least **36 inches** wide, from eave to ridge on separate roof planes. 18 inches is the ridge setback for smaller arrays, and 6 feet is a commercial perimeter rule. Always check local amendments.
```
