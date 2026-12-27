---
id: ch09
number: 9
part: 2
title: Grounding & Bonding
lede: Grounding and bonding aren't the same job. Bonding ties metal together so a fault has a low-resistance path home; grounding connects the system to the earth. Learn both and you'll stop confusing them.
minutes: 22
nec: 250.4 · 250.122 · 690.41 · 690.43 · 690.45 · 690.47
sources:
  - NFPA 70 (NEC) 2023 | Art. 250 Parts I, III, VI, VII; Art. 690 Part V (690.41–690.47) | https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
  - IAEI Magazine: 2023 National Electrical Code and Photovoltaic Power Systems | 690.41(A) and 690.43(C) revisions | https://iaeimagazine.org/columns/photovoltaic/2023-national-electrical-code-and-photovoltaic-power-systems
  - IAEI Magazine: On the grounding and bonding of solar photovoltaic systems | Functional grounding, EGC paths | https://iaeimagazine.org/issue/2021-january-february/on-the-grounding-and-bonding-of-solar-photovoltaic-systems/
  - EC&M: NEC requirements for solar, Part 1 | 690.41(B) GFDI and 690.45 EGC sizing summary | https://www.ecmweb.com/national-electrical-code/code-basics/article/55042240/nec-requirements-for-solar-part-1
  - EC&M: The Differences Between Grounding and Bonding | Effective ground-fault current path, 250.120(C) | https://www.ecmweb.com/national-electrical-code/code-basics/article/21168430/the-differences-between-grounding-and-bonding-part-7-of-12
  - Mike Holt: 2020 NEC 690.47 grounding electrode system (PDF) | Array electrodes are optional, not required | https://www.mikeholt.com/files/PDF/20SOLAR_690.47.pdf
  - Wiley/Hubbell: WEEB washer theory guide | How bonding washers pierce anodizing | https://hubbellcdn.com/brochure/WIL_WEEB_Washer_Guide_Washer_Theory_BRO.pdf
  - Wiley/Hubbell: WEEB UL 2703 certification | Bonding device listed to UL 2703 / UL 467 | https://hubbellcdn.com/certificationdoc/WIL-WEEB_ULR2703-CERT.pdf
  - NYSERDA: Field Inspection Reference, 2023 NEC Residential | Inspector checklist for grounding and bonding | https://www.nyserda.ny.gov/-/media/Project/Nyserda/Files/Programs/Energy-Storage/Field-Inspection-Reference-2023-NEC-Residential.pdf
---

Ask ten new installers what "grounding" means and you'll get ten answers, most of them about "sending electricity into the dirt." That picture is the source of most grounding mistakes. This chapter separates the two jobs, **bonding** and **grounding**, explains why each exists, and then applies them to PV arrays: how to size the [[equipment grounding conductor]], how to bond module frames and racking, and what "functionally grounded" means on a modern inverter's datasheet.

:::danger Grounding protects people only when it's complete
A missing bond doesn't show up in production numbers. The system works fine until insulation fails, and then a rail, a frame or a conduit can sit at full string voltage with no breaker tripping. Every bonding connection you make or skip is a life-safety decision. Do this work under a qualified supervisor until you've been trained on it.
:::

## Two different jobs: grounding vs. bonding

The NEC defines the words carefully, and the definitions are worth learning word for word:

- **[[Grounded|Grounded (grounding)]]**: connected to the earth, or to a conductive body that extends the earth connection.
- **[[Bonded|Bonded (bonding)]]**: connected so that metal parts stay electrically continuous with each other.

Put simply, **bonding** ties metal things to *each other*, and **grounding** ties the whole system to the *earth*. 250.4 lists the jobs that grounding and bonding do together. For a grounded AC system like a house service they are:

1. **Limit voltage** from lightning, line surges, or accidental contact with higher-voltage lines, and stabilize voltage to earth during normal operation. *(This is grounding: the earth connection.)*
2. **Make non-current-carrying metal safe.** Enclosures, raceways, rails and frames are connected together and back to the source, so they can't sit at a dangerous voltage. *(This is bonding.)*
3. **Create an effective ground-fault current path**: a permanent, low-[[impedance]] path that carries fault current back to the source so the [[OCPD|overcurrent protective device]] opens quickly. *(Bonding plus the equipment grounding conductor.)*

