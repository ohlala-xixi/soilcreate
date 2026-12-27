---
layout: seo-article
title: "IPI String Gauge Length & Spacing Design Guide (0.5 m / 1 m / 2 m / 3 m)"
searchTitle: "IPI String Gauge Length & Sensor Spacing Design Guide"
description: "How to choose sensor spacing, carbon-fiber rod lengths, borehole reference depth, and RS-485 Modbus bus sizing for an automated In-Place Inclinometer (IPI) system."
answerFirst: "Designing an automated In-Place Inclinometer (IPI) string starts by placing dense gauge lengths (0.5 m to 1.0 m) across the predicted shear zone or retaining-wall deflection peak, and wider spacing (2.0 m to 3.0 m) in stiffer strata above and below—always anchoring the bottom reference node 2–3 m into stable ground. With SCIS-IPI-03 (120 g/m carbon-fiber rods, IP68 5 MPa, up to 128 RS-485 Modbus RTU segments), one engineer can hand-install a 60–100 m string without hoisting gear."
category: "Product Guides"
categoryId: "product-guides"
primaryKeyword: "IPI string gauge length spacing"
readingTime: "6 min read"
published: "2026-12-19"
updated: "2026-12-19"
image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
imageAlt: "SoilCreate SCIS-IPI-03 automated in-place inclinometer sensor chain with carbon-fiber rods"
head:
  - - meta
    - name: keywords
      content: "IPI string gauge length spacing, in-place inclinometer RS485 Modbus, MEMS in-place inclinometer, automated borehole monitoring design, SCIS-IPI-03"
takeaways:
  - "Use zoned spacing (0.5–1.0 m across active shear zones; 2.0–3.0 m in competent strata) to cut sensor count by 25%–35% without losing peak-deflection accuracy."
  - "Always key the lowest IPI sensor 2–3 m into stable ground below the deepest slip surface to establish a reliable zero-movement datum."
  - "SCIS-IPI-03 full carbon-fiber rods weigh just 120 g/m (roughly 1/5 of metal rods), enabling single-person manual installation in 60–100 m boreholes."
  - "Single-cable RS-485 Modbus RTU with AutoID supports up to 128 segments per borehole at ≤0.05 W/segment, ideal for off-grid solar telemetry."
  - "IP68 / 5 MPa (500 m equivalent water head) and ≥16 GB offline logger storage protect data continuity on deep dams, slopes, and urban excavations."
relatedProducts:
  - title: "In-Place Inclinometer (SCIS-IPI-03)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "Single-bus RS-485 MEMS IPI string with 120 g/m carbon-fiber rods, AutoID, and IP68 / 5 MPa protection."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer system"
  - title: "Flexible Inclinometer (SCIS-FI-02)"
    href: "/products/deformation-monitoring/flexible-inclinometer"
    summary: "Continuous 3D flexible array for unknown slip-plane depths, large shear, horizontal settlement, and tunnel rings."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SoilCreate SCIS-FI-02 flexible inclinometer"
  - title: "Portable Sliding Inclinometer (SCIS-SI-01-A / SCIS-SI-01-B)"
    href: "/products/deformation-monitoring/sliding-inclinometer"
    summary: "Bluetooth manual borehole probe for pre-installation casing checks and independent baseline verification."
    image: "/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg"
    imageAlt: "SoilCreate SCIS-SI-01 portable sliding inclinometer"
relatedArticles:
  - title: "What Is an In-Place Inclinometer (IPI)? A Practical Guide"
    href: "/solutions/what-is-an-in-place-inclinometer-ipi-a-practical-guide-for-geotechnical-monitoring"
    category: "Product Guides"
    summary: "Understand how permanent IPI chains work inside grooved casing and key field installation controls."
  - title: "RS485 Inclinometer Integration: Decode One Response First"
    href: "/solutions/rs485-modbus-inclinometer-register-map-compatibility"
    category: "System Integration"
    summary: "Check Modbus RTU register maps, IEEE-754 decoding, and third-party logger wiring before deployment."
  - title: "IPI Factory & Site Acceptance Test (FAT/SAT) Evidence"
    href: "/solutions/ipi-factory-site-acceptance-test-evidence"
    category: "Procurement Guide"
    summary: "Define calibration records, baseline verification, and handover deliverables before shipment."
faqs:
  - question: "What is the most common sensor spacing for an In-Place Inclinometer string?"
    answer: "For deep excavations and active shear zones, 0.79 m to 1.0 m spacing is standard across the zone of expected movement. Above and below the active band, 2.0 m to 3.0 m spacing is commonly used to optimize project budget."
  - question: "How many IPI sensors can run on a single RS-485 cable?"
    answer: "SoilCreate SCIS-IPI-03 supports up to 128 addressable MEMS segments on one RS-485 bus with AutoID, eliminating bulky multi-core cable bundles inside 70 mm inclinometer casing."
  - question: "Can SCIS-IPI-03 connect to third-party dataloggers or PLCs?"
    answer: "Yes. SCIS-IPI-03 supports standard RS-485 Modbus RTU, allowing direct integration with third-party RS-485 dataloggers, industrial PLCs, or SoilCreate 4G/MQTT cloud gateways."
  - question: "Do I need a crane or tripod to install a deep IPI string?"
    answer: "With full carbon-fiber rods weighing only 120 g/m (tensile strength ≥5.5 kN), a single technician can typically assemble and hand-lower a 60–100 m SCIS-IPI-03 string without hoisting equipment."
