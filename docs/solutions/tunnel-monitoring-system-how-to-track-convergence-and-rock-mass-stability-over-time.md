---
layout: seo-article
title: "Tunnel Monitoring System Design for Convergence and Settlement"
searchTitle: "Tunnel Monitoring System | Convergence vs Settlement"
description: "Compare changes in tunnel width, lining profile and crown elevation. Use a worked example to define instrument locations, baselines and logger records."
answerFirst: "A shorter laser chord describes a change in distance between two points. It cannot show which side moved or how far the crown settled. A tunnel monitoring plan pairs each question with a defined reference, a section drawing and a baseline reading."
category: "Monitoring Applications"
categoryId: "monitoring-applications"
primaryKeyword: "tunnel monitoring system"
readingTime: "8 min read"
updated: "2026-12-28"
image: "/images/case/rail-transit/rail-transit-hero.jpg"
imageAlt: "Underground rail transit tunnel monitored for lining convergence, settlement, and surrounding rock stability"
head:
  - - meta
    - name: keywords
      content: "tunnel monitoring system, tunnel excavation monitoring system, monitoring instruments for tunnels, tunnel convergence monitoring, crown settlement, flexible array tunnel monitoring, in-place inclinometer tunnel"
takeaways:
  - "Tunnel deformation changes rapidly within 1–3 tunnel diameters of the advancing face and requires tighter reading intervals during excavation than during operation."
  - "Lining convergence and crown settlement measure inner-ring movement, while borehole inclinometers or flexible arrays reveal surrounding rock and ground displacement."
  - "Ring-laid flexible inclinometer arrays (SCIS-FI-02) track continuous tunnel cross-section convergence even where optical prism line-of-sight is blocked by traffic or equipment."
  - "Pair displacement trends with face distance, shotcrete/lining installation dates, groundwater pressure, and vibration records before triggering action levels."
  - "Confirm data-logger storage, RS-485 bus routing, and third-party SCADA compatibility early when instrumenting operating rail or highway tunnels."
relatedProducts:
  - title: "Flexible Inclinometer (SCIS-FI-02)"
    href: "/products/deformation-monitoring/flexible-inclinometer"
    summary: "Ring-laid tunnel convergence monitoring and vertical/horizontal borehole 3D deformation arrays."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SoilCreate SCIS-FI-02 flexible inclinometer array for tunnel convergence"
  - title: "In-Place Inclinometer (SCIS-IPI-03)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "Automated borehole inclinometer chains for tunnel portals, shafts, and overlying ground movement."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer sensor chain"
  - title: "Hydrostatic Level Gauge (SCST Series)"
    href: "/products/settlement-tilt-monitoring/hydrostatic-level-gauge"
    summary: "High-resolution connected liquid-level settlement monitoring along operating rail tracks and tunnel linings."
    image: "/images/products/hydrostatic-level-gauge/hydrostatic-level-gauge-product.jpg"
    imageAlt: "SoilCreate hydrostatic level gauge for tunnel settlement"
relatedArticles:
  - title: "Inclinometer Selection Guide: Deep Excavation, Slope, Dam & Tunnel"
    href: "/solutions/inclinometer-selection-guide-deep-excavation-slope-dam-tunnel"
    category: "Product Guides"
    summary: "Choose between flexible arrays, IPI strings, and manual probes for tunnel portals, shafts, and surrounding ground."
  - title: "Flexible Inclinometer vs Traditional Inclinometer"
    href: "/solutions/flexible-inclinometer-vs-traditional-inclinometer"
    category: "Product Guides"
    summary: "Why ring-laid flexible arrays complement or outperform rigid probes in curved tunnel environments."
  - title: "RS485 Inclinometer Integration: Decode One Response First"
    href: "/solutions/rs485-modbus-inclinometer-register-map-compatibility"
    category: "System Integration"
    summary: "Confirm Modbus RTU decoding and logger exports for tunnel SCADA and automated monitoring systems."
  - title: "Huajiachi Station Deep Excavation Monitoring with IPI"
    href: "/solutions/deep-excavation-monitoring-huajiachi-station"
    category: "Field Notes"
    summary: "Automated IPI monitoring data from an urban metro station excavation."
