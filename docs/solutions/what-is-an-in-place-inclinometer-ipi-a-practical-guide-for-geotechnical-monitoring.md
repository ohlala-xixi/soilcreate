---
layout: seo-article
title: "What Is an In-Place Inclinometer (IPI)? Working Principle, Spacing & Field Guide"
searchTitle: "What Is an In-Place Inclinometer? IPI Spacing & Setup"
description: "See how an IPI string records lateral movement at selected depths. Compare sensor spacing, casing orientation and logger requirements before installation."
answerFirst: "An in-place inclinometer (IPI) is a permanently installed chain of biaxial tilt sensors suspended inside a grooved borehole casing to measure lateral ground or structural displacement automatically. Unlike manual probes, an IPI captures continuous trends between site visits for excavations, slopes, retaining walls, tunnels, and dams."
category: "Product Guides"
categoryId: "product-guides"
primaryKeyword: "what is an in-place inclinometer"
readingTime: "8 min read"
updated: "2026-11-28"
image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer sensor chain with lightweight rods and RS485 cabling"
head:
  - - meta
    - name: keywords
      content: "what is an in-place inclinometer, how does an in-place inclinometer work, IPI sensor chain, automated borehole inclinometer, inclinometer sensor spacing, grooved inclinometer casing"
takeaways:
  - "An in-place inclinometer (IPI) converts tilt changes across fixed gauge lengths into a continuous depth-versus-displacement profile."
  - "Fixed guide-wheel orientation, rigid rod mating, wire-rope tensioning, and a bottom-up segment-to-depth map govern data accuracy."
  - "Sensor spacing should match the suspected shear zone—dense spacing across active slip layers and wider spacing in stable strata."
  - "Complete IPI system reliability depends on power budgeting, RS-485 bus wiring, logger buffering, and a verified baseline."
  - "Ready for technical specifications and procurement inputs? Review the SoilCreate SCIS-IPI-03 product page."
relatedProducts:
  - title: "In-Place Inclinometer System (SCIS-IPI-03)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "128-node RS-485 bus, 120 g/m carbon-fiber rods, 0.01 mm/m standard resolution, and IP68 / 5 MPa protection."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-sensor-chain.jpg"
    imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer sensor chain"
  - title: "Flexible Inclinometer (SCIS-FI-02)"
    href: "/products/deformation-monitoring/flexible-inclinometer"
    summary: "3D flexible array for large deformations, horizontal settlement trenches, and curved tunnel convergence."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SoilCreate SCIS-FI-02 flexible inclinometer flexible array"
  - title: "Portable Sliding Inclinometer (SCIS-SI-01-A / SCIS-SI-01-B)"
    href: "/products/deformation-monitoring/sliding-inclinometer"
    summary: "Manual Bluetooth borehole inclinometer for baseline verification and multi-borehole periodic surveys."
    image: "/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg"
    imageAlt: "SoilCreate portable Bluetooth sliding inclinometer system"
relatedArticles:
  - title: "IPI Acceptance Testing: What to Agree Before Shipment"
    href: "/solutions/ipi-factory-site-acceptance-test-evidence"
    category: "Procurement & Handover"
    summary: "Agree calibration records, factory decoding checks, and site handover evidence before delivery."
  - title: "RS485 Inclinometer Integration: Decode One Response First"
    href: "/solutions/rs485-modbus-inclinometer-register-map-compatibility"
    category: "System Integration"
    summary: "Verify register maps, byte order, and logger exports before connecting an IPI chain."
  - title: "Inclinometer Selection Guide: Excavation, Slope, Dam & Tunnel"
    href: "/solutions/inclinometer-selection-guide-deep-excavation-slope-dam-tunnel"
    category: "Product Guides"
    summary: "Compare manual sliding probes, IPI chains, and flexible inclinometer arrays by project risk."
  - title: "Huajiachi Station Deep Excavation Monitoring with IPI"
    href: "/solutions/deep-excavation-monitoring-huajiachi-station"
    category: "Field Notes"
    summary: "First-hand IPI deformation data from a deep metro station excavation."