---

Once the sensor depths are fixed, map each sensor ID to its logger channel. This [automated monitoring example](/solutions/automated-inclinometer-monitoring-system-from-sensor-data-to-cloud-alarms) follows the reading from the borehole to the dashboard.

## Core Design Rule: Use Zoned Spacing Instead of Uniform Density

Every [in-place inclinometer (IPI)](/products/deformation-monitoring/in-place-inclinometer) sensor measures the average inclination across its rigid gauge length (`L`) and converts it to incremental lateral displacement `Δd = L · sin(θ)`. Because hardware cost scales directly with MEMS node count, efficient geotechnical designs use **zoned spacing**:

| Ground / Structural Zone | Recommended Gauge Length (`L`) | Engineering Rationale |
|---|---|---|
| **Active Shear Plane / Soft Clay Seam** | **0.5 m – 1.0 m** | Narrow slip bands (200–500 mm thick) can be smoothed out or missed if a 3 m rod bridges across them. |
| **Deep Excavation Diaphragm / Secant Wall** | **1.0 m – 2.0 m** | Captures the smooth belly-shaped wall deflection profile (`δ_max`) accurately without excessive sensor count. |
| **Competent Upper Fill / Stiff Rock Socket** | **2.0 m – 3.0 m** (or extension rod) | Low curvature; fewer nodes are needed to tie the upper casing back to the collar datum. |
| **Stable Toe Reference Zone (Bottom)** | **2–3 m below lowest slip surface** | Essential zero-movement anchor; if the toe moves, the entire cumulative curve shifts unless tied to collar GNSS/total station. |

## Worked Design Examples: 30 m Excavation vs. 40 m Slope

### Case 1: 30 m Diaphragm Wall (18 m Excavation Depth)
- **Expected Peak Deflection Zone:** 8 m to 22 m depth (around strut levels and excavation toe).
- **Recommended `SCIS-IPI-03` Layout:**
  - `2 m – 8 m`: 3 nodes × 2 m spacing (6 m)
  - `8 m – 22 m`: 14 nodes × 1 m spacing (14 m high-resolution zone)
  - `22 m – 28 m`: 3 nodes × 2 m spacing (6 m into stable toe)
  - **Total:** **20 MEMS nodes** instead of 30 uniform nodes (**33% hardware savings** while keeping 1 m resolution where bending peaks).

### Case 2: 40 m Highway Cut-Slope with Known Weak Layer at 16–22 m
- **Recommended `SCIS-IPI-03` Layout:**
  - `14 m – 24 m` (bracketed shear zone): 10–12 nodes × 0.79 m / 1.0 m rods
  - `4 m – 14 m` & `24 m – 32 m`: wider spacing or extension rods anchored into bedrock below 28 m
  - **Total:** **15–18 nodes** delivering continuous 24/7 early-warning alarms at 1-minute to 24-hour configurable intervals.

## Mechanical & Bus Limits to Check Before Finalizing the String

Check these verified parameters of the [SoilCreate SCIS-IPI-03 in-place inclinometer](/products/deformation-monitoring/in-place-inclinometer) when sizing deep boreholes:

| Design Constraint | SoilCreate SCIS-IPI-03 Verified Spec | Field Advantage |
|---|---|---|
| **Rod Material & Weight** | **Full carbon fiber, 120 g/m** (~1 kg per segment) | Roughly 1/5 the weight of metal rods; **60–100 m strings can be hand-lowered by one technician**. |
| **Tensile Strength** | **≥ 5.5 kN** | Safe retrieval margin in deep, water-filled boreholes. |
| **Ingress & Water Pressure** | **IP68 / 5 MPa** (500 m equivalent water head) | Suitable for deep dams, reservoirs, and high artesian groundwater head. |
| **Single-Cable Bus Capacity** | **RS-485, up to 128 segments per cable with AutoID** | Eliminates bulky multi-core cables; supports **Modbus RTU** for third-party RS-485 dataloggers, industrial PLCs, or 4G/MQTT cloud gateways. |
| **Power Consumption** | **12 V DC, ≤ 0.05 W per segment** | A 25-node string draws `≤ 1.25 W`, making remote solar-battery stations straightforward. |
| **Offline Data Resilience** | **≥ 16 GB logger storage + breakpoint resume** | Over 1 year of local retention with automatic upload recovery after cellular outages. |

## Third-Party RS-485 / Modbus RTU Integration Checklist

When connecting an RS-485 digital IPI string to a third-party RS-485 datalogger, industrial PLC, or IoT gateway:

1. **Log the Depth-to-Address Map During Lowering:** Even with **AutoID**, record each sensor's serial number, Modbus address, fixed-wheel orientation (A0 groove), and exact depth before tensioning the suspension cable.
2. **Verify Power Warm-Up Before Polling:** Add a brief stabilization delay before Modbus reads if you duty-cycle 12 V power for solar conservation.
3. **Apply Termination & Single-Point Grounding:** Use a 120 Ω RS-485 termination resistor on long runs and bond cable shields at the logger ground bus only.

For register maps and handover checklists, review our [RS-485 / Modbus Inclinometer Register Map Guide](/solutions/rs485-modbus-inclinometer-register-map-compatibility) and [IPI FAT/SAT Acceptance Evidence Guide](/solutions/ipi-factory-site-acceptance-test-evidence), or [request a free SCIS-IPI-03 borehole layout & quotation](/quote).