faqs:
  - question: "What are the most important parameters to monitor during tunnel excavation?"
    answer: "Core tunnel excavation parameters include tunnel wall convergence, crown settlement, surrounding ground or rock-mass displacement (via boreholes from the surface or portal), primary support stress/strain, groundwater pore pressure, and surface settlement above shallow urban tunnels."
  - question: "How can tunnel convergence be monitored when optical total stations lose line of sight?"
    answer: "When TBM backup gantries, ventilation ducts, haulage traffic, or tight clearances block optical prism lines of sight, a ring-laid flexible inclinometer (such as SoilCreate SCIS-FI-02) mounted circumferentially along the tunnel lining or segments provides continuous automated convergence profiles."
  - question: "When should borehole inclinometers be installed from the ground surface above a tunnel?"
    answer: "Surface boreholes with in-place inclinometers (IPI) or flexible arrays are typically placed near shallow urban tunnels, portals, cross-passages, adjacent building foundations, and soft-ground TBM zones to measure lateral ground relaxation before surface cracking appears."
  - question: "How often should tunnel monitoring instruments record data?"
    answer: "Reading frequency should follow excavation proximity: high-frequency automated logging (every few minutes to hourly) while the tunnel face advances within 1–3 diameters of the monitored section, stepping down once lining installation completes and deformation rates stabilize."
  - question: "Can tunnel deformation sensors integrate into an existing SCADA or monitoring platform?"
    answer: "Yes. Sensors with documented RS-485 / Modbus RTU interfaces can feed third-party data loggers or tunnel SCADA systems once register maps, word/byte order, channel mapping, and fault-status codes are verified during bench testing."
---

## Did the tunnel narrow, settle or change shape?

Consider an illustrative section at chainage 120 m. A survey team records a springline chord and the elevation of the crown at two visits. The two records answer different questions.

| Record at the same section | Baseline | Return visit | What changed |
| --- | ---: | ---: | --- |
| Distance between two wall targets | 8,000 mm | 7,997 mm | The chord shortened by 3 mm. |
| Crown elevation relative to the survey datum | 102.450 m | 102.448 m | The crown was 2 mm lower relative to that datum. |

Adding these values would combine two different measurements. The chord alone cannot distinguish one wall moving 3 mm from two walls each moving 1.5 mm. To investigate that question, keep the target coordinates or a profile tied to an independent reference. Record the timestamp, target IDs, excavation stage and any changes to the mounts alongside each visit.

See the [tunnel convergence monitoring cases](/cases/tunnel-convergence) for ring layouts and independent laser checks. For a curved installation, review the [flexible inclinometer segment options](/products/deformation-monitoring/flexible-inclinometer) against the length of the monitored arc.

## What a Tunnel Monitoring System Actually Measures

Excavating a tunnel redistributes in-situ ground stress immediately around the opening. A single measurement type—such as optical convergence alone—shows that the tunnel wall moved inward, but does not explain whether the movement stems from shallow loosening, deep ground relaxation behind the lining, rising groundwater pressure, or delayed support closure.

An effective **tunnel monitoring system** ties four measurement layers to the **excavation face position** and **support installation log**:

<h2 class="sc-article-orange-heading">Core Tunnel Monitoring Layers &amp; Instruments</h2>

