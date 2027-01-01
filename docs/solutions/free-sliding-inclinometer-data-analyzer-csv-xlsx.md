---
layout: seo-article
title: "Free Sliding Inclinometer Data Analyzer (CSV & XLSX): Checksum QC, Bias-Shift Correction & Multi-Survey Tracking"
searchTitle: "Free Sliding Inclinometer Data Analyzer | CSV & XLSX"
description: "Analyze raw sliding inclinometer .CSV and .XLSX borehole files 100% locally in your browser. Run A0+A180 checksum QC, R² linear bias-shift correction, and multi-survey displacement tracking around ISO 18674-3 & ASTM D6230."
answerFirst: "The SoilCreate Sliding Inclinometer Data Analyzer V2.0 is a free, 100% browser-based engineering tool that parses native .CSV and .XLSX raw survey files locally—without uploading project data to any server. Drop 1 file for single-pass A0+A180 checksum QC, 2 files for least-squares linear bias-shift diagnostics (SLOPE & R²), or 3 to 30+ files for multi-survey shear-zone progression, custom alarm limits, and one-click CSV/PDF reporting."
category: "Product Guides"
categoryId: "product-guides"
primaryKeyword: "free sliding inclinometer data analyzer"
readingTime: "5 min read"
published: "2027-01-02"
updated: "2027-01-02"
image: "/images/tools/sliding-inclinometer-analyzer-preview.jpg"
imageAlt: "SoilCreate Sliding Inclinometer Data Analyzer V2.0 showing R² linear bias-shift diagnostics and vertical borehole profiles"
head:
  - - meta
    - name: keywords
      content: "free sliding inclinometer data analyzer, inclinometer data analysis software, inclinometer CSV XLSX analyzer, A0 A180 checksum QC, inclinometer bias shift correction R2, ISO 18674-3, ASTM D6230, SCIS-SI-01"
takeaways:
  - "Launch the tool directly in any modern browser—100% offline local parsing, zero server upload, and no login or software license required."
  - "Native .CSV and .XLSX support for raw A0/A180 and B0/B180 paired readings from SCIS-SI-01-A / SCIS-SI-01-B sliding inclinometers."
  - "Single-Pass QC automatically plots vertical borehole profiles, highlights A0+A180 checksum outliers in red, and handles 0.5 m vs. 1.0 m (2× N_Profile) scaling."
  - "Dual-Pass Modules 1–3 compute linear slope k and R² to isolate systematic probe rotation bias—with built-in guardrails warning never to force-correct genuine non-linear movement."
  - "Multi-Survey mode (3–30+ runs) overlays displacement progression over time, tracks depth-specific time-series curves, supports custom alarm limits, and exports CSV or PDF reports."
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
  - title: "Sliding Inclinometer Raw CSV Data Guide: Decoding A0/A180, Checksum, Profile, ProfileK & N_Profile"
    href: "/solutions/sliding-inclinometer-raw-csv-data-guide"
  - title: "A0 / A180 Checksum & Bias Shift: Step-by-Step Portable Inclinometer Survey Guide"
    href: "/solutions/portable-inclinometer-a0-a180-checksum-field-guide"
  - title: "Manual vs Automated Inclinometer: How to Choose for Your Site"
    href: "/solutions/manual-vs-automated-inclinometer"
faqs:
  - question: "Are my project CSV or Excel files uploaded to a cloud server?"
    answer: "No. SoilCreate Sliding Inclinometer Data Analyzer V2.0 runs 100% locally inside your browser using native JavaScript parsing for both .csv and .xlsx files. Your geotechnical survey files never leave your computer."
  - question: "When should I apply linear bias-shift correction, and when should I NOT apply it?"
    answer: "Linear bias-shift correction is appropriate only when a two-survey difference curve forms a clean straight ramp (R² ≥ 0.90) caused by systematic probe bias such as guide-wheel wear, probe replacement, or zero re-calibration—and collar stability is verified. When R² is low (< 0.75) or genuine cantilever wall/slope tilting is occurring, never force linear correction."
  - question: "Does the analyzer work with both 0.5 m and 1.0 m pulling intervals?"
    answer: "Yes. Standard SCIS-SI-01 probes use a 0.5 m wheelbase. Select 0.5 m Wheelbase (Profile) for standard 0.5 m steps, or switch to 1.0 m Step (2× N_Profile) in the top bar when surveys are collected at 1.0 m intervals."
---

