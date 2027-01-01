---
layout: seo-article
title: "Inclinometer Survey Errors: How to Review a Suspect Reading"
searchTitle: "Inclinometer Survey Errors | Field Review Checklist"
description: "See how to investigate an unexpected step in a borehole profile. Compare depth marks, paired readings and reference changes before accepting a repeat survey."
answerFirst: "When a survey profile changes abruptly, preserve the original file. Compare the same station in both passes, check the depth reference and record any changes to the equipment or casing. Keep the repeat survey separate so the reviewer can trace the decision."
category: "Installation & Troubleshooting"
categoryId: "installation-troubleshooting"
primaryKeyword: "inclinometer operation and error control"
readingTime: "3 min read"
updated: "2026-12-28"
image: "/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg"
imageAlt: "SoilCreate portable sliding inclinometer probe with cable reel and mobile readout on a white background"
head:
  - - meta
    - name: keywords
      content: "inclinometer operation and error control, inclinometer installation troubleshooting, field calibration, casing groove, probe repeatability, data quality, temperature drift, sensor drift, maintenance checklist"
takeaways:
  - "Reliable inclinometer data depends on disciplined field operation, not only sensor accuracy."
  - "Casing condition, probe orientation, reading interval, baseline, and field notes affect repeatability."
  - "A0/A180 comparison and repeated checks help identify survey or casing problems."
  - "Question suspicious values before deleting them so the review trail stays defensible."
  - "SoilCreate portable inclinometer workflows can support cleaner field data collection and export."
relatedProducts:
  - title: "In-Place Inclinometer (IPI)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "Automated borehole deformation monitoring for slopes, excavations, retaining walls, tunnels, and dams."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "SoilCreate in-place inclinometer IPI sensor chain"
  - title: "Flexible Inclinometer Array"
    href: "/products/deformation-monitoring/flexible-inclinometer"
    summary: "Modular 3D deformation monitoring for boreholes, embankments, slopes, and retaining structures."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SoilCreate flexible inclinometer array"
  - title: "Portable Inclinometer"
    href: "/products/deformation-monitoring/sliding-inclinometer"
    summary: "Bluetooth sliding inclinometer system for manual borehole deformation surveys."
    image: "/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg"
    imageAlt: "SoilCreate portable Bluetooth sliding inclinometer system"
relatedArticles:
  - title: "Free Sliding Inclinometer Data Analyzer (CSV & XLSX): Checksum QC & Bias-Shift Fix"
    href: "/solutions/free-sliding-inclinometer-data-analyzer-csv-xlsx"
    category: "Product Guides"
    summary: "Inspect raw A0+A180 checksum spikes, R² linear bias-shift ramps, and multi-survey plots 100% locally in your browser."
  - title: "A0 and A180 Checks for a Portable Inclinometer"
    href: "/solutions/portable-inclinometer-a0-a180-checksum-field-guide"
    category: "Field Guide"
    summary: "Review paired readings and identify differences between the two passes."
  - title: "Automated Inclinometer Troubleshooting"
    href: "/solutions/automated-inclinometer-installation-troubleshooting-common-field-errors-and-fixes"
    category: "Field Guide"
    summary: "Trace missing readings between an installed sensor and its logger."
---

## A step appears at 12 m. What should the reviewer check?

Suppose a contractor compares two surveys from borehole BH-04. The latest plot shows a step near 12 m. Between visits, the crew fitted a new collar and changed the cable reference mark. Those changes belong in the survey record, even if the instrument serial number stayed the same.

Start with the original readings at 11.5, 12 and 12.5 m. Check how the crew defined zero on both dates. A station labelled 12 m from a new collar may no longer represent the same physical location. Keep both sets of labels until the survey team confirms the reference.

| Observation | Evidence to compare | What to record |
| --- | --- | --- |
| One station differs from both neighbors | Depth mark, original readings in both orientations and repeat pass | Station ID, direction, timestamp and file name |
| Several features appear at different depths | Collar elevation, cable marks and depth ordering | Previous and current reference, including units |
| A profile changes sign | Groove identification and export axis convention | Reference direction and instrument orientation |
| Only the processed plot changes | Raw file, baseline ID and software settings | Processing version, units and baseline date |

A repeatable change can still require engineering review. Follow the project’s escalation procedure while investigating the data. Keep the original observations available to the reviewer.

## Compare a manual survey with an automated record

With a [portable sliding inclinometer](/products/deformation-monitoring/sliding-inclinometer), retain both passes and the [A0/A180 checksum record](/solutions/portable-inclinometer-a0-a180-checksum-field-guide). For an [in-place inclinometer](/products/deformation-monitoring/in-place-inclinometer), match each channel to the installed sensor ID and depth. Record logger time, time zone and gaps before comparing the two surveys.

A manual reading made during a site visit and an hourly logger export may cover different stages of work. Add the excavation or support installation time to the plot so the reviewer can see the sequence.

## What belongs in the handover file?

- Borehole ID, survey date, operator and equipment serial numbers.
- Casing reference, groove orientation, baseline file and station interval.
- Original reading files, a separate repeat record and the processing settings.
- An annotated plot showing the disputed interval, reviewer decision and reason for any correction.

For the BH-04 example, the handover should say whether the crew confirmed the original depth reference and who reviewed the new plot. Leave the observation open if that evidence is missing. To audit raw `.csv` or `.xlsx` passes side by side—flagging checksum outliers and checking linear `R²` bias-shift vs. genuine non-linear shear without altering your source files—open the free [SoilCreate Sliding Inclinometer Data Analyzer V2.0](/tools/sliding-inclinometer-analyzer/).