![Side-by-side diagram. Left panel labeled BONDING shows module frames, rails, a junction box and a conduit all joined to each other by green jumpers, with the note 'keeps all metal at the same voltage.' Right panel labeled GROUNDING shows a service panel connected by a grounding electrode conductor to a ground rod and a water pipe in the earth, with the note 'references the system to earth; handles lightning and surges.' A center strip states that the earth is NOT a fault-current path.](images/ch09-grounding-vs-bonding.svg "Figure 9.1 · Bonding joins metal to metal; grounding joins the system to the earth. The two jobs work together, but they aren't the same thing.")

### The earth is not a fault path

Here's the misconception that matters most. **The earth is a poor conductor and must never be relied on to clear a fault.** NEC 250.4(A)(5) says plainly that the earth can't be treated as an effective ground-fault current path.

Here's why, with numbers. A single 8 ft ground rod commonly measures around 25 Ω or more to remote earth (250.53 calls for a supplemental electrode when one rod can't reach 25 Ω). Suppose a 120 V hot conductor faults to a metal rack that is grounded only through its own rod, with another 25 Ω back at the service:

- Fault current ≈ 120 V ÷ (25 Ω + 25 Ω) = **2.4 A**.
- A 20 A breaker will **never** trip on 2.4 A.
- The rack now sits at about half of 120 V (≈ 60 V) to the ground you're standing on, indefinitely.

Now connect the same rack with a copper equipment grounding conductor back to the panel, where the [[main bonding jumper]] ties it to the neutral. The loop resistance drops to a fraction of an ohm, the fault current jumps to hundreds or thousands of amps, and the breaker trips in milliseconds. **The low-impedance metal path, not the dirt, is what makes the breaker trip.**