Processing manual borehole inclinometer surveys shouldn't require wrestling with fragile Excel formulas or paying for locked desktop licenses. The **SoilCreate Sliding Inclinometer Data Analyzer V2.0** runs **100% locally in your web browser**, reads native `.csv` and `.xlsx` exports directly from `SCIS-SI-01-A / SCIS-SI-01-B` probes, and gives geotechnical engineers instant, transparent quality control and multi-survey plotting.

> **Launch the Free Tool Now (No Login, Zero Server Upload):**
> [Open SoilCreate Sliding Inclinometer Data Analyzer V2.0 →](/tools/sliding-inclinometer-analyzer/)

---

## 75-Second Video Walkthrough

Watch how the analyzer handles single-pass checksum QC, dual-pass `R²` bias-shift correction, and 6-run landslide shear-zone tracking in under 80 seconds:

<div style="position:relative;width:100%;padding-top:56.25%;margin:1.25rem 0;border-radius:10px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.12);background:#0f172a;">
  <iframe
    src="https://www.youtube.com/embed/cQxrU-rrlfY?rel=0"
    title="Free Sliding Inclinometer Data Analyzer V2.0 Walkthrough"
    style="position:absolute;inset:0;width:100%;height:100%;border:0;"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
    loading="lazy"
  ></iframe>
</div>

---

## Three Automatic Analysis Modes (Based on How Many Files You Drop)

| Files Uploaded | Automatic Mode | Key Engineering Capabilities |
| :--- | :--- | :--- |
| **1 file** | **Single-Pass QC Mode** | Plots vertical borehole profile (`Profile` / `ProfileK`) and `A0+A180` / `B0+B180` checksum profile; flags outlier depths exceeding ±0.5 / ±1.0 / ±2.0 mm in red; supports `0.5 m` and `1.0 m (2× N_Profile)` scaling. |
| **2 files** | **Dual-Pass Modules 1–3** | Computes `P₂ − P₁`, least-squares linear slope `k (SLOPE)` and `R² (RSQ)`, isolates systematic probe rotation bias, and compares **Before vs. After** profiles side by side. |
| **3–30+ files** | **Multi-Survey Monitoring Mode** | Auto-sorts surveys chronologically, overlays cumulative lateral displacement curves (light → dark) to expose developing shear planes, plots depth-specific time-series, and tracks checksum drift across runs. |

---

## Built Around Transparent Standards & Real Field Guardrails

Every formula and traffic-light threshold inside the analyzer is open and auditable via the built-in **Standards & Criteria** panel:

1. **Standards Alignment**: Follows **`ISO 18674-3`** (paired `0°/180°` bias cancellation, checksum QC, bottom-fixed cumulative integration), **`ASTM D6230`** (0.5 m wheelbase pulls and systematic error checks), and the **Dunnicliff Bias-Shift** least-squares correction workflow.
2. **Engineering Guardrail Against Over-Correction**: A high `R²` (`≥ 0.90`) straight-line ramp across two passes flags systematic rotation bias. If `R² < 0.75` (localized shear-zone bulge or field noise), the analyzer triggers a red warning **never to force linear correction**—and reminds engineers to verify collar movement via total station or GNSS before correcting any cantilever wall tilt.
3. **Custom Project Alarm Limits**: Deep urban excavations and metro stations typically alarm at `10–15 mm`, while large natural slopes may allow `30–50 mm`. You can adjust **Displacement Alarm Limit**, **A-Axis Checksum Spread Max**, and **B-Axis Checksum Spread Max** independently in real time.
4. **One-Click Deliverables**: Copy the plain-text diagnostic summary for field reports, export clean computed CSV tables, or print a formatted PDF report directly from the browser.

---

## Try It Free with Built-In Demos or Your Own Field Files

- **Open the Analyzer**: [SoilCreate Sliding Inclinometer Data Analyzer V2.0](/tools/sliding-inclinometer-analyzer/) (includes 3 built-in real datasets: `Deep Hole Demo 39.5m`, `2-Survey Demo 252807`, and `Multi-Survey Demo 6 Runs`)
- **Download the 1-Page Column Cheat Sheet**: [Sliding Inclinometer Raw CSV Data Guide (PDF)](/specs/soilcreate-sliding-inclinometer-raw-csv-data-guide.pdf)
- **Explore Hardware**: [SCIS-SI-01-A / SCIS-SI-01-B Portable Bluetooth Sliding Inclinometer](/products/deformation-monitoring/sliding-inclinometer)