faqs:
  - question: "What is an in-place inclinometer (IPI) used for?"
    answer: "An in-place inclinometer is used for continuous, automated monitoring of subsurface lateral displacement in deep excavations, landslides, retaining walls, embankment dams, and tunnel-adjacent ground—especially where rapid changes or site access restrictions make manual surveys impractical."
  - question: "How does an IPI calculate lateral displacement from tilt readings?"
    answer: "Each sensor segment spans a known gauge length L between wheel sets or articulated joints and measures inclination angle theta. Multiplying L by sin(theta) yields each segment's lateral offset; summing offsets from a stable bottom reference upward and subtracting the initial baseline yields cumulative displacement versus depth."
  - question: "How should I choose sensor spacing along an IPI borehole?"
    answer: "Place sensors end-to-end at tighter spacing (typically 0.79 m to 1 m gauge lengths) across expected shear zones, retaining wall maximum-deflection zones, or weak clay layers. In deeper stable strata below the movement zone, spacing can be wider—provided the string still anchors into a stable reference datum."
  - question: "Does an IPI string need a manual baseline survey first?"
    answer: "Running a manual sliding inclinometer survey before installing the IPI string is good practice on critical boreholes. It verifies casing verticality, groove alignment, and obstruction-free depth, and provides an independent reference profile."
  - question: "Where can I review technical specifications and quotation inputs for SoilCreate IPI?"
    answer: "Visit the SoilCreate SCIS-IPI-03 In-Place Inclinometer product page for full technical specifications, RS-485/Modbus protocol manuals, procurement checklists, and project quotation inquiries."
---

If you are deciding between periodic surveys and automated readings, use the [inclinometer selector](/products/inclinometer-selector) to compare the same borehole layout with both options. For an installed string, review [logger communication and missing readings](/solutions/automated-inclinometer-installation-troubleshooting-common-field-errors-and-fixes) before the first scheduled survey.

## What Is an In-Place Inclinometer (IPI)?

An **in-place inclinometer (IPI)** is a fixed string of linked tilt-sensing segments installed permanently or semi-permanently inside a vertical grooved inclinometer casing. Instead of sending a technician to lower a manual probe every few days, the IPI string remains at known depths in the borehole and streams inclination readings to a data logger or cloud platform around the clock.

> **Looking for specifications or a quotation?** This guide explains how IPI systems work and how to design a borehole string. For model parameters, RS-485/Modbus downloads, and procurement configuration inputs, go directly to the [SoilCreate SCIS-IPI-03 In-Place Inclinometer product page](/products/deformation-monitoring/in-place-inclinometer).

## How an In-Place Inclinometer Works Inside the Borehole

Every IPI installation rests on four mechanical and geometric elements working together:

1. **Four-groove inclinometer casing**: Grouted into the borehole and keyed into stable ground beneath the expected slip or wall-toe zone to serve as the reference datum.
2. **Articulated sensor segments & rods**: Each segment houses a biaxial MEMS (or optional electrolytic-solution) tilt sensor connected via rigid rods and universal joints, riding inside the casing grooves on fixed and spring-loaded guide wheels.
3. **Bottom-up displacement summation**: For each segment of gauge length *L*, lateral offset equals *L* · sin(θ). Summing each segment's offset change relative to the initial baseline—starting from the stable bottom datum upward—rebuilds the cumulative displacement profile at every reading interval.
4. **Single-bus digital acquisition**: Modern digital strings such as [SCIS-IPI-03](/products/deformation-monitoring/in-place-inclinometer) chain up to 128 nodes on one RS-485 bus with AutoID addressing, replacing bulky multi-core analog cable bundles.

## Designing Sensor Spacing and Borehole Coverage

One of the most common engineering questions when planning an IPI borehole is **how many sensors are needed and where they should sit**:

| Borehole Zone | Recommended Coverage Strategy | Why It Matters |
| --- | --- | --- |
| **Suspected shear plane / max wall bend** | Contiguous segments (e.g., 0.79 m or 1 m gauge length) | Prevents a narrow slip band from passing unmeasured between two widely spaced sensors |
| **Transition strata above/below movement** | Moderate spacing matching expected curvature | Captures the upper and lower limbs of the displacement curve smoothly |
| **Stable toe / bedrock socket** | Extend lowest segment into stable stratum | Establishes a defensible zero-displacement reference; if the bottom moves, the entire profile shifts |
| **Casing collar** | Survey collar top periodically (optical/GNSS) | Provides an independent check when deep ground movement may affect the bottom datum |

If the shear depth is completely unknown across a long curved alignment, or if you need horizontal settlement or tunnel ring convergence rather than vertical borehole monitoring, compare IPI against a [flexible inclinometer (SCIS-FI-02)](/products/deformation-monitoring/flexible-inclinometer) in our [inclinometer selection guide](/solutions/inclinometer-selection-guide-deep-excavation-slope-dam-tunnel).