![Diagram of a 120/240 V service panel with a hot conductor faulting to a metal enclosure. A thick red arrow path shows fault current flowing from the fault point through the green equipment grounding conductor to the panel's ground bar, across the main bonding jumper to the neutral bar, and back through the neutral to the utility transformer. A small faded dashed arrow through the earth between two ground rods is labeled 'earth path: high resistance, about 2 A, breaker does NOT trip.' A callout shows the main path is less than 1 ohm and causes hundreds of amps and a fast trip.](images/ch09-fault-current-path.svg "Figure 9.2 · The effective ground-fault current path. Fault current returns to the source through the EGC and main bonding jumper, not through the earth.")

### Vocabulary you'll use daily

| Term | What it is | Typical example |
|---|---|---|
| Equipment grounding conductor (EGC) | Conductor that bonds metal equipment back to the source's grounding point | Green or bare copper wire in the circuit; also metal conduit where permitted (250.118) |
| [[Grounding electrode]] | Conductive object in direct contact with the earth | Ground rod, concrete-encased electrode (Ufer), metal water pipe |
| [[Grounding electrode conductor]] (GEC) | Conductor from the system's bonding point to the electrode | Copper wire from service panel to ground rod |
| Main bonding jumper | The one place where neutral and equipment grounding are joined in a service | Green screw or strap in the main panel |
| Bonding jumper | Short conductor that makes two metal parts continuous | Jumper across an expansion joint or rail splice |

:::warning Neutral and ground join in exactly one place
In a typical service, the neutral (grounded conductor) and the equipment grounding system are bonded together **only** at the service, through the main bonding jumper (or at a separately derived system). Bonding them again in a subpanel, an AC disconnect or a combiner puts normal neutral current on the EGCs, raceways and racking. Remove the bonding screw in subpanels, and keep neutral and ground bars separate downstream of the service.
:::

## System grounding: how PV circuits reference the earth

"System grounding" asks a different question from equipment grounding: **is one of the current-carrying conductors intentionally connected to ground?** In a house service the answer is yes: the neutral is solidly grounded at the service. PV DC circuits have changed over the years.

### From solidly grounded to functionally grounded

Older string inverters (mostly with transformers) **solidly grounded** one DC conductor, usually the negative, through a fuse inside the inverter. The white-marked DC conductor really was a grounded conductor.

Most inverters sold today are **transformerless** (non-isolated). Their DC side has no solid connection to ground. Instead the NEC recognizes a **[[functionally grounded PV system]]**, defined in Article 690 as a PV system with an electrical reference to ground that is not solidly grounded. The reference might come through the inverter's electronics, a high-impedance path, or the inverter's grounded AC output. What this means for you:

- **Treat both DC conductors as live and dangerous.** Neither PV+ nor PV− is safe to touch, even with the inverter off.
- A conductor that's *functionally* grounded is **not** marked or treated like a solidly grounded conductor. Follow the inverter manufacturer's instructions and 690.31 marking rules for PV DC circuits.
- The inverter continuously monitors **isolation** between the DC conductors and ground (see [ground-fault detection](#/ch/ch09/ground-fault-detection-690-41-b) below).

:::code NEC 690.41(A) · PV system grounding configurations
690.41(A) lists the permitted DC configurations: two-wire circuits with one functionally grounded conductor; bipolar circuits per 690.7(C); circuits not isolated from a grounded inverter output; ungrounded circuits; solidly grounded circuits (now limited to small systems, as described in 690.41(A)(5)); and other methods that provide equivalent protection and use listed equipment. The 2023 edition made only minor wording changes here. Your inverter's installation manual tells you which configuration it uses.
:::

### Ground-fault detection (690.41(B))

A [[ground fault]] on a PV DC circuit is dangerous for an odd reason: PV modules are **current-limited**. A failed conductor touching a grounded rail might draw only a few amps, never enough to blow a fuse. Uncleared ground faults have started fires, including a well-known case where a second fault combined with an undetected first one.

That's why 690.41(B) requires **[[GFDI|ground-fault detection and interruption]]** on PV system DC circuits over 30 V or 8 A. The device or system must detect faults on the PV DC circuits, *including any functionally grounded conductors*, and be listed for providing GFDI protection. When a fault is detected, the faulted circuits must be controlled so the fault current stops, typically by the inverter stopping export and isolating or de-energizing the array, and the inverter displays a fault indication. In practice this protection is built into every listed interactive inverter. You'll see it as an "isolation fault," "Riso low" or "ground fault" error code, covered in [Chapter 12](#/ch/ch12).

:::note What's changing in 2026
Commentary on the 2026 NEC reports that 690.41(B) was revised because some PV DC components could mask a ground fault and stop GFDI equipment from operating as intended. The core requirement (listed GFDI on PV DC circuits) stays the same. Check the edition your AHJ enforces.
:::

## Equipment grounding conductors and EGC sizing

Every piece of exposed, non-current-carrying metal in a PV system that could become energized has to be connected to an EGC: module frames, racking, metal [[junction box|junction boxes]], combiners, inverter enclosures, metal raceways and disconnects. **690.43** applies this to PV equipment, and it applies whatever the system's grounding configuration is. Even an "ungrounded" or functionally grounded array needs a full equipment grounding system.

Key points from 690.43 (2023):

- Metal parts are grounded per 250.134 or 250.136. Devices used to bond module frames and racking must be **listed, labeled and identified** for bonding PV modules.
- Equipment secured to grounded metal supports can be bonded through those supports, if the devices joining them are identified for bonding.
- EGCs for PV circuits must run in the same raceway, cable or trench as the circuit conductors when they leave the array vicinity. **Within the array**, the 2023 edition clarifies that EGCs may run separately from the PV circuit conductors (for example, a bare copper bonding conductor along the racking).

### Sizing the EGC: 250.122 + 690.45

**690.45** sends you to **Table 250.122**, which sizes the EGC from the **rating of the overcurrent device** protecting the circuit, not from the conductor size or the load. Where a PV circuit has **no** OCPD (for example, one or two strings that need no fuses), you use an *assumed* OCPD sized according to 690.9(B).

| OCPD rating (A) | Copper EGC | Aluminum or copper-clad Al EGC |
|---|---|---|
| 15 | 14 AWG | 12 AWG |
| 20 | 12 AWG | 10 AWG |
| 60 | 10 AWG | 8 AWG |
| 100 | 8 AWG | 6 AWG |
| 200 | 6 AWG | 4 AWG |
| 300 | 4 AWG | 2 AWG |
| 400 | 3 AWG | 1 AWG |

*Excerpt of NEC Table 250.122. Each row covers ratings up to and including the value shown (for example, a 40 A breaker falls in the 60 A row). The EGC never has to be larger than the circuit conductors.*

Two more rules can change the answer:

- **Upsizing for voltage drop (250.122(B)).** If you increase the *ungrounded* conductors beyond the minimum (usually for voltage drop), a wire-type EGC must be increased **proportionally by circular-mil area**. **Exception for PV:** 690.45 says that EGCs for PV system DC circuits don't have to be increased to address voltage drop. That relief covers PV DC circuits; it does **not** cover the inverter's AC output circuit, which follows 250.122(B).
- **Physical protection (250.120(C) via 690.46).** An array EGC smaller than 6 AWG must be protected from physical damage, by raceway or cable armor, unless it's installed where it isn't exposed to damage. That's why many installers run a **6 AWG bare copper** bonding conductor along exposed racking even when the table allows 12 AWG.

### Worked example: sizing EGCs for a residential system

**Known:** Two strings feed a 7.6 kW single-phase (240 V) string inverter. Module [[Isc]] = 11.5 A. Each string is its own circuit, with no fuses. Inverter max continuous AC output = 7,600 W ÷ 240 V. The AC run to the main panel is 150 ft, so the AC conductors were upsized from 8 AWG to 6 AWG copper for voltage drop.

**Find:** The minimum copper EGC for (a) the PV string circuits and (b) the inverter output circuit.

**Step 1: PV string circuits (DC).**
- Maximum circuit current per 690.8(A): 1.25 × Isc = 1.25 × 11.5 A = **14.375 A**.
- No fuse is installed, so use the assumed OCPD per 690.9(B): at least 1.25 × 14.375 A = 17.97 A, so the next standard size is **20 A**.
- Table 250.122, 20 A row: **12 AWG copper**.
- Voltage drop: no proportional increase is required for PV DC circuits (690.45).
- Physical protection: if a 12 AWG EGC would be exposed along the racking, protect it or use **6 AWG** bare copper there (250.120(C)).

**Step 2: inverter output circuit (AC), minimum size.**
- Continuous output current: 7,600 W ÷ 240 V = **31.67 A**.
- OCPD ≥ 125% of continuous current: 1.25 × 31.67 A = 39.6 A, so use a **40 A** breaker.
- Table 250.122: 40 A falls in the **60 A row**, so the EGC is **10 AWG copper**.

**Step 3: adjust for the upsized AC conductors (250.122(B)).**
- The minimum phase conductor would be 8 AWG Cu (50 A at 75 °C). It was increased to 6 AWG.
- Area ratio: 6 AWG = 26,240 cmil; 8 AWG = 16,510 cmil, so the ratio = 26,240 ÷ 16,510 = **1.589**.
- 10 AWG EGC = 10,380 cmil × 1.589 = **16,497 cmil**.
- Choose the next size at or above 16,497 cmil: **8 AWG (16,510 cmil)**.

**Check:** The EGC (8 AWG) isn't larger than the phase conductors (6 AWG). ✔ The DC EGC (12 AWG minimum, 6 AWG where exposed) meets both 250.122 and 250.120(C). ✔

:::tip Size from the breaker, not the wire
On exams and inspections, the most common EGC mistake is sizing from the conductor's ampacity. Ask "what breaker or fuse protects this circuit?" first, then read Table 250.122. Then ask whether the conductors were upsized.
:::

## Bonding module frames and racking

Aluminum module frames and rails are **anodized**, which leaves a hard oxide layer that insulates well. Two anodized parts bolted together may *look* connected and still measure open on an ohmmeter. Bonding a PV array means breaking through that coating at every connection in the fault path, with hardware that's been tested to do it reliably for decades outdoors.

### Three common bonding methods

1. **Lay-in lugs on every module.** The traditional method: a listed, tin-plated grounding lug bolted to each module frame at the manufacturer's marked grounding hole, with a continuous bare copper EGC run lug to lug. It's reliable but slow, and each lug's hardware must be listed for the dissimilar metals involved (copper against aluminum needs tin-plated or stainless hardware and the right lug).
2. **Bonding washers (WEEBs) and bonding clamps.** A [[WEEB]] (Washer, Electrical Equipment Bond) is a stainless washer with teeth that pierce the anodizing on both the module frame and the rail when the clamp bolt is torqued to spec. Many mid-clamps now have bonding pins or teeth built in.
3. **[[UL 2703]] racking with integrated bonding.** Most residential racking today is listed to UL 2703 for **bonding and grounding** (and often mechanical loading and fire classification). The clamps, splices and module frames form the bond path, and you add **one** listed grounding lug per electrically continuous rail section (or per the manual) to connect the EGC.

![Isometric drawing of two framed PV modules on two aluminum rails. Callouts show: a mid-clamp with bonding pins piercing anodized frames (labeled 'integrated bonding, UL 2703'), a rail splice with a bonding strap or bonding splice, a WEEB washer detail showing teeth biting through the anodized layer, and a single listed lay-in lug on the rail end with a green 6 AWG bare copper EGC running toward the inverter. A note at the bottom reads 'Every separate rail section needs a bond path: follow the racking manual's bonding diagram.'](images/ch09-racking-bonding.svg "Figure 9.3 · Bonding a typical rail-mounted array. The clamps, splices and one listed lug form a continuous fault path to the EGC.")

### What the listing covers, and what it doesn't

A UL 2703 mark on a box doesn't by itself mean your installation is bonded. Check:

- **What the product was evaluated for.** A UL 2703 listing can cover bonding/grounding, mechanical load and fire classification, and a given product may not cover all three. Check the certification (for example in UL Product iQ) and the installation manual.
- **Module compatibility.** The racking manual lists the module frames it was tested with. A module that isn't on the list may not bond reliably through those clamps.
- **Torque.** Bonding teeth only pierce when the bolt reaches the specified torque. Use a calibrated torque wrench, not "good and tight."
- **Single use.** Many bonding washers and pins are good for **one** installation. If you remove a module, replace the bonding hardware as the manual requires.
- **Splices and thermal breaks.** Some rail splices bond and some need a separate jumper. A rail with a thermal-expansion gap needs a bonding jumper across it.

:::field The continuity check
Before you leave the roof, many crews take a low-resistance ohmmeter reading from the far corner module frame to the EGC lug, and from rail section to rail section. The reading should be a fraction of an ohm. A reading of "OL" from one rail section means it never got a bond path, which is common when a crew splits a row around a vent and forgets the jumper.
:::

## The grounding electrode system (690.47)

The **grounding electrode system** is the earth connection: ground rods, concrete-encased electrodes, metal water pipe and so on, all joined together under Article 250 Part III. For PV systems on buildings, 690.47 says the PV system's equipment grounding is connected to the **building's** grounding electrode system, normally through the EGC in the inverter output circuit back to the service. You usually don't need a new electrode for a rooftop array.

- **690.47(A):** a building or structure supporting a PV system must have a grounding electrode system installed per Part III of Article 250, and the PV array EGCs connect to it as described in 250.
- **Additional (auxiliary) electrodes:** the 2017 through 2023 editions *permit* a separate electrode at a ground-mounted or pole-mounted array (connected per 250.54), but don't require one. Commentary on the 2026 edition reports that 690.47(B) was deleted so that PV electrode rules rely entirely on Article 250.
- A ground-mounted array **remote from the building** still needs its EGC run back with the circuit conductors. Its own ground rod (if you install one) is a supplement, never a replacement for the EGC.

:::warning A ground rod is not a substitute for an EGC
"Just drive a rod at the array" is still heard on job sites. It does nothing to clear a fault, because of the earth resistance problem in section 1. The EGC back to the source is what clears faults. An auxiliary rod at the array can help with lightning and surges if your AHJ or design calls for it.
:::

## Common grounding and bonding mistakes

| Mistake | Why it's a problem | Fix |
|---|---|---|
| Neutral and ground bonded in a subpanel or AC disconnect | Neutral current flows on EGCs, conduit and racking; can energize metal and confuse GFDI | Bond only at the service; isolate neutral bars downstream |
| EGC sized from the conductor ampacity | May be undersized after a breaker change | Size from the OCPD with Table 250.122; upsize proportionally for AC voltage-drop upsizing |
| Rail section with no bond path | Frames on that section aren't grounded; fault can't clear | Follow racking bonding diagram; add listed jumper or lug |
| Reusing single-use bonding washers or clamps | Teeth already deformed; no reliable bite into anodizing | Replace per manual |
| Copper lug or wire touching aluminum directly | Galvanic corrosion; bond fails over years | Use listed tin-plated lugs and stainless hardware |
| Small exposed EGC (e.g., 10 AWG) along open racking | Can be damaged; violates 250.120(C) | Use 6 AWG or protect in raceway |
| Self-tapping screw or star washer that isn't listed for bonding | Not evaluated for the fault current or long-term contact | Use only listed, identified bonding devices |
| Treating PV− as "grounded" on a transformerless inverter | Both conductors are live to ground | Treat both DC conductors as energized; follow inverter marking rules |
| Relying on a ground rod at the array instead of an EGC | Earth can't carry enough fault current to trip OCPDs | Run an EGC with the circuit conductors |

The common thread is that grounding mistakes stay **hidden** until there's a fault. That's why inspectors open junction boxes, pull on lugs and ask to see racking listings. It's also why a professional installer documents the bonding method (lug part numbers, racking listing, torque values) in the permit set and the closeout package.

## Check your understanding

```quiz
Q: What is the main job of the equipment grounding conductor during a ground fault?
- Carry fault current into the earth so it can dissipate
* Provide a low-impedance path back to the source so the overcurrent device opens quickly
- Keep the neutral at zero volts during normal operation
- Limit lightning-induced voltage on the array
> The EGC is part of the **effective ground-fault current path** (250.4). Fault current returns to the source through metal, not dirt, and the large current trips the breaker. The earth (through a ground rod) has too much resistance to do that.

Q: A PV inverter output circuit is protected by a 40 A breaker. What is the minimum copper EGC from Table 250.122, assuming conductors aren't upsized?
- 12 AWG
* 10 AWG
- 8 AWG
- 6 AWG
> 40 A falls in the **60 A** row of Table 250.122, which gives **10 AWG copper**. You size the EGC from the OCPD rating, not from the conductor.

Q: Most modern transformerless inverters create which kind of PV system?
- Solidly grounded, negative conductor bonded to ground
* Functionally grounded, with an electrical reference to ground that isn't solidly grounded
- Ungrounded with no ground-fault monitoring
- Bipolar with a grounded center tap
> Transformerless inverters have no solid DC-to-ground bond. The NEC calls this a **functionally grounded** PV system. Treat both PV+ and PV− as energized relative to ground.

Q: Why do anodized aluminum rails and module frames need special bonding hardware?
- Aluminum can't carry fault current
* The anodized coating is an insulator, so the hardware has to pierce it to make a reliable bond
- UL 2703 forbids copper conductors on aluminum
- The NEC requires one ground rod per module
> Anodizing is a hard, insulating oxide layer. Listed bonding devices (WEEBs, bonding clamps, listed lugs) break through it when torqued to spec, creating a durable, tested bond.

Q: The AC conductors of a 40 A inverter circuit were upsized from 8 AWG to 6 AWG copper for voltage drop. What happens to the wire-type EGC?
- Nothing; the 690.45 voltage-drop exception covers all PV-related circuits
- It must match the phase conductors at 6 AWG
* It must increase in proportion to the circular-mil increase, from 10 AWG to 8 AWG
- It can be reduced to 12 AWG because the circuit is now oversized
> 250.122(B) requires a proportional increase for AC circuits: 10,380 cmil × (26,240 ÷ 16,510) ≈ 16,497 cmil, so **8 AWG**. The 690.45 relief only applies to PV system DC circuits.

Q: Where are the neutral and the equipment grounding system normally bonded together in a building's AC system?
- In every panel and disconnect
- At the PV inverter
* Only at the service, through the main bonding jumper (or at a separately derived system)
- At the ground rod
> One bond point only. Extra neutral-to-ground bonds downstream put normal neutral current on EGCs, conduit and racking.
```
