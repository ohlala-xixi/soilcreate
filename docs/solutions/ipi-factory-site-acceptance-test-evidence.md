---
layout: seo-article
title: "IPI Acceptance Testing: What to Agree Before Shipment"
searchTitle: "IPI Acceptance Testing Before Shipment"
description: "Define IPI factory and site handover evidence before shipment: equipment identity, a reproducible export, responsibilities and an exception closeout record."
answerFirst: "IPI acceptance testing should leave the receiving team able to trace an agreed result from identified sensors through configuration and baseline to an exported record. A calibration certificate is one part of that evidence, not the complete handover."
category: "Distributor & Procurement Insights"
categoryId: "distributor-procurement-insights"
primaryKeyword: "IPI acceptance testing"
readingTime: "5 min read"
published: "2026-11-28"
updated: "2026-11-28"
image: "/images/products/in-place-inclinometer/in-place-inclinometer-sensor-chain.jpg"
imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer sensor chain prepared for factory and site acceptance review"
head:
  - - meta
    - name: keywords
      content: "IPI acceptance testing, IPI factory acceptance test, in-place inclinometer handover, site acceptance evidence, calibration evidence, inclinometer chain handover, SCIS-IPI-03"
takeaways:
  - "Separate calibration certificates, factory integration tests (FAT), and site handover records (SAT)—each proves a different stage."
  - "Assign a named responsible party, deliverable file, and due milestone to every handover item before shipment."
  - "Require one end-to-end reproducible curve using the handed-over source file, channel map, baseline, and conversion settings."
  - "Track unresolved gaps in a four-field exception log (item, effect on use, owner, closure evidence) instead of informal email exchanges."
  - "Attach your proposed acceptance matrix when requesting a SoilCreate SCIS-IPI-03 quotation so testing scope is priced clearly."
relatedProducts:
  - title: "In-Place Inclinometer System (SCIS-IPI-03)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "Automated borehole IPI sensor chain with RS-485 bus, 120 g/m carbon-fiber rods, and IP68 / 5 MPa protection."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-sensor-chain.jpg"
    imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer sensor chain"
  - title: "Flexible Inclinometer (SCIS-FI-02)"
    href: "/products/deformation-monitoring/flexible-inclinometer"
    summary: "Segmented 3D flexible inclinometer for vertical boreholes, horizontal settlement, and tunnel convergence."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SoilCreate SCIS-FI-02 flexible inclinometer"
  - title: "Data Acquisition & Monitoring Cloud (SCDA-DG-01)"
    href: "/products/data-acquisition/data-acquisition-monitoring-cloud"
    summary: "Field acquisition gateway with 16 GB local buffering and exportable reporting workflows."
    image: "/images/products/data-acquisition-monitoring-cloud/data-acquisition-gateway.jpg"
    imageAlt: "SoilCreate data acquisition gateway"
relatedArticles:
  - title: "RS485 Inclinometer Integration: Decode One Response First"
    href: "/solutions/rs485-modbus-inclinometer-register-map-compatibility"
    category: "Automation & Monitoring Technology"
    summary: "Verify register maps, IEEE-754 float decoding, and bench-test deliverables before connecting a logger."
  - title: "Inclinometer Monitoring Costs: Compare Quotations on the Same Scope"
    href: "/solutions/inclinometer-monitoring-total-cost-ownership-worksheet"
    category: "Distributor & Procurement Insights"
    summary: "Make sure acceptance testing, handover documentation, and field commissioning are priced consistently."
  - title: "What Is an In-Place Inclinometer (IPI)? A Practical Guide"
    href: "/solutions/what-is-an-in-place-inclinometer-ipi-a-practical-guide-for-geotechnical-monitoring"
    category: "Product Guides"
    summary: "Review IPI operating principles, sensor spacing, and field installation checkpoints."
  - title: "Huajiachi Station Deep Excavation Monitoring with IPI"
    href: "/solutions/deep-excavation-monitoring-huajiachi-station"
    category: "Field Notes"
    summary: "See how continuous IPI monitoring captured deep excavation deformation on a metro station site."
