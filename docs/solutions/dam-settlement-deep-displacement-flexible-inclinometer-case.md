---
layout: seo-article
title: "Automated Dam Settlement & Deep Horizontal Displacement Monitoring: Phase II Hydropower Hub Case Study"
searchTitle: "Dam Settlement & Deep Displacement Monitoring (Flexible Inclinometer)"
description: "Field case study of automated dam settlement and deep horizontal displacement monitoring at a Phase II water conservancy hub using SoilCreate SCIS-FI-02-H flexible inclinometers and 4G RS-485 telemetry."
answerFirst: "At a Phase II water conservancy and dam hub in Northern Xinjiang, SoilCreate deployed modular 3D flexible inclinometers (SCIS-FI-02 / SCIS-FI-02-H Hydro Enhanced) across both horizontal settlement conduits along the dam crest and vertical deep-displacement boreholes, paired with automated 4G/RS-485 Modbus RTU data acquisition—delivering continuous, cold-climate (−40 °C to +60 °C) deformation tracking from construction through reservoir operation."
category: "Solutions & Field Notes"
categoryId: "solutions-field-notes"
primaryKeyword: "dam settlement flexible inclinometer monitoring"
readingTime: "6 min read"
published: "2026-12-29"
updated: "2026-12-29"
image: "/images/solutions/dam-flexible-inclinometer-case/dam-project-valley-overview.jpg"
imageAlt: "Phase II water conservancy dam valley and automated monitoring site overview"
head:
  - - meta
    - name: keywords
      content: "dam settlement flexible inclinometer monitoring, dam deep horizontal displacement monitoring, shape array inclinometer dam safety, SCIS-FI-02-H hydro enhanced, automated dam monitoring system"
takeaways:
  - "One modular flexible inclinometer platform (SCIS-FI-02 / SCIS-FI-02-H) handles both horizontal dam-crest settlement profiles and vertical deep lateral displacement boreholes."
  - "Hydro-enhanced IP68 / 5 MPa sealing (8 MPa project option) and −40 °C to +60 °C operating range withstand severe cold-region winters, arid temperature swings, and high reservoir water pressure."
  - "Automated 4G wireless gateways polling open RS-485 / Modbus RTU strings eliminate hazardous manual dam-crest visits during extreme weather and impoundment."
  - "Continuous ±0.002° repeatability and ±0.3 mm / 30 m stability provide verifiable deformation baselines across construction loading and long-term safe operation."
relatedProducts:
  - title: "Flexible Inclinometer (SCIS-FI-02 / SCIS-FI-02-H)"
    href: "/products/deformation-monitoring/flexible-inclinometer"
    summary: "Hydro-enhanced 3D shape array inclinometer with IP68 / 5–8 MPa sealing, open RS-485 Modbus RTU, and −40 °C to +60 °C operation."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SoilCreate SCIS-FI-02 flexible inclinometer"
  - title: "In-Place Inclinometer (SCIS-IPI-03)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "Automated RS-485 borehole sensor chain with 120 g/m carbon-fiber rods and IP68 / 5 MPa rating."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer"
  - title: "Data Acquisition & Monitoring Cloud"
    href: "/products/data-acquisition/data-acquisition-monitoring-cloud"
    summary: "4G / WiFi / Ethernet open-protocol gateways for continuous dam and reservoir safety telemetry."
    image: "/images/products/data-acquisition-monitoring-cloud/data-acquisition-gateway.jpg"
    imageAlt: "SoilCreate automated monitoring gateway"
relatedArticles:
  - title: "Dam Safety Monitoring System: Seepage, Deformation, Rainfall & Water Level"
    href: "/solutions/dam-safety-monitoring-system"
    category: "Monitoring Applications"
    summary: "Link internal dam deformation with seepage pressure and reservoir level into a defensible safety review workflow."
  - title: "Open-Sourcing Our Flexible Inclinometer Controller Stack (ESP32-S3 & Modbus)"
    href: "/solutions/open-source-flexible-inclinometer-controller-esp32-modbus"
    category: "System Integration"
    summary: "Inspect the open-protocol RS-485 / Modbus RTU and ~10 μA solar-ready acquisition architecture."
  - title: "Modular Shape Array Inclinometer & Compatibility Guide"
    href: "/solutions/shapearray-alternative-compatibility-guide"
    category: "Product Guides"
    summary: "Review vertical borehole, horizontal settlement, and tunnel convergence deployment specs."
faqs:
  - question: "Can the same flexible inclinometer monitor both dam settlement and deep horizontal displacement?"
    answer: "Yes. Because SoilCreate SCIS-FI-02 measures full 3D orientation (0–360°) across modular 0.3 / 0.5 / 1 m segments, it installs horizontally inside protected conduits to capture continuous dam settlement profiles and vertically inside deep boreholes to measure lateral dam-body displacement."
  - question: "How does SCIS-FI-02-H handle high reservoir water head and cold winters?"
    answer: "SCIS-FI-02-H (Hydro Enhanced) combines corrosion-resistant stainless-steel segments, IP68 / 5 MPa standard pressure protection (8 MPa project option for deep reservoirs), EMC protection, and −40 °C to +60 °C tested operation."
  - question: "How is data transmitted from remote dam crests without manual site visits?"
    answer: "Up to 128 flexible inclinometer segments run on a single RS-485 Modbus RTU bus with AutoID, connected to a compact 4G wireless data acquisition gateway for automated cloud uploads and local CSV backup."
