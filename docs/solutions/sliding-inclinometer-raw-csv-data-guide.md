---
layout: seo-article
title: "Sliding Inclinometer Raw CSV Data Guide: Decoding A0/A180, Checksum, Profile, ProfileK & N_Profile"
searchTitle: "Sliding Inclinometer Raw CSV Data Guide | SCIS-SI-01"
description: "Complete column-by-column guide to reading raw CSV exports from the SoilCreate Bluetooth Sliding Inclinometer (SCIS-SI-01-A / SCIS-SI-01-B), including A0+A180 checksum, Profile vs ProfileK, and 2× N_Profile scaling. Free 1-page PDF included."
answerFirst: "Every raw CSV exported from a SoilCreate Bluetooth sliding inclinometer (SCIS-SI-01-A / SCIS-SI-01-B) contains matched A-axis (A0/A180) and B-axis (B0/B180) columns: (A0 − A180) / 2 gives the zero-corrected single-interval offset per 0.5 m wheelbase, A0 + A180 is the quality-control checksum, Profile accumulates from a fixed borehole bottom, ProfileK accumulates from a fixed collar, and N_Profile applies the exact 2× scaling required when field readings are taken at 1.0 m steps instead of 0.5 m."
category: "Product Guides"
categoryId: "product-guides"
primaryKeyword: "sliding inclinometer raw CSV data"
readingTime: "5 min read"
published: "2026-12-31"
updated: "2026-12-31"
image: "/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg"
imageAlt: "SoilCreate SCIS-SI-01 Bluetooth sliding inclinometer probe and cable reel for raw CSV borehole data export"
head:
  - - meta
    - name: keywords
      content: "sliding inclinometer raw CSV data, inclinometer CSV columns, A0 A180 Profile ProfileK N_Profile, Bluetooth sliding inclinometer data guide, SCIS-SI-01-A, SCIS-SI-01-B, inclinometer checksum"
takeaways:
  - "Download the printable 1-page English Raw CSV Reference PDF directly—no login or form required."
  - "Always check the A0+A180 (and B0+B180) checksum column first: a flat, near-constant value confirms clean survey data, while sharp spikes flag local reading errors."
  - "Use Profile when the borehole bottom is anchored in stable strata; switch to ProfileK only when the bottom may move and collar movement is independently surveyed."
  - "Match your pulling step to the right cumulative column: use Profile for 0.5 m steps (matching the 0.5 m probe wheelbase) and N_Profile (2 × Profile) for 1.0 m steps."
  - "A single survey's Profile shows only the initial casing shape—always subtract the baseline survey (Current Profile − Baseline Profile) to report true ground movement."
relatedProducts:
  - title: "Portable Sliding Inclinometer (SCIS-SI-01-A / SCIS-SI-01-B)"
    href: "/products/deformation-monitoring/sliding-inclinometer"
    summary: "Single-operator Bluetooth digital inclinometer system (7.5 kg) with instant A0/A180 CSV export and ±1.5 mm / 30 m accuracy."
    image: "/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg"
    imageAlt: "SoilCreate SCIS-SI-01 portable sliding inclinometer"
  - title: "In-Place Inclinometer (SCIS-IPI-03)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "Automated RS-485 borehole sensor chain for 24/7 continuous deep horizontal displacement monitoring."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer"
relatedArticles:
  - title: "Free Sliding Inclinometer Data Analyzer (CSV & XLSX): Checksum QC, Bias-Shift Correction & Multi-Survey Tracking"
    href: "/solutions/free-sliding-inclinometer-data-analyzer-csv-xlsx"
  - title: "A0 / A180 Checksum & Bias Shift: Step-by-Step Portable Inclinometer Survey Guide"
    href: "/solutions/portable-inclinometer-a0-a180-checksum-field-guide"
  - title: "Inclinometer Error Control: Checksum, Spiral, and Depth Discipline"
    href: "/solutions/inclinometer-error-control-checksum-spiral-depth-discipline"
  - title: "Manual vs Automated Inclinometer: How to Choose for Your Site"
    href: "/solutions/manual-vs-automated-inclinometer"