faqs:
  - question: "Does a sensor calibration certificate prove an IPI monitoring system is ready on site?"
    answer: "No. Calibration evidence relates an identified sensor's output to reference values under stated test conditions, whereas site readiness also requires verified logger decoding, installed depth and orientation records, an approved baseline, and confirmed data export access."
  - question: "What should an IPI factory acceptance test (FAT) include before shipment?"
    answer: "Agree FAT deliverables in advance: serial-number list matched to calibration records, applicable hardware/firmware and protocol manual revisions, a bench decoding check comparing raw responses against exported values, and a documented status for any item deferred to site."
  - question: "What is the single best final check for site handover?"
    answer: "Hand the receiving team the source observation file, channel-to-position map, approved baseline, and conversion settings, and confirm it can independently reproduce one approved displacement profile without relying on undocumented supplier steps."
---

IPI acceptance testing should leave the receiving team able to trace an agreed result from identified sensors through configuration and baseline to an exported record. A calibration certificate is one part of that evidence, not the complete handover.

If site acceptance includes a comparison with a [manual borehole inclinometer](/products/deformation-monitoring/sliding-inclinometer), record a baseline before the fixed chain occupies the casing. Agree on common depth intervals, axis directions and a time window for the comparison.

Start the handover discussion with a practical question: if the supplier leaves tomorrow, can the receiving team reproduce one of today's reported curves from the files it has received?

To do that, it needs more than a screenshot. It needs the observation file, channel-to-position mapping, approved baseline and conversion settings. Any missing link becomes a specific handover item rather than a vague request for "more documentation".

## Three Records That Should Not Be Collapsed Into One

