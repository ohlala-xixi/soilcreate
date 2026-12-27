---
layout: seo-article
title: "Open-Sourcing Our Flexible Inclinometer Controller Stack: ESP32-S3 Firmware, Open Modbus RTU & Android App"
searchTitle: "Open-Source Flexible Inclinometer Controller (ESP32-S3 & Modbus)"
description: "SoilCreate is open-sourcing its flexible inclinometer acquisition layer: ESP32-S3 CircuitPython firmware (~10 μA deep sleep, 2–4 RS-485 channels, MQTT segmented JSON) and Kotlin Jetpack Compose Android App."
answerFirst: "SoilCreate has open-sourced the complete data-acquisition controller stack for its modular flexible inclinometer (SCIS-FI-02): readable CircuitPython firmware on ESP32-S3 (2–4 RS-485 channels up to 128 sensors per channel, open V2026 protocol + native Modbus RTU, 4G/WiFi/Ethernet/USB failover, MQTT segmented JSON, ~10 μA deep sleep) and a companion Kotlin + Jetpack Compose Android configuration app—eliminating black-box logger lock-in for system integrators and project owners."
category: "System Integration"
categoryId: "system-integration"
primaryKeyword: "open source inclinometer controller"
readingTime: "6 min read"
published: "2026-12-28"
updated: "2026-12-28"
image: "/images/solutions/open-source-inclinometer-controller/open-source-controller-stack.png"
imageAlt: "SoilCreate open-source flexible inclinometer controller stack: ESP32-S3 CircuitPython firmware and Kotlin Jetpack Compose Android App"
head:
  - - meta
    - name: keywords
      content: "open source inclinometer controller, ESP32-S3 RS485 Modbus datalogger, flexible inclinometer Modbus RTU, CircuitPython geotechnical logger, open protocol inclinometer, SCIS-FI-02"
takeaways:
  - "No more black-box geotechnical loggers: full private protocol documentation (V2026), native Modbus RTU, controller firmware source code, and companion Android App code are open for audit."
  - "Embedded ESP32-S3 CircuitPython firmware supports 2–4 RS-485 channels (128 sensors per channel), 4G/WiFi/Ethernet/USB auto-failover, weak-signal MQTT JSON chunking, and ~10 μA deep sleep."
  - "The companion Android app (Kotlin + Jetpack Compose) handles BLE auto-discovery, full bus scanning, Modbus ID assignment, live 3-axis tilt verification, and sleep-mode management."
  - "For project tenders and FAT/SAT audits, 'open protocol, auditable code' provides verifiable technical assurance that closed ecosystems cannot offer."
  - "Integrators and end-users retain complete data sovereignty and can connect SoilCreate inclinometers directly to any PLC, SCADA, third-party datalogger, or private cloud."
relatedProducts:
  - title: "Flexible Inclinometer (SCIS-FI-02)"
    href: "/products/deformation-monitoring/flexible-inclinometer"
    summary: "Modular 3D shape array inclinometer with ±0.002° repeatability, open RS-485 / Modbus RTU, and 3,000 m+ ready stock."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SoilCreate SCIS-FI-02 flexible inclinometer"
  - title: "In-Place Inclinometer (SCIS-IPI-03)"
    href: "/products/deformation-monitoring/in-place-inclinometer"
    summary: "Single-bus RS-485 MEMS IPI string with 120 g/m carbon-fiber rods and IP68 / 5 MPa rating."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "SoilCreate SCIS-IPI-03 in-place inclinometer"
  - title: "Data Acquisition & Monitoring Cloud"
    href: "/products/data-acquisition/data-acquisition-monitoring-cloud"
    summary: "Open-protocol field gateways and cloud telemetry built for geotechnical monitoring networks."
    image: "/images/products/data-acquisition-monitoring-cloud/data-acquisition-gateway.jpg"
    imageAlt: "SoilCreate data acquisition gateway"
relatedArticles:
  - title: "RS485 Inclinometer Integration: Decode One Response First"
    href: "/solutions/rs485-modbus-inclinometer-register-map-compatibility"
    category: "System Integration"
    summary: "Verify Modbus RTU register maps, IEEE-754 float decoding, and logger compatibility before field deployment."
  - title: "Modular Shape Array Inclinometer & Compatibility Guide"
    href: "/solutions/shapearray-alternative-compatibility-guide"
    category: "Product Guides"
    summary: "Compare open-Modbus modular flexible arrays against fixed-length proprietary systems."
  - title: "IPI Factory & Site Acceptance Test (FAT/SAT) Evidence"
    href: "/solutions/ipi-factory-site-acceptance-test-evidence"
    category: "Procurement Guide"
    summary: "Define auditable calibration records, protocol documentation, and handover files before shipment."
faqs:
  - question: "What parts of the SoilCreate inclinometer system are open-sourced?"
    answer: "We are opening the complete data-acquisition controller layer: the private V2026 protocol specification, native Modbus RTU register maps, ESP32-S3 CircuitPython embedded firmware, and the companion Kotlin + Jetpack Compose Android configuration app."
  - question: "How many flexible inclinometer segments can one ESP32-S3 controller poll?"
    answer: "The open controller supports 2 to 4 independent RS-485 channels, with up to 128 addressable MEMS inclinometer segments per channel."
  - question: "Is the open-source controller suitable for remote solar-powered landslide sites?"
    answer: "Yes. Deep-sleep current drops to approximately 10 μA, and weak-signal sites are handled via automatic 4G/WiFi/Ethernet/USB failover, segmented MQTT JSON upload, and local daily/monthly CSV backup."
  - question: "Can we still connect SoilCreate inclinometers directly to our own PLC or third-party datalogger?"
    answer: "Yes. Because both SCIS-FI-02 and SCIS-IPI-03 speak native RS-485 Modbus RTU, you can either run our open-source ESP32-S3 controller or connect directly to any existing industrial PLC, SCADA, or third-party datalogger."