---

## Project Background: Monitoring a Large Dam Through Construction & Impoundment

Embankment and concrete-faced dams in alpine and cold-arid valleys undergo continuous structural adjustment during Phase II construction, reservoir filling, and seasonal thermal cycles. Relying on periodic manual surveys leaves dangerous blind spots—especially during rapid water-level changes or harsh winter months when field access to the dam crest is restricted.

At this **Phase II Water Conservancy Hub in Northern Xinjiang**, the engineering team required an automated, dual-mode deformation monitoring network capable of continuously tracking both **dam-crest settlement** and **deep internal horizontal displacement** inside the dam body.

![Phase II water conservancy dam valley and automated monitoring site overview](/images/solutions/dam-flexible-inclinometer-case/dam-project-valley-overview.jpg)

## Instrumentation Architecture: One Modular Platform for Horizontal & Vertical Profiles

SoilCreate supplied its modular 3D [flexible inclinometer (shape array, SCIS-FI-02 / SCIS-FI-02-H Hydro Enhanced)](/products/deformation-monitoring/flexible-inclinometer) paired with automated **4G / RS-485 Modbus RTU** data acquisition gateways:

| Monitoring Scope | Installation Geometry | Key SCIS-FI-02 / SCIS-FI-02-H Capability |
|---|---|---|
| **Dam-Crest Settlement** | Horizontal protective PVC/ABS conduit anchored inside concrete dam-crest trench | Continuous 3D elevation profile (`±0.002°` repeatability, `±0.3 mm / 30 m` stability) without manual optical leveling |
| **Deep Horizontal Displacement** | Vertical deep boreholes through the dam embankment & foundation | Multi-segment 3D shear tracking with `<0.5°` torsion correction and **IP68 / 5 MPa** (`8 MPa` option) water-pressure sealing |
| **Cold-Region & Dam Durability** | Exposed mountain valley (`−40 °C to +60 °C` operating range) | High-strength corrosion-resistant stainless steel, HAST & EMC tested |
| **Automated Telemetry** | Single RS-485 Modbus RTU bus (up to 128 segments, AutoID) + 4G gateway | Unattended 24/7 cloud reporting, threshold alarms, and local CSV backup |

![Dam slope monitoring stations across terraced embankment levels](/images/solutions/dam-flexible-inclinometer-case/dam-slope-monitoring-stations.jpg)

## On-Site Installation & Field Commissioning Highlights

### 1. Horizontal Conduit Installation Along the Dam Crest Trench
Engineers positioned and clamped protective grooved yellow conduits tightly inside the recessed concrete trench along the dam crest, ensuring stable coupling between the dam structure and the horizontal flexible inclinometer array prior to backfill and cover-slab closure.

![Engineer securing horizontal inclinometer conduit inside the concrete dam-crest trench](/images/solutions/dam-flexible-inclinometer-case/dam-horizontal-conduit-installation.jpg)

### 2. Modular Segment Assembly & Reference Alignment
Using SoilCreate's field-assembled stainless-steel segments, technicians completed segment connection, reference-axis alignment, and mechanical tension checks directly at the borehole/trench collar—eliminating factory fixed-length delays when site trench or borehole lengths varied.

![Technician assembling stainless-steel flexible inclinometer segment head on site](/images/solutions/dam-flexible-inclinometer-case/dam-flexible-inclinometer-assembly.jpg)

### 3. Live 4G / RS-485 Gateway Commissioning
Before sealing the trench, field engineers connected the RS-485 bus to the compact **4G wireless acquisition gateway** beside the concrete channel to verify AutoID node discovery, real-time 3-axis baseline readings, and stable cellular upload to the monitoring platform.

![Automated 4G wireless data acquisition gateway undergoing live RS-485 commissioning on the dam crest](/images/solutions/dam-flexible-inclinometer-case/dam-4g-gateway-field-commissioning.jpg)

## Engineering Value Delivered

By replacing isolated manual readings with continuous automated 3D deformation curves, the project owner gained an uninterrupted safety record spanning **construction loading, reservoir impoundment, and long-term operation**—directly supporting timely engineering decisions and dam-safety compliance.

- Explore more [Water & Dam Monitoring Cases](/cases/water-dam) and our [Dam Safety Monitoring System Guide](/solutions/dam-safety-monitoring-system).
- Inspect technical datasheets and open RS-485 / Modbus RTU protocols for [SCIS-FI-02 / SCIS-FI-02-H](/products/deformation-monitoring/flexible-inclinometer) in the [Download Center](/downloads/).
- Planning a dam, reservoir, or tailings-embankment instrumentation package? [Request a project configuration & quotation](/quote).
