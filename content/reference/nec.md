---
id: nec
title: NEC quick reference for PV
lede: The NEC sections a residential PV installer uses most, each summarized in plain language with the chapter that explains it. Paraphrased; always read the code itself.
---

This page is a **map**, not the code. The summaries are short paraphrases meant to help you find the right section quickly. The National Electrical Code (NFPA 70) is copyrighted, and its exact wording, exceptions and conditions matter. Read it free (read-only, after creating an account) through [NFPA's free access page](https://www.nfpa.org/70), or use your own code book.

:::warning Which edition applies?
Section numbers below follow the **2023 NEC**. NFPA revises the code every three years (2017, 2020, 2023, 2026), and each state or city adopts an edition on its own schedule, sometimes with local amendments. Many jurisdictions still enforce 2017 or 2020, and some have moved to 2026. Ask your AHJ which edition and amendments apply **before** you design or install, and look up section numbers in that edition: several PV sections moved between editions.
:::

## General requirements (Chapters 1–4)

| Section | What it covers (plain language) | Chapter |
|---|---|---|
| 110.3(B) | Install listed equipment following its listing and labeling instructions. This is why the manual is part of the code. | [Ch 4](#/ch/ch04) |
| 110.14(C) | Conductor ampacity is limited by the temperature rating of the terminals it lands on (often 60 °C or 75 °C), not just the wire's insulation. | [Ch 8](#/ch/ch08) |
| 110.14(D) | Terminals with a specified torque must be tightened to that value with a suitable tool (torque screwdriver or wrench). | [Ch 4](#/ch/ch04) |
| 110.21(B) | Field-applied warning labels must be durable, suited to the environment, and use the required signal words, colors and symbols. | [Ch 16](#/ch/ch16) |
| 110.26 | Working space in front of electrical equipment: depth, width and headroom, kept clear. | [Ch 11](#/ch/ch11) |
| Article 200 | Identification of the grounded (neutral) conductor: white or gray, with rules for re-identifying larger conductors. | [Ch 9](#/ch/ch09) |
| Article 230 | Services: the utility connection, service conductors and service disconnects. Matters for supply-side connections. | [Ch 11](#/ch/ch11) |
| 240.4(D) | Small conductors have a maximum OCPD: 14 AWG Cu 15 A, 12 AWG Cu 20 A, 10 AWG Cu 30 A, unless another article allows otherwise. | [Ch 8](#/ch/ch08) |
| 240.6(A) | List of standard fuse and breaker ampere ratings used when rounding up an OCPD. | [Ch 8](#/ch/ch08) |
| 250.66 | Sizing the grounding electrode conductor based on the size of the service conductors. | [Ch 9](#/ch/ch09) |
| 250.122 | Minimum size of the equipment grounding conductor based on the rating of the upstream OCPD (Table 250.122). | [Ch 9](#/ch/ch09) |
| Article 300 | General wiring-method rules: burial depths, protection from damage, securing and supporting, raceway seals. | [Ch 8](#/ch/ch08) |
| 310.15 | How to adjust ampacity: ambient temperature correction (Table 310.15(B)(1)(1)), the rooftop raceway adder (310.15(B)(2)), and more than three current-carrying conductors (Table 310.15(C)(1)). | [Ch 8](#/ch/ch08) |
| Table 310.16 | Allowable ampacities for insulated conductors in raceway, cable or earth, by size, metal and temperature column. | [Ch 8](#/ch/ch08) |

## Chapter 9 tables

| Table | What it's for | Chapter |
|---|---|---|
| Chapter 9, Table 1 | Maximum conduit fill: 53 % of the raceway area for one conductor, 31 % for two, 40 % for three or more. | [Ch 8](#/ch/ch08) |
| Chapter 9, Table 4 | Internal dimensions and usable areas of each conduit type and trade size (EMT, PVC, RMC, etc.). | [Ch 8](#/ch/ch08) |
| Chapter 9, Table 5 | Cross-sectional area of insulated conductors (THWN-2, XHHW-2, etc.) for conduit-fill calculations. | [Ch 8](#/ch/ch08) |
| Chapter 9, Table 8 | Conductor properties, including DC resistance per 1,000 ft, used for voltage-drop calculations. | [Ch 8](#/ch/ch08) |

## Article 690: Solar photovoltaic systems

| Section | What it covers (plain language) | Chapter |
|---|---|---|
| 690.4 | General rules: PV equipment must be listed or field-labeled for the use, installed by qualified people, and multiple PV systems on one building are permitted with labeling. | [Ch 3](#/ch/ch03) |
| 690.7 | **Maximum PV system DC voltage.** Correct module Voc for the coldest expected temperature (manufacturer coefficient or Table 690.7(A)). Sets voltage limits by building type. In 2023, 690.7(D) also requires marking the maximum DC voltage. | [Ch 7](#/ch/ch07) |
| 690.8 | **Circuit sizing and current.** PV source circuit maximum current is Isc × 125 %. Conductors and OCPDs then get another 125 % (the familiar 156 %), and ampacity corrections still apply. | [Ch 8](#/ch/ch08) |
| 690.9 | **Overcurrent protection** for PV circuits and equipment: when string fuses are required, and how they're rated and located. | [Ch 8](#/ch/ch08) |
| 690.11 | **DC arc-fault protection** for PV systems operating at 80 V DC or more between any two conductors (listed AFCI or equivalent). | [Ch 10](#/ch/ch10) |
| 690.12 | **Rapid shutdown** of PV systems on buildings. Outside the array boundary (1 ft from the array): 30 V or less within 30 s. Inside the boundary: a listed PV hazard control system (UL 3741) or 80 V or less within 30 s. In 2023, 690.12(D) also holds the rapid shutdown placard and switch-label rules. | [Ch 10](#/ch/ch10) |
| 690.13 | **PV system disconnecting means** that separates the PV system from other building wiring: location, rating, marking, and a warning when both sides may be energized. | [Ch 10](#/ch/ch10) |
| 690.15 | **PV equipment disconnects and isolating devices** that let you isolate inverters, MLPE, fuses and other equipment for service. | [Ch 10](#/ch/ch10) |
| 690.31 | **Wiring methods** for PV circuits: approved cable types, PV wire in free air, conductors inside buildings in metal raceway, identification and labeling of PV circuits. Reorganized in 2023, with a new part for systems over 1,000 V DC. | [Ch 8](#/ch/ch08) |
| 690.33 | **Connectors** (mating connectors such as MC4-type): polarized, guarded, latching, and rated for interrupting current only if listed for it. | [Ch 4](#/ch/ch04) |
| 690.41 | **System grounding** configurations allowed for PV arrays (functionally grounded, solidly grounded and others), plus DC ground-fault protection for most systems. | [Ch 9](#/ch/ch09) |
| 690.43 | **Equipment grounding and bonding:** exposed metal must be grounded. Bonding hardware must be listed (racking per UL 2703). Rules for running the EGC within and outside the array. | [Ch 9](#/ch/ch09) |
| 690.45 | **EGC size** for PV circuits: generally per Table 250.122. | [Ch 9](#/ch/ch09) |
| 690.47 | **Grounding electrode system** for buildings with PV arrays. Additional electrodes at the array are permitted but not required. | [Ch 9](#/ch/ch09) |
| 690.53 | **DC PV power source label** (2017/2020: maximum voltage and related data). In 2023 the maximum DC voltage marking is in 690.7(D). Check your edition. | [Ch 16](#/ch/ch16) |
| 690.54 | **Interactive system point of interconnection label:** rated AC output current and nominal AC voltage, marked at the disconnect. (Check your edition, because labeling rules moved between 2017, 2020 and 2023.) | [Ch 16](#/ch/ch16) |
| 690.56 | **Identification of power sources:** directories and plaques. In 2023 it points to 705.10. The rapid shutdown placard was in 690.56(C) in 2017/2020 and moved to 690.12(D) in 2023. | [Ch 16](#/ch/ch16) |
| 690.71–690.72 | PV systems with **energy storage** must follow Article 706. Self-regulated PV charge control. | [Ch 15](#/ch/ch15) |

## Related articles

| Article / section | What it covers (plain language) | Chapter |
|---|---|---|
| Article 691 | **Large-scale PV electric supply stations** (utility-scale plants with engineered designs and restricted access). Rarely used for residential work. | [Ch 18](#/ch/ch18) |
| 705.10 | **Directory or plaque** at the service showing every power source on the premises and where its disconnect is. | [Ch 11](#/ch/ch11) |
| 705.11 | **Source connections to a service** (supply-side or "line-side" taps): conductor sizing, overcurrent protection, disconnect and connection-method rules. | [Ch 11](#/ch/ch11) |
| 705.12 | **Load-side source connections:** backfeeding a breaker in a panel, including the 100 % rule, the 120 % rule with the PV breaker at the opposite end of the bus, the sum-of-breakers rule, and feeder and tap rules. | [Ch 11](#/ch/ch11) |
| 705.13 | **Power control systems (PCS)** that electronically limit current so the busbar or conductors aren't overloaded. They allow larger systems than 705.12 would otherwise permit. | [Ch 11](#/ch/ch11) |
| 705.28 / 705.30 | Interconnected power source **output circuit sizing** (125 % of continuous output) and **overcurrent protection**, including breakers suitable for backfeed. | [Ch 11](#/ch/ch11) |
| Article 706 | **Energy storage systems (ESS):** listing (UL 9540), disconnects, location and spacing. Read it with the manufacturer's instructions and the fire code. | [Ch 15](#/ch/ch15) |
| Article 480 | **Storage batteries:** battery-level rules (ventilation, racks, terminals) that apply alongside Article 706 where relevant. | [Ch 15](#/ch/ch15) |
| Article 710 | **Stand-alone systems:** off-grid systems not connected to a utility, including supplying premises wiring from a stand-alone source. | [Ch 15](#/ch/ch15) |

## Edition notes: what moved, what's new

| Edition | Key PV changes to know (summary) |
|---|---|
| **2017** | Rapid shutdown expanded to "inside" and "outside" the array boundary, with the inside limits phased in for 2019. Many PV labels in 690.53–690.56. |
| **2020** | 690.12 inside-array options in force (80 V, or a listed PV hazard control system). Article 705 reorganized: supply-side connections moved into their own section, 705.11, and 705.13 was added for power control systems. Article 706 (energy storage, added in 2017) was revised and expanded. |
| **2023** | Rapid shutdown labels moved to 690.12(D). Maximum DC voltage marking added at 690.7(D). 690.56 points to 705.10 for directories. 690.31 reorganized, with rules for systems over 1,000 V DC. 690.43 requires listed bonding devices. 705.11 retitled "Source connections to a service." |
| **2026** | Reported as mostly clarifications to 690. Changes include a rounding rule for PV calculations (690.4(G)), a unified disconnecting-means section in 705.20, DC source output conductor identification moved to 705.25, and supply-side conductor-length limits returning in 705.11. Verify against the 2026 text before relying on these. A much larger reorganization of the energy articles is planned for the 2029 edition. |

:::code Using this page on the exam and in the field
NABCEP exams are written to a specific NEC edition, so check the current exam blueprint (Job Task Analysis) on nabcep.org. In the field, the inspector enforces the edition and amendments the jurisdiction adopted, plus the equipment's listing and instructions (110.3(B)). When in doubt, ask the AHJ before you build.
:::

See also: [Formula sheet](#/reference/formulas) · [Sources & further reading](#/reference/sources) · [Glossary](#/reference/glossary)
