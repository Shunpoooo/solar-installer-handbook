---
id: ch14
number: 14
part: 3
title: Racking, Attachments & Roof Work
lede: An array has to survive decades of wind, snow and rain without leaking, loosening or blowing off, which comes down to hitting the rafter, flashing every hole so water sheds over it, and following the engineering and the manual to the letter.
minutes: 24
nec: 690.31 · 690.43 · 310.15(B)(2) · UL 2703
sources:
  - UL 2703 | Mounting systems, mounting devices, clamping/retention devices and ground lugs for flat-plate PV modules and panels | https://www.shopulstandards.com/ProductDetail.aspx?productId=UL2703
  - ASCE 7 Minimum Design Loads | Wind, snow and seismic loads referenced by building codes (ASCE 7-22 is the current edition) | https://www.asce.org/publications-and-news/asce-7
  - American Wood Council: NDS and lag screw design | Lag screw lead holes and withdrawal design values | https://awc.org/codes-standards/publications/nds-2024/
  - OSHA Fall Protection (29 CFR 1926 Subpart M) | Residential construction fall protection at 6 feet | https://www.osha.gov/fall-protection
  - NFPA 70 (NEC) 2023 | 690.31 wiring methods, 690.43 equipment grounding, 310.15(B)(2) rooftop temperature adder | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - ICC 2021 International Residential Code | Chapter 9 roof assemblies and rooftop PV fire classification | https://codes.iccsafe.org/content/IRC2021P2/chapter-9-roof-assemblies
  - Call 811 (Common Ground Alliance) | Call before you dig for ground mounts and trenches | https://call811.com/
---

Racking is the mechanical half of a solar install, and it's where most new installers start. It's also where the expensive mistakes happen. A loose wire can be fixed in ten minutes. A missed rafter or a badly flashed hole shows up two winters later as a stained ceiling, a rotted deck and a customer who tells everyone they know.

This chapter explains how a roof sheds water, how attachments carry loads into the structure, and how rails, clamps and wire management go together. Every racking system is a little different, so the real rule always is: **follow the engineered plan set and the manufacturer's installation manual.** This chapter teaches you *why* those documents say what they say.

