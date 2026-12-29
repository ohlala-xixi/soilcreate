---
layout: seo-article
lang: es-ES
title: "Caso de Campo: Monitoreo Automatizado de Asentamiento y Desplazamiento Profundo en Presa (Fase II)"
searchTitle: "Monitoreo automatizado de presas con inclinómetro flexible"
description: "Caso real en un complejo hidráulico Fase II: monitoreo continuo de asentamiento en coronación y desplazamiento horizontal profundo con inclinómetros flexibles SCIS-FI-02-H y telemetría 4G."
answerFirst: "En un proyecto hidráulico Fase II en región fría de alta montaña, SoilCreate desplegó inclinómetros flexibles modulares 3D (SCIS-FI-02 / SCIS-FI-02-H versión hidráulica reforzada) tanto en zanjas horizontales de asentamiento en coronación como en sondeos verticales profundos, conectados mediante RS-485 / Modbus RTU abierto a pasarelas 4G para operar de forma continua entre −40 °C y +60 °C desde la construcción hasta el llenado del embalse."
category: "Notas de campo"
categoryId: "solutions-field-notes"
primaryKeyword: "monitoreo de presas inclinómetro flexible"
readingTime: "6 min"
published: "2026-12-29"
updated: "2026-12-29"
image: "/images/solutions/dam-flexible-inclinometer-case/dam-project-valley-overview.jpg"
imageAlt: "Vista general del complejo hidráulico Fase II y zona de monitoreo automatizado de presa"
head:
  - - meta
    - name: keywords
      content: "monitoreo de presas inclinómetro flexible, asentamiento de presa monitoreo automatizado, desplazamiento horizontal profundo presa, SCIS-FI-02-H, auscultación hidráulica Modbus"
takeaways:
  - "Una misma plataforma modular (SCIS-FI-02 / SCIS-FI-02-H) cubre tanto el asentamiento horizontal en coronación como el desplazamiento lateral en sondeos verticales profundos."
  - "Sellado hidráulico reforzado IP68 / 5 MPa (opción 8 MPa) y rango térmico de −40 °C a +60 °C preparados para inviernos severos y alta carga de agua."
  - "Pasarelas inalámbricas 4G sobre bus RS-485 / Modbus RTU eliminan visitas manuales riesgosas durante el llenado del embalse o clima extremo."
  - "Repetibilidad de ±0,002° y estabilidad de ±0,3 mm / 30 m garantizan registros confiables durante la construcción y operación segura a largo plazo."
relatedProducts:
  - title: "Inclinómetro Flexible (SCIS-FI-02 / SCIS-FI-02-H)"
    href: "/es/products/deformation-monitoring/flexible-inclinometer"
    summary: "Matriz flexible 3D versión hidráulica reforzada con IP68 / 5–8 MPa, RS-485 Modbus RTU y operación de −40 °C a +60 °C."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "Inclinómetro flexible SCIS-FI-02"
  - title: "Inclinómetro Fijo (SCIS-IPI-03)"
    href: "/es/products/deformation-monitoring/in-place-inclinometer"
    summary: "Cadena IPI de bus RS-485 con varillas de fibra de carbono de 120 g/m y protección IP68 / 5 MPa."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "Inclinómetro fijo SCIS-IPI-03"
  - title: "Inclinómetro Deslizante Portátil (SCIS-SI-01)"
    href: "/es/products/deformation-monitoring/sliding-inclinometer"
    summary: "Sonda Bluetooth de 7,5 kg para verificaciones manuales A0/A180."
    image: "/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg"
    imageAlt: "Inclinómetro deslizante portátil SCIS-SI-01"
relatedArticles:
  - title: "Aplicaciones del inclinómetro flexible en monitoreo de riesgos geológicos"
    href: "/es/solutions/aplicaciones-inclinometro-flexible-monitoreo-deslizamientos-geotecnicos"
    category: "Aplicaciones de monitoreo"
    summary: "Cómo detectar superficies de corte profundas y activar alertas tempranas en taludes y presas."
  - title: "Controlador de inclinómetro flexible de código abierto (ESP32-S3 y Modbus)"
    href: "/es/solutions/controlador-inclinometro-flexible-codigo-abierto-esp32-modbus"
    category: "Automatización"
    summary: "Arquitectura transparente RS-485 / Modbus RTU y pasarelas solares de ultrabajo consumo."
  - title: "Integración de inclinómetros RS485: decodifique una respuesta primero"
    href: "/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros"
    category: "Automatización"
    summary: "Lista de verificación para integrar sensores RS-485 en registradores y plataformas SCADA."
