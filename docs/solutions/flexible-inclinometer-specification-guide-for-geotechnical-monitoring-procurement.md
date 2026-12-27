---
layout: seo-article
title: "Flexible Inclinometer Specifications and RFQ Checklist"
searchTitle: "Flexible Inclinometer RFQ | 30 m Example & Checklist"
description: "Use a 30 m monitoring line and a separate 12 m cable run to compare supplier quotes. Fill in a free RFQ worksheet for your own project."
answerFirst: "Two quotes for the same length of flexible inclinometer can cover different parts of your project. Give each supplier the same drawing, identify where you need readings and ask for an itemized quote. Use the worksheet below to prepare your request."
category: "Distributor & Procurement Insights"
categoryId: "distributor-procurement-insights"
primaryKeyword: "flexible inclinometer specifications"
readingTime: "3 min read"
updated: "2026-12-28"
image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
imageAlt: "Flexible inclinometer with sensing segments joined by flexible joints"
coverFit: contain
worksheetLink: "Go to the RFQ worksheet"
takeaways:
  - "Mark the start and end of the instrumented section separately from the cable run."
  - "Ask the supplier to show the segment boundaries across the area of interest."
  - "Compare the cost of retrieving data, replacing parts and supporting the installation."
relatedProducts:
  - title: "Flexible Inclinometer Array"
    href: "/products/deformation-monitoring/flexible-inclinometer"
    summary: "Modular 3D deformation monitoring for boreholes, embankments, slopes, and retaining structures."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SoilCreate flexible inclinometer array"
  - title: "In-Place Inclinometer (IPI)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "Automated borehole deformation monitoring for slopes, excavations, retaining walls, tunnels, and dams."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "SoilCreate in-place inclinometer IPI sensor chain"
  - title: "Portable Inclinometer"
    href: "/products/deformation-monitoring/sliding-inclinometer"
    summary: "Bluetooth sliding inclinometer system for manual borehole deformation surveys."
    image: "/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg"
    imageAlt: "SoilCreate portable Bluetooth sliding inclinometer system"
relatedArticles:
  - title: "Flexible vs. sliding and in-place inclinometers"
    href: "/solutions/flexible-inclinometer-vs-traditional-inclinometer"
    category: "Selection"
    summary: "Compare access, geometry and reading frequency before specifying the instrument."
  - title: "RS-485 and Modbus integration"
    href: "/solutions/rs485-modbus-inclinometer-register-map-compatibility"
    category: "Integration"
    summary: "Check a logger response against the supplier’s register map."
---

<script setup>
import FlexibleQuoteBrief from '../.vitepress/theme/components/FlexibleQuoteBrief.vue'
</script>

## Prepare a request for quotation {#rfq-worksheet}

Enter what you know. Blank fields appear as “To confirm” in your request. Copy the text into your enquiry or download it for your purchasing team. The worksheet runs in this tab and sends nothing when you type. Save a copy before closing the page.

<FlexibleQuoteBrief />

## What does a 30 m quote actually cover?

Suppose a contractor needs **30 m of settlement monitoring** beneath an embankment. The logger sits another **12 m** beyond the end of the monitored line. A quote that lists only “30 m system” leaves two questions open. How much of the route contains sensing segments? Does the price include the connection to the logger?

Ask both suppliers for a sketch showing the first and last sensing points, segment lengths, cable route and connectors. In this example the 12 m cable route is a separate item. If one section crosses a transition between fill and a rigid structure, mark that location so the project engineer can review the proposed spacing there.

### Example line items for a comparable quotation

| Quote line | Quantity in this example | Supplier to confirm |
| --- | --- | --- |
| Instrumented length | 30 m | Number of sensing segments and any gaps at joints |
| Connection to logger | 12 m route | Actual cable allowance, terminations and any extension |
| Data integration | One existing logger | Interface, register list and a decoded test file |
| Removal after monitoring | To be confirmed | Accessible end, extraction method and parts left in place |

If the route curves around a tunnel, use the [tunnel convergence cases](/cases/tunnel-convergence) to identify what to show on a section drawing and specify which parts must remain accessible. A single overall cable length cannot describe that layout.

## Specify the layout before choosing a model

- **Vertical borehole.** Provide the casing profile, internal diameter, depth and target movement zone. If you only need automated readings at selected depths, compare an [in-place inclinometer](/products/deformation-monitoring/in-place-inclinometer).
- **Horizontal settlement line.** Mark the start, end, reference location and accessible cable exit. Ask how the instrument will be installed and whether it can be removed after construction.
- **Tunnel ring.** Supply the section drawing, the arc to monitor, mounting limits and any breaks in the route. Ask how the supplier will report movement relative to the baseline.

If the layout is still open, use the [inclinometer selector](/products/inclinometer-selector) to compare the three measurement methods.

## Compare offers on the same scope

| Decision | What to request with each offer |
| --- | --- |
| Measurement | Range, resolution, accuracy and repeatability listed separately, with units, gauge length and test conditions. |
| Recovery | A drawing of the extraction path, any permanent components and the inspection steps before reuse. |
| Water exposure | Evidence for the proposed assembly, including connectors, at the specified water head and duration. |
| Data access | A register map for the proposed variant, a decoded reading and an export with timestamp, channel, units and reference convention. |
| Service | Who investigates missing readings, which parts can be replaced and how the original baseline is retained. |
| Availability | Part numbers and quantities available, calibration time, dispatch date, estimated transit and exclusions. |

## How can a distributor check logger compatibility?

Give the supplier the exact logger model and firmware. Ask for one recorded response, then have your integration team reproduce the value and unit using the applicable protocol. A shared RS-485 interface alone does not establish compatibility. See the [register map and decoding checklist](/solutions/rs485-modbus-inclinometer-register-map-compatibility).

## What should be confirmed before placing the order?

Review the [SCIS-FI-02 flexible inclinometer specifications](/products/deformation-monitoring/flexible-inclinometer) against the drawing. Ask the supplier to flag assumptions and separately price any logger, software licence, installation support and freight. Have the project engineer confirm the measurement layout and acceptance criteria before ordering.