:::danger Roof work is the most dangerous part of this job
Falls are the leading cause of death in construction. OSHA requires fall protection for residential construction work at 6 feet or more above a lower level. Set up your anchor, harness and lifeline *before* you step onto the roof surface, secure and extend your ladder properly, watch for skylights and brittle roofing, and stay off wet, frosty or very hot roofs when your crew lead says so. Review [fall protection in Chapter 2](#/ch/ch02/fall-protection) before any roof day. This handbook supplements hands-on training under qualified supervision. It does not replace it.
:::

## Roof types and how they shed water

Every roof works on one idea: **water flows downhill, and each upper layer overlaps the layer below it.** Shingles, tiles and underlayment are lapped like fish scales so water always flows *over* a joint, never *into* it. Your attachments must keep that pattern intact. A penetration that lets water run under a layer will leak, no matter how much sealant is on it.

| Roof type | What it is | Typical attachment approach |
|---|---|---|
| **Composition (asphalt) shingle** | The most common US residential roof. Overlapping asphalt shingles nailed to plywood or OSB decking over underlayment. | Lag-screwed foot or mount into a rafter, with a metal flashing slid under the shingle course above, or a listed flashing/sealing mount. |
| **Tile (concrete or clay)** | Heavy, brittle tiles hung on battens or the deck. Easy to crack when walked on. | Tile hooks bolted to the rafter, with the tile notched or replaced by a flashed tile replacement mount. Walk only where your crew lead shows you. |
| **Metal, standing seam** | Panels joined by raised vertical seams. | Clamps that grip the seam with set screws. **No roof penetration.** Clamp type must match the seam profile. |
| **Metal, exposed fastener (corrugated, R-panel)** | Ribbed panels screwed through the face. | Mounts that bolt into the purlins or rafters through the rib crown with sealing washers or gaskets. |
| **Flat / low slope** | Membrane (TPO, EPDM, PVC), modified bitumen or built-up roofing. | Ballasted racks held down by weight, or attached mounts flashed into the membrane, often by the roofing contractor to keep the roof warranty. |

Slate, wood shake and old or damaged roofs need special methods or a reroof first. When in doubt, the roof manufacturer or a roofer decides how it may be penetrated, not you.

![Cutaway of a composition shingle roof showing, from the top down, overlapping shingle courses, underlayment, the 7/16-inch OSB deck and 2x6 rafters at 24 inches on center. A flashed L-foot sits on the roof with a lag screw going straight down through the flashing, shingles and deck into the center of a rafter, with a 2.5-inch minimum thread embedment marked in the rafter. A rail is bolted to the L-foot, and a misplaced lag that missed the rafter is shown crossed out in red.](images/ch14-roof-structure.svg "Figure 14.1 · Every load path ends in a rafter. The lag goes through the center of the rafter, perpendicular to the roof, with the full required thread embedment in solid wood.")

## Finding rafters and laying out attachments

### Why it has to be the rafter

The roof deck is only 3/8 to 3/4 inch of plywood or OSB. It can hold a person walking, but it can't hold a lag screw against wind uplift. Wind blowing over a roof creates suction that tries to lift the array off, and attachments must carry that force into the framing. That means every structural attachment lands in a **rafter** or **truss top chord**, usually right in its center, so the screw doesn't split the wood or exit the side.

### How crews find rafters

- **Measure from a known point.** Find one rafter at the eave (you can often see the rafter tails or the nail lines in the fascia), then measure along the roof at the spacing you recorded in the attic (16 or 24 in o.c.). Snap chalk lines up the roof along each rafter.
- **Look for nail lines and sag.** Shingle nails into the rafters sometimes show as faint lines, and decking can sag slightly between rafters.
- **Sound and stud finders.** Tapping with a hammer sounds solid over a rafter and hollow between. Some crews use a deep-scanning stud finder.
- **Confirm with a pilot hole.** The only real proof is drilling a small pilot hole and feeling the bit bite into solid wood the full depth. If the bit breaks through into air, you've missed or caught the edge. Measure again.
- **Check from the attic** when access allows. A helper below can confirm with a tape or a thin wire pushed up through the pilot hole.

:::warning Rafters aren't always straight or evenly spaced
Older homes in particular can have rafters that wander, are doubled at openings, or are spaced oddly around skylights, chimneys and hips. Don't assume the spacing continues across the whole roof. Verify every attachment location with a pilot hole. A missed hole must be sealed the way the flashing or racking manufacturer specifies, not just smeared with caulk.
:::

### Attachment spacing comes from engineering

How far apart attachments can be along a rail is called the **span**. It depends on:

- **Wind speed** for the site (from the building code's wind maps, which come from ASCE 7).
- **Ground snow load** for the site.
- **Roof zone.** Wind suction is much stronger near roof edges, corners and ridges than in the middle of the roof. ASCE 7 divides the roof into zones, and attachments in edge and corner zones usually need to be closer together.
- **Roof pitch, building height, exposure category** (open country vs suburban) and the rail's strength.

Racking manufacturers publish **span tables** engineered for these conditions, and the permit plan set states the maximum span and the attachment pattern for your job. You don't calculate wind loads in the field. You follow the table and the plans, and you call your lead if the roof doesn't match them.

### Worked example: attachment layout

**Known:** The plan set allows a maximum attachment span of **48 in** in the interior roof zone and **24 in** in the corner zone. Rafters are **24 in o.c.** One row of modules needs **two rails**, each **20 ft (240 in)** long, entirely in the interior zone.

**Find:** the attachment spacing and how many attachments the row needs.

1. **Match the span to the rafters.** Attachments can only land on rafters, so possible spacings are 24, 48, 72 in… The largest that doesn't exceed 48 in is **48 in: every other rafter**.
2. **Spans per rail:** 240 in ÷ 48 in = **5 spans**.
3. **Attachments per rail:** 5 spans + 1 = **6 attachments** (a fence with 5 sections needs 6 posts).
4. **Whole row:** 2 rails × 6 = **12 attachments**.
5. **Check:** if part of the row extended into the corner zone, attachments there would drop to 24 in (every rafter). Also check the manual's limit on **cantilever**, the length of rail that overhangs past the last attachment. In a real layout the rail ends rarely land exactly on a rafter, so the end attachments move inward and the cantilever must stay within the allowed limit.

Some manuals also tell you to **stagger** attachments between the upper and lower rails so the load spreads across more rafters. Follow what your system specifies.

## Attachments and flashing

### Lag screws: embedment and pilot holes

Most shingle-roof attachments use a **[[lag screw]]** (lag bolt): a heavy wood screw with a hex head, often 5/16 in diameter. Its holding power against pull-out (withdrawal) comes from the threads gripping solid wood, so three things matter:

- **Embedment depth.** The racking manual specifies minimum **thread embedment into the rafter**, often around 2½ in for typical residential mounts. Only wood counts: the shingles, deck and flashing above the rafter don't hold anything. The tapered tip doesn't count fully either.
- **Pilot hole.** Driving a lag without a pilot hole can split the rafter. A hole that's too big strips the threads. Wood engineering standards (the American Wood Council's NDS) size lag screw lead holes as a percentage of the screw diameter, based on wood density. Use the bit size the racking or flashing manual specifies.
- **Driving it right.** Drive the lag perpendicular to the roof, into the center of the rafter. Stop when the mount is seated firmly. **Overdriving** crushes the shingles and deck, dimples the flashing and can strip the threads, and an impact driver makes that easy to do. Many manuals specify final tightening by hand or with a torque setting.

#### Worked example: choosing the lag length

**Known:** The manual requires **2½ in** minimum thread embedment into the rafter. Above the rafter: 7/16 in OSB deck (0.4375 in), about 1/4 in of shingle layers at the attachment point, and a flashing plus mount base that together are about 1/4 in thick.

1. **Material above the rafter:** 0.4375 + 0.25 + 0.25 = **0.9375 in** (just under 1 in).
2. **Minimum lag length:** 2.5 + 0.9375 = **3.44 in** of threaded length below the head.
3. **Choose:** a 3½ in lag leaves only about 2.56 in in the rafter, and part of that is the tapered tip, so it's marginal. A **4 in** lag (about 3 in of embedment) clears the requirement with margin, as long as the rafter is deep enough that the tip doesn't exit the far side. Always use the lag the manual or plan set specifies if it names one.

### Flashing: let water shed over the penetration

On a shingle roof, a **[[flashing]]** is a flat sheet of aluminum or galvanized steel that the mount sits on (or passes through). It works because of where it goes in the shingle layers:

1. **The upper edge slides under the shingle course above** the attachment point, far enough to sit under the next course's overlap. You may need to carefully break the seal strip and pry or cut out roofing nails in the way with a flat bar, so the flashing can slide up flat.
2. **The lower edge lies on top of the shingle below.** Water running down the roof flows over the shingle above, onto the flashing, past the mount and off onto the shingle below. It never has a path under a layer.
3. **The penetration is sealed** with the sealant or gasket the flashing system specifies: usually sealant injected into the pilot hole and under the flashing or mount, plus an EPDM or similar gasket. The sealant is a backup. **The lapping is what keeps the water out.**
4. **Reseal any shingles you lifted** and replace removed nails per the manual, so wind can't peel them.

![Cross-section of a shingle roof running downhill from left to right. Shingle courses overlap like fish scales over the underlayment and deck. A metal flashing is shown with its upper edge tucked under the shingle course above and its lower edge lying on top of the shingle below. A mount and lag pass through the flashing into the rafter with sealant at the penetration. Blue arrows show rainwater flowing over the upper shingle, onto the flashing, around the mount and off onto the lower shingle. A second, wrong example shows a flashing lying on top of the upper shingle, with water running underneath it into the hole.](images/ch14-flashing-layers.svg "Figure 14.2 · Flashing works by lapping, not by sealant. Upper edge under the course above, lower edge on top of the course below, so water always flows over the penetration.")

:::field The leak that showed up in the bedroom
A crew installed a clean-looking array in August. In February the customer called about a water stain on the bedroom ceiling. On the roof, one flashing had been slid only half an inch under the course above because a roofing nail was in the way, so wind-driven rain ran over its top edge and straight into the lag hole. Removing the nail would have taken 30 seconds. Inspect every flashing as if you'll be the one paying for the drywall.
:::

### Rail-based vs rail-less

- **Rail-based** systems run two aluminum rails (or more) across the rafters, attached with feet or mounts, and clamp the modules to the rails. Rails make it easy to align rows and to span between attachments, and they carry the wire management.
- **Rail-less** (direct-attach or "shared rail") systems clamp module frames directly to mounts on the roof, sometimes with short splice pieces linking modules. Fewer parts to carry up the ladder and often faster, but each mount must line up with the module frame and the rafter, so layout precision matters more.

Both are common, and both must be installed exactly as their manual describes.

### UL 2703: what the listing covers

Racking for PV is evaluated to **[[UL 2703]]**. The standard covers mounting systems, clamps and ground lugs for PV modules, including:

- **Mechanical loading** of the system as tested.
- **Bonding**: many UL 2703 systems are listed to bond module frames to the rail through the clamps or integrated bonding hardware, so the metal parts form an effective ground-fault current path back to the equipment grounding conductor (NEC 690.43, [Chapter 9](#/ch/ch09)). This only works with the exact modules and components listed in the racking manual, installed as described.
- **Fire classification**: building codes require roof-mounted PV systems to carry a fire classification suitable for the roof, which is tested as a system (racking plus module fire type) under UL 2703.

:::code UL 2703 · NEC 110.3(B)
NEC 110.3(B) says listed equipment must be installed and used according to its listing and labeling instructions. If the manual says to use a specific bonding clip, torque value, module list or clamp zone, that's not a suggestion. Substitutions (a different module, a different clamp, a missing bonding washer) can void both the bonding and the fire classification, and an inspector can fail the job for it.
:::

### Wind and snow loads in plain terms

**Wind** pushes *and* pulls. On most roofs, the critical case is **uplift**, the suction that tries to rip the array off. Edges and corners see the most. **Snow** pushes down, adding weight on the modules, rails and roof. Heavy snow can also slide off arrays in sheets, so snow guards and the area below the eave matter in snow country.

Building codes adopt **ASCE 7** (*Minimum Design Loads and Associated Criteria for Buildings and Other Structures*) for these loads, and the racking manufacturer's engineered span tables are built from it. Your job: confirm the site's design wind speed, snow load, and exposure on the plans match the table you're using, and install to it.

## Rails, module clamps and torque

![Top view of two rows of modules on horizontal rails crossing vertical rafters at 24 inches on center. Attachment feet sit on every other rafter, 48 inches apart. Mid clamps hold the gap between adjacent modules and end clamps hold the outer edges of each row. Amber bands on each module's long frame mark the manufacturer's allowed clamp zone, and the rails cross the modules inside those bands. The rail cantilever past the last foot is labeled as limited by the racking manual.](images/ch14-rail-clamp-layout.svg "Figure 14.3 · A rail layout from above. The rails must cross each module inside its clamp zone, attachments land on rafters at no more than the allowed span, and end clamps and mid clamps go where the manual shows them.")

### Mid clamps and end clamps

- **Mid clamps** sit between two modules and hold both frames at once.
- **End clamps** hold the outer edge of the first and last module in each row.

Rail-less systems use the same idea with mount-level clamps.

### Clamp zones

The module manufacturer's installation manual shows where on the frame the module may be clamped, called the **[[clamp zone]]** or mounting zone, and which mounting method goes with which load rating. The zone is usually a band along the long sides of the frame, set inward from the corners. If you clamp outside the zone, the module may be rated for much lower loads, the glass can crack under snow or wind, and the module warranty and UL listing may not apply. So **the rail spacing up the roof is set by the module's clamp zone**, not by convenience.

### Torque

Every bolted connection in the racking system has a **[[torque]]** specification, set by the manufacturer. Too loose and things vibrate apart or lose their bond. Too tight and you crush the frame, strip threads, or break the bonding teeth. Use a calibrated torque wrench or a driver with a verified clutch setting, not "feel."

Many crews also put a **torque mark** (a stripe of paint pen across the nut and the part it sits on) on each bolt after torquing it. Anyone can then see at a glance that it was torqued, and later whether it has turned. You'll see this again in commissioning ([Chapter 16](#/ch/ch16)).

#### Worked example: converting a torque spec

A manual lists a mid-clamp torque of **16 N·m** (newton-meters), but your wrench reads in inch-pounds and foot-pounds. (This number is for practice only. Use your manual's value.)

1. 1 N·m = 8.851 in·lb, so 16 × 8.851 = **141.6 in·lb**.
2. 1 ft·lb = 12 in·lb, so 141.6 ÷ 12 = **11.8 ft·lb**.
3. **Check:** 1 ft·lb = 1.356 N·m, and 11.8 × 1.356 = 16.0 N·m. ✓

Setting a wrench to 16 *ft·lb* by mistake would apply 16 × 1.356 = 21.7 N·m, about 36% over spec.

### Thermal expansion and grounding at splices

Long aluminum rails grow and shrink with temperature. Manuals limit continuous rail length and specify **expansion gaps** at splices for long runs. Where rails are spliced, the manual also tells you whether the splice bonds the two rails or whether a bonding jumper is needed.

## Wire management

Wire management is where a neat install separates itself from a sloppy one, and where inspectors look closely. The goal: every conductor is supported, protected from sharp edges and sunlight damage where required, kept off the roof surface, and arranged so water can't follow it into equipment.

- **Use the right conductor.** Exposed single conductors in the array are usually **[[PV wire]]** or **USE-2** rated for sunlight and wet locations (NEC 690.31). Module leads are already PV wire with connectors.
- **Keep wires off the roof surface.** Conductors lying on shingles get abraded, cooked, chewed by animals and buried in debris and ice. Secure them to the rails or module frames with listed clips or UV-rated ties, keeping slack to a minimum without pulling connectors tight. Cheap plastic zip ties can become brittle in sunlight and fail. Use what the racking manual and your company approve.
- **Mind the bend radius and sharp edges.** Don't kink conductors around frame corners or pinch them under clamps.
- **Support connectors.** [[MC4]]-style connectors shouldn't hang loose or sit in puddles. Mate only connectors of the same manufacturer and type, unless they are specifically listed as compatible. Cross-mating different brands violates their listing (NEC 110.3(B)) and is a known cause of hot, failed connections. Fully click them home.
- **Drip loops.** Where a cable enters a box or conduit from above, form a downward loop so water drips off the bottom of the loop instead of running into the fitting.
- **Transition to conduit.** Circuits leave the array through a junction box or pass-through into conduit or cable assemblies down to the inverter.

:::code NEC 310.15(B)(2) · rooftop raceways
Sun-baked conduit on a roof gets far hotter than the air. Under the 2023 NEC, raceways or cables exposed to sunlight on a rooftop and less than 7/8 inch (23 mm) above the roof must add 33 °C (60 °F) to the ambient temperature when you correct conductor ampacity ([Chapter 8](#/ch/ch08)). Mount rooftop conduit on supports that keep it at least 7/8 inch up, or size the conductors for the adder. Many designers avoid long rooftop conduit runs entirely by routing through the attic where allowed.
:::

:::tip Leave the array the way you want to find it in ten years
Label each home run at the junction box, leave a service loop, keep connectors clear of the rail channels where water collects, and take photos of the wiring under the modules before the last row goes on. The next tech who troubleshoots this array, possibly you, will be grateful ([Chapter 12](#/ch/ch12)).
:::

## Ground-mount overview

When the roof is shaded, too small, too old or the wrong shape, a **ground mount** may be better. Ground mounts can face due south at an ideal tilt, stay cooler (slightly higher output), and are easier to clean and service.

The main pieces:

- **Foundations**: driven steel piles, helical (screw) piles, or concrete piers. The type and depth depend on soil, frost depth and engineering. A geotechnical check may be needed.
- **Structure**: steel or aluminum posts, beams and purlins, sized by engineered tables for the site's wind and snow loads, just like roof racking.
- **Trenching**: the circuits run underground to the house in conduit or direct-burial cable at the depths in **NEC Table 300.5**. **Call 811 before you dig**, every time, so buried utility lines are marked.
- **Clearances and access**: setbacks from property lines (zoning), fencing or guards where required, and enough height that modules don't get buried in snow or hit by mowers.

Ground mounts trade roof risk for different risks: heavy equipment, trenching and buried utilities. The same rules apply: engineered drawings, manufacturer manuals, and the right training for the equipment you use.

## Check your understanding

```quiz
Q: Why must structural roof attachments land in a rafter instead of just the roof deck?
- The deck is too hard to drill
* The deck is too thin to hold a lag screw against wind uplift; the load has to go into the framing
- Building codes ban drilling into decking
- Rafters conduct ground-fault current
> Wind suction tries to lift the array. Only solid framing (rafters or truss top chords) gives the lag screw enough wood for the required thread embedment.

Q: On a shingle roof, where does the upper edge of a flashing go?
* Under the shingle course above the attachment
- On top of the shingle course above, sealed with caulk
- Under the roof deck
- Directly on the underlayment with no shingles over it
> The flashing is lapped like a shingle: upper edge under the course above, lower edge on top of the course below, so water flows over it. Sealant is a backup, not the main defense.

Q: The plan set allows a 48-inch maximum span and rafters are 16 inches on center. What's the largest attachment spacing you can use?
- 32 inches
* 48 inches (every third rafter)
- 64 inches
- 16 inches only
> Attachments land only on rafters, so possible spacings are 16, 32, 48, 64 in… The largest that doesn't exceed 48 in is 48 in, every third rafter.

Q: A manual requires 2½ in of thread embedment. The deck, shingles, flashing and mount base add up to 1 in above the rafter. What's the minimum lag length?
- 2½ in
- 3 in
* 3½ in, and a longer lag gives margin for the tapered tip
- 1 in
> 2.5 + 1.0 = 3.5 in minimum. Because the tapered tip doesn't hold fully, crews usually pick the next size up if the rafter is deep enough, or the size the manual specifies.

Q: What happens if you clamp a module outside the manufacturer's clamp zone?
- Nothing, as long as the clamp is tight
- The module produces less power
* The module may not meet its load rating and the warranty or listing may not apply
- The bonding path becomes stronger
> Clamp zones are tied to the module's tested mechanical load ratings. Clamping outside them risks cracked glass and voids the warranty and listing.

Q: Under the 2023 NEC, why keep rooftop conduit at least 7/8 inch above the roof?
- To make the conduit easier to paint
* Closer than that, you must add 33 °C to the ambient temperature when correcting ampacity
- It's required for fire pathways
- To keep it away from the flashing
> Conduit lying on a sunny roof gets very hot. NEC 310.15(B)(2) adds 33 °C (60 °F) for raceways less than 7/8 in above the roof.
```