**Sensor calibration evidence** connects identified equipment and indications to reference values under stated conditions. JCGM distinguishes calibration from adjustment and verification. A certificate should be reviewed for its actual scope, not treated as a general approval stamp ([VIM 2.39](https://jcgm.bipm.org/vim/en/2.39.html)).

For the calibration review, match the record to the delivered serial number and check the measured quantity, range, conditions, results and stated uncertainty. Have the project reviewer assess these against the measurement requirement. Do not substitute a resolution or repeatability figure for that assessment, or infer a certification from the presence of a certificate.

**Factory integration results** record what the supplied sensor, logger and software configuration demonstrated before shipment. Include identities and software revisions so a later change is visible.

**Site handover results** record what was checked after installation: sensor positions, orientation records, timestamps, baseline, data delivery and the receiving team's access to the files.

These are proposed evidence groups, not a universal contractual test standard. Set the tests and pass criteria in the project agreement before the demonstration. NIST's traceability policy is a useful reminder that traceability alone does not establish fitness for a particular measurement task.

<h2 class="sc-article-orange-heading">Agree the Responsibilities Before Shipment</h2>

Where a project uses factory acceptance testing (FAT) and site acceptance testing (SAT), agree what each stage will demonstrate before shipment. A bench demonstration cannot establish the final installed depths or site reference. Equally, a photograph of the installed equipment does not reproduce the factory decoding result.

Use the following responsibility outline as a starting point, then replace the role names with the people and organizations appointed for the project.

| Handover item | Proposed responsibility to agree | Evidence the receiving team should obtain |
| --- | --- | --- |
| Supplied equipment identity | Supplier or distributor assembling the delivery | Model, serial-number list, applicable calibration records and document revisions |
| Sensor-to-logger result | The party configuring the integration | Input record, conversion settings and an exported value that can be reproduced |
| Installed assignment | Installation contractor, checked by the appointed reviewer | As-installed position and orientation records, channel mapping and approved baseline |
| Review and exceptions | Project-appointed acceptance authority | Agreed criterion, result, outstanding item, owner and closure evidence |

Do not leave an item described only as "by others." Name the responsible party, the required file and the point at which it is due. Where a trial cannot be completed before shipment, record the missing evidence and the agreed next step instead of reporting a pass.

The proposed rows do not set ground-movement thresholds or grant permission to operate a site. Those decisions remain with the project authority. Any missing-data demonstration should use an agreed isolated bench setup rather than interrupting an active monitoring installation.

## Put the Acceptance Question in the First Column

The following is a planning worksheet. Replace the example IDs and agree the expected outcomes for the actual system.

| ID | Requirement to demonstrate | Evidence to retain | Decision to record |
| --- | --- | --- | --- |
| A-01 | Exported channel matches installed position | Serial-number map and one checked export row | Match, mismatch or not tested |
| A-02 | Raw response converts to the agreed quantity | Input record, conversion revision and expected value | Compared result and criterion |
| A-03 | Missing observation is identifiable | Agreed bench-test record and resulting export | Gap handling demonstrated or unresolved |
| A-04 | Receiving team reproduces one approved curve | Source file, baseline, settings and reproduced output | Reproduced or missing inputs |

For each row, add the stage (factory or site), test date, configuration, responsible person and evidence filename. For A-01, the factory check can verify the planned assignment; the final installed position must be checked on site. For A-02 and A-04, agree the comparison rule in advance, including units, any allowed numerical difference and how export rounding is handled. Record observed and expected results together. A decoding comparison is not a sensor-accuracy test. A result of "not tested" is useful information. An empty box is not a pass.

Keep equipment acceptance separate from site warning thresholds and response decisions. A successful data export does not determine what ground movement is acceptable.

## A Small Exception That Should Stay Visible

Imagine a demonstration in which all channels map correctly, but the agreed export omits its unit field. This is a hypothetical handover example, not a reported SoilCreate project.

Record the failure against the export requirement. Name the correction owner and retain the original file. When a corrected export arrives, repeat that check and attach the new evidence. Whether other requirements can be accepted independently depends on the agreement; "the dashboard looked right" does not resolve the missing unit.

A short exception log needs four fields: unresolved item, effect on use, owner, and closure evidence. Add the due date where one is agreed. Do not delete the item merely because a replacement file was emailed.

## Finish With a File the Next Person Can Use

Give the receiving team the source observations and ask it to generate the agreed output using the handed-over settings. Record any step that still requires the outgoing team's undocumented knowledge.

Include a file manifest identifying the observation interval and time zone, channel map, installation geometry used in the calculation, baseline file and date, conversion or software version, and expected output. Name the reference used to construct the curve so the receiving team can reproduce the same calculation. Keep superseded inputs with the exception record when a correction changes the result.

For [SCIS-IPI-03](/products/deformation-monitoring/in-place-inclinometer), [send the proposed acceptance matrix with the enquiry](/quote). Ask which tests and deliverables are included in the quotation and which need separate agreement. That is a more answerable request than "please supply a complete monitoring system".

<h2 class="sc-article-orange-heading">FAQ</h2>

### 1. Does a sensor calibration certificate prove an IPI monitoring system is ready on site?

No. Calibration evidence relates an identified sensor's output to reference values under stated test conditions, whereas site readiness also requires verified logger decoding, installed depth and orientation records, an approved baseline, and confirmed data export access.

### 2. What should an IPI factory acceptance test (FAT) include before shipment?

Agree FAT deliverables in advance: serial-number list matched to calibration records, applicable hardware/firmware and protocol manual revisions, a bench decoding check comparing raw responses against exported values, and a documented status for any item deferred to site.

### 3. What is the single best final check for site handover?

Hand the receiving team the source observation file, channel-to-position map, approved baseline, and conversion settings, and confirm it can independently reproduce one approved displacement profile without relying on undocumented supplier steps.

## References

- [JCGM/BIPM, VIM 3, 2.39: Calibration](https://jcgm.bipm.org/vim/en/2.39.html)
- [NIST: Metrological Traceability, Frequently Asked Questions and NIST Policy](https://www.nist.gov/metrology/metrological-traceability)