## Four Installation Checkpoints That Protect Data Quality

Even a high-resolution tilt sensor produces misleading curves if field assembly shortcuts are taken:

1. **Pre-install casing check**: Flush debris and verify casing continuity (ideally with a manual probe pass) before lowering the string so bent joints or grout obstructions are discovered early.
2. **Fixed-wheel orientation**: Keep the A+ fixed wheel consistently aligned with the expected primary direction of movement (for example, perpendicular to a retaining wall toward the excavation). Reversed orientation flips the sign of movement and invalidates directional alarm rules.
3. **Zero-gap rod mating & wire-rope tensioning**: Seat every connecting rod cleanly in its joint and tension/lock the suspension steel wire rope so the string carries its own weight without sagging or slipping down-hole.
4. **As-installed segment-to-depth archive**: Log every segment's serial number, RS-485 address, installed depth, and fixed-wheel azimuth as it enters the hole. Without this map, a remote drift or communication fault cannot be traced to the exact node.

## Reading IPI Data: Turning Raw Curves Into Engineering Decisions

When reviewing automated IPI profiles—such as the 31 m deformation zone captured in our [Huajiachi Station deep excavation field note](/solutions/deep-excavation-monitoring-huajiachi-station)—separate **instrument diagnostics** from **ground behavior**:

- **Check cumulative vs rate of change together**: A steady 1 mm/day acceleration during a new excavation lift or heavy rainstorm requires a different response than a static 15 mm offset that stabilized two weeks ago.
- **Correlate with site events**: Overlay IPI curves with excavation stages, strut installation, groundwater drawdown, rainfall, or tidal loading before escalating an alert.
- **Verify communications before pulling hardware**: If readings freeze or drop out, inspect power supply, cellular link, logger local buffer, and RS-485 bus termination before scheduling borehole extraction.

## Moving From Concept to Procurement & Integration

When your team is ready to turn an IPI layout into a project specification, three companion resources help eliminate commercial and technical surprises:

- **Product specs & configuration checklist**: [SoilCreate SCIS-IPI-03 In-Place Inclinometer](/products/deformation-monitoring/in-place-inclinometer)
- **Logger & Modbus compatibility**: [RS485 Inclinometer Integration: Decode One Response First](/solutions/rs485-modbus-inclinometer-register-map-compatibility)
- **Pre-shipment handover evidence**: [IPI Acceptance Testing: What to Agree Before Shipment](/solutions/ipi-factory-site-acceptance-test-evidence)
- **Budget & RFQ scope comparison**: [Inclinometer Monitoring Costs: Compare Quotations on the Same Scope](/solutions/inclinometer-monitoring-total-cost-ownership-worksheet)

<h2 class="sc-article-orange-heading">FAQ</h2>

### 1. What is an in-place inclinometer (IPI) used for?

An in-place inclinometer is used for continuous, automated monitoring of subsurface lateral displacement in deep excavations, landslides, retaining walls, embankment dams, and tunnel-adjacent ground—especially where rapid changes or site access restrictions make manual surveys impractical.

### 2. How does an IPI calculate lateral displacement from tilt readings?

Each sensor segment spans a known gauge length L between wheel sets or articulated joints and measures inclination angle theta. Multiplying L by sin(theta) yields each segment's lateral offset; summing offsets from a stable bottom reference upward and subtracting the initial baseline yields cumulative displacement versus depth.

### 3. How should I choose sensor spacing along an IPI borehole?

Place sensors end-to-end at tighter spacing (typically 0.79 m to 1 m gauge lengths) across expected shear zones, retaining wall maximum-deflection zones, or weak clay layers. In deeper stable strata below the movement zone, spacing can be wider—provided the string still anchors into a stable reference datum.

### 4. Does an IPI string need a manual baseline survey first?

Running a manual sliding inclinometer survey before installing the IPI string is good practice on critical boreholes. It verifies casing verticality, groove alignment, and obstruction-free depth, and provides an independent reference profile.

### 5. Where can I review technical specifications and quotation inputs for SoilCreate IPI?

Visit the [SoilCreate SCIS-IPI-03 In-Place Inclinometer product page](/products/deformation-monitoring/in-place-inclinometer) for full technical specifications, RS-485/Modbus protocol manuals, procurement checklists, and project quotation inquiries.