faqs:
  - question: "¿Puede el mismo inclinómetro flexible medir asentamiento horizontal y desplazamiento vertical en una presa?"
    answer: "Sí. Al medir orientación 3D completa (0–360°) en segmentos modulares de 0,3 / 0,5 / 1 m, SCIS-FI-02 se instala horizontalmente dentro de conductos en la coronación para perfiles continuos de asentamiento y verticalmente en sondeos profundos para desplazamiento lateral del cuerpo de la presa."
  - question: "¿Cómo resiste SCIS-FI-02-H la alta presión hidrostática y el frío extremo?"
    answer: "La versión hidráulica reforzada SCIS-FI-02-H emplea acero inoxidable resistente a la corrosión, sellado IP68 / 5 MPa de serie (opción 8 MPa para embalses profundos), ensayos EMC y operación probada de −40 °C a +60 °C."
  - question: "¿Cómo se recopilan los datos sin depender de campañas manuales en la coronación?"
    answer: "Hasta 128 segmentos operan sobre un único cable RS-485 Modbus RTU con AutoID conectado a una pasarela 4G compacta con carga continua a la nube y respaldo local en CSV."
---

## Contexto del proyecto: auscultación continua desde la construcción hasta la operación

Las presas de materiales sueltos y complejos hidráulicos en valles fríos experimentan ajustes estructurales continuos durante la construcción Fase II, el primer llenado del embalse y los ciclos térmicos estacionales. Depender únicamente de lecturas manuales periódicas deja ventanas ciegas justo cuando los cambios de nivel de agua o el invierno impiden el acceso a la coronación.

En este **complejo hidráulico Fase II**, el equipo de ingeniería necesitaba una red automatizada capaz de vigilar simultáneamente el **asentamiento en coronación** y el **desplazamiento horizontal profundo** dentro del cuerpo de la presa.

![Vista panorámica del valle del proyecto hidráulico Fase II y estación de monitoreo](/images/solutions/dam-flexible-inclinometer-case/dam-project-valley-overview.jpg)

## Arquitectura de instrumentación: una sola plataforma para perfiles horizontales y verticales

SoilCreate suministró su [inclinómetro flexible modular 3D (SCIS-FI-02 / SCIS-FI-02-H versión hidráulica reforzada)](/es/products/deformation-monitoring/flexible-inclinometer) integrado con pasarelas inalámbricas **4G / RS-485 Modbus RTU**:

| Alcance del monitoreo | Geometría de instalación | Capacidad clave de SCIS-FI-02 / SCIS-FI-02-H |
|---|---|---|
| **Asentamiento en coronación** | Conducto protector horizontal anclado en zanja de hormigón | Perfil continuo 3D (`±0,002°` de repetibilidad y `±0,3 mm / 30 m` de estabilidad) sin nivelaciones manuales |
| **Desplazamiento horizontal profundo** | Sondeos verticales profundos a través del cuerpo y cimentación | Seguimiento 3D con corrección de torsión `<0,5°` y sellado **IP68 / 5 MPa** (opción `8 MPa`) |
| **Durabilidad en clima frío** | Valle de montaña (`−40 °C a +60 °C`) | Acero inoxidable anticorrosivo, pruebas HAST y compatibilidad electromagnética EMC |
| **Telemetría automatizada** | Bus único RS-485 Modbus RTU (hasta 128 nodos, AutoID) + pasarela 4G | Carga desatendida 24/7, alertas por umbral y respaldo local CSV |

![Estaciones escalonadas de monitoreo sobre el talud de la presa](/images/solutions/dam-flexible-inclinometer-case/dam-slope-monitoring-stations.jpg)

## Instalación y puesta en marcha en obra

### 1. Fijación del conducto horizontal en la zanja de coronación
Los ingenieros alinearon y sujetaron los conductos protectores amarillos dentro de la zanja de hormigón en coronación para asegurar un acoplamiento firme entre la estructura de la presa y la matriz flexible horizontal antes del cierre de losa.

![Ingeniero fijando el conducto horizontal del inclinómetro dentro de la zanja de coronación](/images/solutions/dam-flexible-inclinometer-case/dam-horizontal-conduit-installation.jpg)

### 2. Ensamblaje modular y ajuste de referencia en sitio
Gracias a los segmentos modulares de acero inoxidable ensamblables en campo, el equipo completó la unión de tramos, la alineación del eje de referencia y la fijación mecánica directamente en boca de zanja/sondeo, sin depender de longitudes fijas de fábrica.

![Técnico ensamblando el cabezal de acero inoxidable del inclinómetro flexible en obra](/images/solutions/dam-flexible-inclinometer-case/dam-flexible-inclinometer-assembly.jpg)

### 3. Comisionado en vivo de la pasarela 4G / RS-485
Antes de sellar la zanja, los técnicos conectaron el bus RS-485 a la pasarela inalámbrica **4G** para verificar el reconocimiento automático AutoID, las lecturas base triaxiales en vivo y la transmisión estable hacia la plataforma de monitoreo.

![Pasarela inalámbrica 4G en pruebas de comisionado RS-485 en la coronación de la presa](/images/solutions/dam-flexible-inclinometer-case/dam-4g-gateway-field-commissioning.jpg)

## Valor entregado para la seguridad de la presa

Al sustituir campañas aisladas por curvas continuas 3D automatizadas, el propietario dispone de un historial ininterrumpido durante la construcción, el llenado y la operación a largo plazo.

Explore más [casos de monitoreo de presas y agua](/es/cases/water-dam), descargue los [protocolos abiertos RS-485 / Modbus RTU](/es/downloads/) o [solicite una propuesta técnica para su presa o depósito de relaves](/es/contact).
