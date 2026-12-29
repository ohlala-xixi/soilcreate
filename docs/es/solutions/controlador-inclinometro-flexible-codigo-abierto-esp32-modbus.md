---
layout: seo-article
lang: es-ES
title: "Controlador de Inclinómetro Flexible de Código Abierto: Firmware ESP32-S3, Modbus RTU y App Android"
searchTitle: "Controlador de inclinómetro de código abierto (ESP32-S3 y Modbus)"
description: "SoilCreate libera la capa de adquisición de su inclinómetro flexible SCIS-FI-02: firmware CircuitPython en ESP32-S3 (~10 μA en reposo, 2–4 canales RS-485, MQTT) y App Android en Kotlin."
answerFirst: "SoilCreate ha publicado en código abierto la arquitectura completa del controlador de adquisición de su inclinómetro flexible modular (SCIS-FI-02): firmware CircuitPython en ESP32-S3 (2–4 canales RS-485 de hasta 128 sensores por canal, protocolo abierto V2026 + Modbus RTU nativo, conmutación 4G/WiFi/Ethernet/USB, JSON segmentado por MQTT y consumo en reposo de ~10 μA) junto con la App Android de configuración en Kotlin + Jetpack Compose, eliminando las cajas negras en auscultación geotécnica."
category: "Automatización"
categoryId: "system-integration"
primaryKeyword: "controlador inclinómetro código abierto Modbus"
readingTime: "6 min"
published: "2026-12-29"
updated: "2026-12-29"
image: "/images/solutions/open-source-inclinometer-controller/open-source-controller-stack.png"
imageAlt: "Arquitectura de código abierto del controlador de inclinómetro flexible SoilCreate: firmware ESP32-S3 y App Android Kotlin"
head:
  - - meta
    - name: keywords
      content: "controlador inclinómetro código abierto, datalogger ESP32-S3 RS485 Modbus, inclinómetro flexible Modbus RTU, auscultación geotécnica protocolo abierto, SCIS-FI-02"
takeaways:
  - "Sin cajas negras ni dependencia de software propietario: protocolo V2026 documentado, Modbus RTU nativo, firmware en GitHub y código de la App Android."
  - "Firmware CircuitPython en ESP32-S3 con 2–4 canales RS-485 (hasta 128 sensores/canal), respaldo 4G/WiFi/Ethernet/USB, MQTT para señal débil y sueño profundo de ~10 μA."
  - "App Android en Kotlin + Jetpack Compose para descubrimiento BLE, escaneo completo de bus, asignación de direcciones Modbus y lectura triaxial en vivo."
  - "En licitaciones y pruebas FAT/SAT, ofrecer 'protocolo abierto y código auditable' brinda soberanía total de los datos."
relatedProducts:
  - title: "Inclinómetro Flexible (SCIS-FI-02)"
    href: "/es/products/deformation-monitoring/flexible-inclinometer"
    summary: "Matriz flexible 3D con repetibilidad de ±0,002°, bus RS-485 / Modbus RTU abierto y más de 3.000 m en stock."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "Inclinómetro flexible SCIS-FI-02"
  - title: "Inclinómetro Fijo (SCIS-IPI-03)"
    href: "/es/products/deformation-monitoring/in-place-inclinometer"
    summary: "Cadena IPI de bus único RS-485 con varillas de fibra de carbono de 120 g/m y protección IP68 / 5 MPa."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "Inclinómetro fijo SCIS-IPI-03"
  - title: "Inclinómetro Deslizante Portátil (SCIS-SI-01)"
    href: "/es/products/deformation-monitoring/sliding-inclinometer"
    summary: "Sonda Bluetooth ligera (7,5 kg) para campañas manuales A0/A180 y verificación de línea base."
    image: "/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg"
    imageAlt: "Inclinómetro deslizante portátil SCIS-SI-01"
relatedArticles:
  - title: "Integración de inclinómetros RS485: decodifique una respuesta primero"
    href: "/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros"
    category: "Automatización"
    summary: "Verifique mapas de registros Modbus RTU, orden de bytes y compatibilidad con registradores de terceros."
  - title: "Pruebas de aceptación IPI (FAT/SAT): qué acordar antes del envío"
    href: "/es/solutions/pruebas-aceptacion-ipi-fat-sat-antes-envio"
    category: "Compras técnicas"
    summary: "Acuerde registros de calibración, documentación de protocolos y entregables auditables."
  - title: "Inclinómetro flexible vs inclinómetro tradicional"
    href: "/es/solutions/inclinometro-flexible-vs-inclinometro-tradicional"
    category: "Guías de productos"
    summary: "Compare matrices flexibles 3D, cadenas IPI y sondas manuales por geometría y costo de ciclo de vida."
faqs:
  - question: "¿Qué componentes del sistema de inclinómetros SoilCreate son de código abierto?"
    answer: "Abrimos la capa completa de adquisición de datos: la especificación del protocolo V2026, los mapas de registros Modbus RTU en PDF, el firmware embebido en CircuitPython sobre ESP32-S3 (publicado en GitHub) y la App Android de configuración en Kotlin + Jetpack Compose."
  - question: "¿Cuántos segmentos de inclinómetro flexible puede leer un solo controlador ESP32-S3?"
    answer: "El controlador admite de 2 a 4 canales RS-485 independientes, con hasta 128 segmentos MEMS direccionables por cada canal."
  - question: "¿Es apto para taludes remotos alimentados por energía solar?"
    answer: "Sí. El consumo en sueño profundo baja hasta aproximadamente 10 μA, y en zonas de señal celular inestable utiliza conmutación automática 4G/WiFi/Ethernet/USB, fragmentación JSON sobre MQTT y respaldo local diario/mensual en CSV."
  - question: "¿Puedo conectar los inclinómetros directamente a mi propio PLC o registrador de terceros?"
    answer: "Sí. Tanto SCIS-FI-02 como SCIS-IPI-03 hablan Modbus RTU nativo sobre RS-485, por lo que pueden integrarse directamente con cualquier PLC, SCADA o datalogger industrial sin licencias recurrentes."