| Tunnel Zone / Risk | Physical Quantity | Typical Instrument Choice | Engineering Question Answered |
| --- | --- | --- | --- |
| **Inner tunnel profile** | Cross-section convergence &amp; ovalization | Ring-laid [Flexible Inclinometer Array (SCIS-FI-02)](/products/deformation-monitoring/flexible-inclinometer), robotic total station + prisms | Is the lining converging symmetrically, and is the rate slowing after ring closure? |
| **Tunnel crown &amp; track bed** | Longitudinal &amp; differential settlement | [Hydrostatic level gauge](/products/settlement-tilt-monitoring/hydrostatic-level-gauge), optical leveling, [tiltmeter](/products/settlement-tilt-monitoring/tiltmeter-series) | Is differential settlement exceeding track-geometry or lining-joint limits? |
| **Surrounding ground, portals &amp; shafts** | Subsurface lateral displacement | [In-Place Inclinometer (SCIS-IPI-03)](/products/deformation-monitoring/in-place-inclinometer) or vertical [SCIS-FI-02](/products/deformation-monitoring/flexible-inclinometer) | How deep does ground relaxation extend toward adjacent structures or portal slopes? |
| **Lining &amp; rock support** | Shotcrete/segment strain, bolt load, pore pressure | [Vibrating-wire strain gauges, load cells &amp; piezometers](/products/stress-environment-monitoring/vibrating-wire-sensors) | Are primary supports carrying load within design capacity, or is water pressure building behind the lining? |
| **Dynamic construction impact** | Blast / TBM vibration &amp; structural tilt | [Wireless tilt &amp; vibration sensor](/products/settlement-tilt-monitoring/wireless-tilt-vibration) | Are blasting or TBM excavation vibrations staying within nearby structural safety limits? |

![Ring-laid flexible inclinometer array installed around a tunnel section for convergence monitoring](/images/products/flexible-inclinometer/flexible-inclinometer-convergence-monitoring.svg)

*Ring installation of a flexible inclinometer array around a tunnel cross-section tracks continuous lining convergence without requiring unobstructed optical sightlines.*

## Excavation Stage vs Operation Stage: Two Different Monitoring Regimes

### Construction & Excavation Phase (NATM, Drill-and-Blast, or TBM)
- **Within 1–3 tunnel diameters of the face**: Ground relaxation accelerates fastest as the face passes. Automated logging (e.g., 5–30 minute intervals via [IPI chains](/products/deformation-monitoring/in-place-inclinometer) or [flexible inclinometer arrays](/products/deformation-monitoring/flexible-inclinometer)) captures short-term spikes caused by face advance, bench excavation, or delayed strut/lining closure.
- **Line-of-sight constraints**: Inside active headings, jumbos, mucking trucks, and ventilation ducts routinely block total-station prisms. Mounting a ring-laid [SCIS-FI-02 flexible array](/products/deformation-monitoring/flexible-inclinometer) directly along the lining perimeter preserves uninterrupted convergence curves.
- **Portal slopes and access shafts**: Portals combine slope stability with excavation unloading. Pairing vertical borehole inclinometers with rainfall and piezometer data detects deep slip surfaces early.

### Long-Term Operation Phase (Operating Rail & Highway Tunnels)
- **Zero-disruption clearance**: Once trains or vehicles run, manual surveying is restricted to brief overnight maintenance windows. Connected [hydrostatic level gauges](/products/settlement-tilt-monitoring/hydrostatic-level-gauge), [tiltmeters](/products/settlement-tilt-monitoring/tiltmeter-series), and automated borehole strings run continuously inside tight clearance envelopes.
- **Adjacent construction protection**: When a new deep excavation or adjacent bore crosses near an operating metro tunnel, high-resolution automated monitoring verifies track settlement and ring distortion against strict owner tolerances.

## Selecting the Right Deformation Instrument for Tunnel Projects

Different parts of the same tunnel contract often call for different displacement instruments:

1. **Tunnel cross-section convergence (curved geometry)**: Choose a [flexible inclinometer array (SCIS-FI-02)](/products/deformation-monitoring/flexible-inclinometer), whose flexible joints follow curved tunnel rings and reconstruct the full 3D section without guide grooves.
2. **Vertical boreholes next to shafts, portals, or nearby buildings**: Choose an [in-place inclinometer (SCIS-IPI-03)](/products/deformation-monitoring/in-place-inclinometer) inside four-groove casing for lateral displacement monitoring (0.01 mm/m standard resolution, 0.005 mm/m custom), or [SCIS-FI-02](/products/deformation-monitoring/flexible-inclinometer) where large shear deformation could pinch a rigid probe.
3. **Background perimeter boreholes**: Use a [portable sliding inclinometer](/products/deformation-monitoring/sliding-inclinometer) for periodic A0/A180 verification profiles.

Need a structured decision matrix across excavation, slope, dam, and tunnel applications? Read our [inclinometer selection guide](/solutions/inclinometer-selection-guide-deep-excavation-slope-dam-tunnel) and [flexible vs traditional inclinometer comparison](/solutions/flexible-inclinometer-vs-traditional-inclinometer).

## Tunnel Data Integration, Communications & Reliability Checklist

Underground environments punish poorly planned cabling and telemetry:

- **Cable protection & bus topology**: A single RS-485 bus chaining multiple nodes minimizes conduit bulk along tunnel walls, but still requires armored protection away from scaling, shotcrete rebound, and haulage clearance.
- **Local buffering during network drops**: Tunnel portals and underground headings frequently experience cellular dropouts. Verify that the [data acquisition gateway](/products/data-acquisition/data-acquisition-monitoring-cloud) buffers readings locally with timestamps and backfills automatically on reconnect.
- **Third-party SCADA / logger decoding**: Before ordering sensors for an owner's existing tunnel SCADA, confirm the exact Modbus RTU register map and decode one sample response using our [RS-485 inclinometer integration guide](/solutions/rs485-modbus-inclinometer-register-map-compatibility).
- **Traceable baselines & face-position logs**: Always plot deformation against **chainage and distance to the tunnel face**—not just calendar date—so engineers can separate expected excavation response from abnormal squeezing or support distress.

Planning a tunnel convergence, portal, or adjacent-ground monitoring package? [Share your tunnel diameter, overburden, and integration requirements](/quote) to receive a tailored SCIS-FI-02 / SCIS-IPI-03 configuration proposal.

<h2 class="sc-article-orange-heading">FAQ</h2>

### 1. What are the most important parameters to monitor during tunnel excavation?

Core tunnel excavation parameters include tunnel wall convergence, crown settlement, surrounding ground or rock-mass displacement (via boreholes from the surface or portal), primary support stress/strain, groundwater pore pressure, and surface settlement above shallow urban tunnels.

### 2. How can tunnel convergence be monitored when optical total stations lose line of sight?

When TBM backup gantries, ventilation ducts, haulage traffic, or tight clearances block optical prism lines of sight, a ring-laid flexible inclinometer (such as SoilCreate SCIS-FI-02) mounted circumferentially along the tunnel lining or segments provides continuous automated convergence profiles.

### 3. When should borehole inclinometers be installed from the ground surface above a tunnel?

Surface boreholes with in-place inclinometers (IPI) or flexible arrays are typically placed near shallow urban tunnels, portals, cross-passages, adjacent building foundations, and soft-ground TBM zones to measure lateral ground relaxation before surface cracking appears.

### 4. How often should tunnel monitoring instruments record data?

Reading frequency should follow excavation proximity: high-frequency automated logging (every few minutes to hourly) while the tunnel face advances within 1–3 diameters of the monitored section, stepping down once lining installation completes and deformation rates stabilize.

### 5. Can tunnel deformation sensors integrate into an existing SCADA or monitoring platform?

Yes. Sensors with documented RS-485 / Modbus RTU interfaces can feed third-party data loggers or tunnel SCADA systems once register maps, word/byte order, channel mapping, and fault-status codes are verified during bench testing.