faqs:
  - question: "Why does N_Profile equal exactly 2 × Profile in the exported CSV?"
    answer: "The SCIS-SI-01 probe has a 0.5 m wheelbase. Each (A0 − A180) / 2 reading represents lateral offset over 0.5 m. If you survey at 1.0 m pulling intervals (for example, 40 stations in a 40 m borehole), each interval covers twice the probe wheelbase, so N_Profile multiplies Profile by 2. If you survey at standard 0.5 m steps (40 stations in a 20 m borehole), use Profile directly."
  - question: "When should I use ProfileK instead of Profile?"
    answer: "Use Profile (bottom-fixed) on standard boreholes anchored in stable rock or stiff soil below the slip zone. Use ProfileK (top-fixed / collar-fixed) only when the borehole bottom cannot reach stable strata and the top of the casing is independently tied to a fixed reference such as a total station or GNSS benchmark."
  - question: "Does a single survey's Profile column show how much the ground has moved?"
    answer: "No. A single survey's Profile reflects only the as-installed inclination and curvature of the inclinometer casing. Actual lateral ground displacement is always calculated by subtracting the initial baseline survey from the current survey along the same axis: Current Profile − Baseline Profile."
---

When geotechnical engineers export raw survey files from the **SoilCreate Bluetooth Sliding Inclinometer (`SCIS-SI-01-A` / `SCIS-SI-01-B`)**, the CSV table gives full mathematical transparency—every raw forward/reverse reading, checksum, single-interval offset, and cumulative casing profile is exposed so you can audit data in Excel, Python, or your own monitoring platform without black-box lock-in.

Below is the complete column-by-column specification, plus a printable **1-page English PDF reference sheet** you can keep on site or share with your QA/QC team.

> **Direct PDF Download (No Login Required):**
> [Download SoilCreate Sliding Inclinometer Raw CSV Data Guide (PDF · English · 1 page)](/specs/soilcreate-sliding-inclinometer-raw-csv-data-guide.pdf) · Also listed in the [Download Center](/downloads/).

---

## Raw CSV Column Reference (A-Axis Example; B-Axis Identical)

The exported raw CSV contains two parallel sections: **A-axis (`A0` / `A180`)**, aligned with the primary expected movement direction, and **B-axis (`B0` / `B180`)**, oriented 90° perpendicular to the A-axis.

| Column Name | Meaning | Calculation Logic & Engineering Purpose |
| :--- | :--- | :--- |
| `Depth` | Station No. / Depth (`1 ~ 40`) | `1` is near the borehole collar (top) and `40` is at the bottom. Confirm whether the field pulling interval is **1.0 m** or **0.5 m** (see `N_Profile` below). |
| `A0` / `A180` | Forward (`0°`) & reverse (`180°`) raw readings | Two readings taken at the exact same depth with the probe rotated `180°`, used to cancel out sensor zero-offset error. |
| `A0+A180` | **Checksum (Key QC Column)** | Forward and reverse tilts theoretically cancel out, leaving `2 × zero offset`. Values should remain **nearly constant across the entire borehole**; sharp spikes flag potential seating, groove, or stability issues at that depth. |
| `(A0-A180)/2` | Zero-corrected single-interval offset | Half the difference between `0°` and `180°` readings, giving the true horizontal offset per interval (typically in `mm` per `0.5 m` probe wheelbase). |
| `Profile` | **Bottom-fixed** cumulative casing profile | Assumes the bottom (`Depth 40`) is fixed in stable ground and sums `(A0-A180)/2` from bottom to top (identical to the `Profile (from bottom)` CSV). Most commonly used in geotechnical practice. |
| `ProfileK` | **Top-fixed (collar-fixed)** cumulative profile | Assumes the collar is fixed and sums `-(A0-A180)/2` from top to bottom. Used when the borehole bottom is not anchored in stable strata and collar movement is surveyed separately (e.g., total station). |
| `N_Profile` / `N_ProfileK` | **2× scaled** cumulative casing profile | Exactly `2 × Profile` and `2 × ProfileK` (for example, A-axis top `708.08 = 2 × 354.04`). Because the probe wheelbase is **0.5 m**, use `N_Profile` when surveyed at **1.0 m steps** (40 m hole), and use `Profile` directly when surveyed at **0.5 m steps** (20 m hole, where `1–40` is the station index). |