---

## Breaking the Data Black Box in Geotechnical Monitoring

For decades, automated subsurface monitoring has forced engineering teams into a frustrating trade-off: buy high-precision sensors, and accept a closed, proprietary data logger and paid desktop software ecosystem along with them.

At SoilCreate, we believe genuine engineering confidence means being willing to place your core acquisition code directly in front of the engineers, integrators, and project owners who rely on the data. That is why we are opening the complete acquisition layer of our [SCIS-FI-02 flexible inclinometer (shape array)](/products/deformation-monitoring/flexible-inclinometer) platform:

- **Open Private Protocol (V2026)** — fully documented
- **Native RS-485 / Modbus RTU** — supported across our automated inclinometer line
- **Embedded Controller Firmware** — readable CircuitPython source code on ESP32-S3
- **Companion Android App** — modern Kotlin + Jetpack Compose source code

![SoilCreate open-source flexible inclinometer controller stack](/images/solutions/open-source-inclinometer-controller/open-source-controller-stack.png)

## 1. Embedded Firmware: CircuitPython on ESP32-S3

Built on a clean, synchronous CircuitPython architecture running on the **ESP32-S3**, the firmware is designed to be read, audited, and customized in hours rather than weeks:

| Firmware Capability | Engineering Specification | Field Benefit |
|---|---|---|
| **Multi-Channel RS-485** | **2–4 independent RS-485 channels**, up to **128 sensors per channel** | Poll deep boreholes or multiple arrays from a single compact enclosure. |
| **Dual Protocol Engine** | **Open V2026 Protocol + Native Modbus RTU** | Integrate cleanly with both SoilCreate tools and any third-party SCADA/PLC. |
| **Multi-Network Uplink** | **4G / WiFi / Ethernet / USB** with automatic priority switching | Maintains telemetry continuity across urban excavations and remote slopes. |
| **Weak-Signal MQTT JSON** | Automatic segmented JSON payload chunking | Prevents packet drops on unstable cellular links in mountainous terrain. |
| **Ultra-Low Power Sleep** | Deep sleep down to **~10 μA** | Dramatically reduces solar panel and battery sizing for off-grid monitoring. |
| **BLE Field Provisioning** | Built-in Bluetooth Low Energy configuration | Configure parameters on site from a smartphone—no laptop or serial dongle needed. |
| **Local CSV Fail-Safe** | Automatic daily / monthly CSV file rotation | Guarantees complete raw data recovery even during extended network outages. |

## 2. Companion Android Configuration App (Kotlin + Jetpack Compose)

Field technicians shouldn't need fragile legacy Windows utilities just to assign a Modbus address or verify a borehole reading. The shared Android configuration app covers the full commissioning workflow:

- **BLE Auto-Discovery:** Automatically detects and connects to nearby ESP32-S3 controllers.
- **Full Bus Sensor Setup:** Run A4 full-bus scans, modify sensor addresses, write model identifiers, and assign Modbus IDs in minutes.
- **Live 3-Axis Tilt Readout:** Verify triaxial inclination data in real time before grouting or closing the borehole head.
- **Device Management:** Adjust network priority, sampling intervals, and deep-sleep schedules directly from the phone.

## 3. Why Open-Sourcing the Acquisition Layer Matters

![Why open-source the geotechnical monitoring acquisition layer and 5-layer architecture](/images/solutions/open-source-inclinometer-controller/open-source-architecture-overview.png)

- **For System Integrators:** No more single-vendor lock-in. Understand every byte from the RS-485 bus to the cloud payload, customize polling logic to fit project requirements, and cut integration time dramatically.
- **For Project Owners & Tenders:** During RFQ evaluations and FAT/SAT handovers, *"open protocol, auditable code"* gives geotechnical consultants and public-works authorities verifiable data sovereignty.
- **For Industrial IoT Developers:** A battle-tested production reference covering multi-channel RS-485 polling, 4G/WiFi/Ethernet failover, weak-network MQTT chunking, and BLE field provisioning.

## Ready to Inspect Our Open Source Code & Protocols?

Inspect the live firmware repository and download the complete communication protocol specifications directly—no login or email gate required:

- **Open-Source Controller Firmware (GitHub):** [View `soilcreate-controller` on GitHub](https://github.com/ohlala-xixi/soilcreate-controller)
- **Modbus RTU Protocol PDF (4 pages, English):** [Download SoilCreate Inclinometer Modbus RTU Protocol (PDF)](/specs/soilcreate-inclinometer-modbus-rtu-protocol.pdf)
- **RS-485 Proprietary Protocol PDF (4 pages, English):** [Download SoilCreate Inclinometer RS-485 Proprietary Protocol (PDF)](/specs/soilcreate-inclinometer-rs485-proprietary-protocol.pdf)
- **All Datasheets & Manuals:** [SoilCreate Download Center](/downloads/)

Related engineering resources:

- Review our [RS-485 / Modbus RTU Register Map & Compatibility Guide](/solutions/rs485-modbus-inclinometer-register-map-compatibility).
- Explore the [SCIS-FI-02 Modular Flexible Inclinometer](/products/deformation-monitoring/flexible-inclinometer) and [SCIS-IPI-03 In-Place Inclinometer](/products/deformation-monitoring/in-place-inclinometer).
- Try our free, open-source browser tool: [SoilCreate Inclinometer CSV Plotter](/tools/inclinometer-csv-plotter/).
- Want controller firmware/Android app source access or an OEM/ODM technical discussion? [Contact our engineering team directly](/quote).