---

## Rompiendo la "caja negra" en la auscultación geotécnica

Durante décadas, el monitoreo automatizado del subsuelo obligó a contratistas e integradores a aceptar un modelo cerrado: comprar sensores de precisión junto con registradores propietarios y licencias de software cautivas.

En SoilCreate creemos que la verdadera confianza técnica consiste en poner el código de adquisición a disposición de los ingenieros que dependen de esos datos. Por ello abrimos la capa de adquisición de nuestro [inclinómetro flexible modular SCIS-FI-02](/es/products/deformation-monitoring/flexible-inclinometer):

- **Protocolo privado V2026** — completamente documentado
- **Modbus RTU nativo sobre RS-485** — compatible con toda nuestra línea automatizada
- **Firmware embebido (CircuitPython en ESP32-S3)** — código fuente legible y auditable
- **App Android de campo (Kotlin + Jetpack Compose)** — configuración sin cables por Bluetooth BLE

![Arquitectura de código abierto del controlador de inclinómetro flexible SoilCreate](/images/solutions/open-source-inclinometer-controller/open-source-controller-stack.png)

## 1. Firmware embebido: CircuitPython en ESP32-S3

Construido con una arquitectura síncrona clara y fácil de auditar sobre **ESP32-S3**, el firmware cubre los retos reales de campo:

| Capacidad del firmware | Especificación técnica | Ventaja en obra |
|---|---|---|
| **RS-485 multicanal** | **2–4 canales RS-485**, hasta **128 sensores por canal** | Atiende sondeos profundos o varias cadenas desde una sola caja compacta. |
| **Doble protocolo** | **Protocolo abierto V2026 + Modbus RTU nativo** | Integración directa con herramientas SoilCreate o cualquier SCADA/PLC. |
| **Conectividad multi-red** | **4G / WiFi / Ethernet / USB** con selección prioritaria automática | Garantiza continuidad en obras urbanas y taludes remotos. |
| **MQTT para señal débil** | Fragmentación automática de paquetes JSON | Evita pérdida de tramas en redes celulares inestables de montaña. |
| **Consumo ultrabajo** | Sueño profundo de **~10 μA** | Reduce drásticamente el tamaño de paneles solares y baterías. |
| **Configuración por BLE** | Ajuste completo desde el teléfono móvil | Sin portátil ni adaptadores serie en el borde del talud. |
| **Respaldo local CSV** | Rotación automática diaria y mensual de archivos | Recuperación íntegra de datos crudos ante cortes prolongados de red. |

## 2. App Android de configuración (Kotlin + Jetpack Compose)

Los técnicos de campo pueden comisionar toda la estación desde el móvil:

- **Descubrimiento automático BLE:** detecta y enlaza los controladores cercanos al instante.
- **Gestión completa del bus:** escaneo total A4, cambio de dirección, escritura de modelo y asignación de ID Modbus.
- **Lectura triaxial en tiempo real:** verifica los 3 ejes de inclinación antes de sellar el pozo.
- **Control del equipo:** parámetros de red, intervalo de muestreo y programación de modo de reposo.

## 3. ¿Por qué liberar la capa de adquisición?

![Arquitectura de monitoreo de 5 capas con capa de adquisición de código abierto](/images/solutions/open-source-inclinometer-controller/open-source-architecture-overview.png)

- **Para integradores de sistemas:** adiós al bloqueo de proveedor único. Puede revisar toda la cadena de datos y adaptarla a su plataforma SCADA, BIM o gemelo digital.
- **Para licitaciones y propietarios:** presentar *"protocolo transparente y código auditable"* en entregas FAT/SAT devuelve la soberanía del dato al cliente.
- **Para desarrolladores IoT industrial:** referencia real en producción de RS-485 multicanal, conmutación 4G/WiFi, fragmentación MQTT y aprovisionamiento BLE.

## Descargue los protocolos y revise el repositorio ahora mismo

Sin formularios ni registro obligatorio:

- **Repositorio de firmware en GitHub:** [Ver `soilcreate-controller` en GitHub](https://github.com/ohlala-xixi/soilcreate-controller)
- **Protocolo Modbus RTU (PDF, 4 páginas):** [Descargar Protocolo Modbus RTU (PDF)](/specs/soilcreate-inclinometer-modbus-rtu-protocol.pdf)
- **Protocolo RS-485 (PDF, 4 páginas):** [Descargar Protocolo RS-485 (PDF)](/specs/soilcreate-inclinometer-rs485-proprietary-protocol.pdf)
- **Centro de descargas completo:** [Manuales y fichas técnicas SoilCreate](/es/downloads/)

También puede explorar el [inclinómetro flexible SCIS-FI-02](/es/products/deformation-monitoring/flexible-inclinometer), el [inclinómetro fijo SCIS-IPI-03](/es/products/deformation-monitoring/in-place-inclinometer), nuestra herramienta gratuita [Inclinometer CSV Plotter](/tools/inclinometer-csv-plotter/) o [contactar directamente con nuestro equipo técnico](/es/contact).