**B-Axis Logic Is Identical:** The perpendicular axis uses `B0`, `B180`, `B0+B180`, and `(B0-B180)/2` with the exact same accumulation rules for `Profile`, `ProfileK`, `N_Profile`, and `N_ProfileK`.

---

## Three Data-Processing Checks Every Engineer Should Make

### 1. Audit `A0+A180` Before Plotting Any Curve
Before exporting charts for a client report, scan the `A0+A180` and `B0+B180` columns:
- A tight, stable checksum band confirms the probe stabilized thermally and seated cleanly in the casing grooves.
- A sudden single-depth spike usually means the upper wheel sat on a casing coupling joint or the operator triggered the reading before the probe settled. Re-measuring that pass on site takes less than 2 minutes and prevents false shear-zone alarms later.

For step-by-step field troubleshooting of bias shifts and checksum drift, see our [A0 / A180 Checksum & Bias Shift Field Guide](/solutions/portable-inclinometer-a0-a180-checksum-field-guide).

### 2. Avoid the `0.5 m` vs. `1.0 m` `2×` Scaling Mistake
Because the standard sliding inclinometer probe has a **0.5 m wheelbase**, each raw half-difference `(A0-A180)/2` represents lateral offset over `0.5 m`:
- **0.5 m pulling step** (recommended standard for maximum slip-plane resolution): 40 stations equal a **20 m** borehole → read **`Profile`** directly.
- **1.0 m pulling step** (faster reconnaissance pass): 40 stations equal a **40 m** borehole → read **`N_Profile`** (`2 × Profile`).

Mixing up the pulling step and the cumulative column will double or halve your reported cumulative displacement—so always verify the field interval in the borehole header before importing into your reporting template.

### 3. Separate Casing Shape from True Ground Movement
A single survey's `Profile` column shows **only the current physical inclination of the installed casing**—not how far the slope or retaining wall has moved. Even a brand-new borehole is rarely perfectly vertical.

To obtain actual horizontal ground displacement at every depth:

```text
Displacement(z) = Current Profile(z) − Baseline Profile(z)
```

Always compare surveys along the **same axis** (`A` vs. `A`, `B` vs. `B`) using the **same reference mode** (`Profile` vs. `Profile`, or `ProfileK` vs. `ProfileK`) and the **same pulling interval**.

---

## Visualize Your Raw CSV in Seconds

Want to verify your `SCIS-SI-01` raw CSV file before writing your report?
- **Download the 1-Page Printable Cheat Sheet**: [SoilCreate Sliding Inclinometer Raw CSV Data Guide (PDF)](/specs/soilcreate-sliding-inclinometer-raw-csv-data-guide.pdf)
- **Analyze Raw CSV & XLSX Free in Browser**: Drop your exported files directly into the [SoilCreate Sliding Inclinometer Data Analyzer V2.0](/tools/sliding-inclinometer-analyzer/) for single-pass checksum QC, `R²` bias-shift correction, and multi-survey tracking (100% local, zero upload), or use the lightweight [Inclinometer CSV Plotter](/tools/inclinometer-csv-plotter/).
- **Need Full Instrument Specs or a Quote?** Explore the [SCIS-SI-01-A / SCIS-SI-01-B Portable Sliding Inclinometer](/products/deformation-monitoring/sliding-inclinometer) or [contact our engineering team](/contact).
