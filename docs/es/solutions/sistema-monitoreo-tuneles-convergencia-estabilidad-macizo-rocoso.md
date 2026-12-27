---
layout: seo-article
lang: es-ES
title: "Sistema de Monitoreo de Túneles: Convergencia, Asentamiento de Clave y Estabilidad del Macizo Rocoso"
searchTitle: "Monitoreo de túneles, convergencia y asentamiento"
description: "Elija instrumentos para medir la convergencia del túnel, el asentamiento de la clave, el movimiento del terreno y las cargas de sostenimiento durante la excavación."
answerFirst: "Un sistema de monitoreo de túneles integra convergencia del revestimiento, asentamiento de clave, desplazamiento del terreno circundante, esfuerzos en sostenimiento y presión de agua en una sola línea de tiempo vinculada al avance del frente."
category: "Aplicaciones de monitoreo"
categoryId: "monitoring-applications"
primaryKeyword: "sistema de monitoreo de túneles"
readingTime: "7 min"
published: "2026-11-28"
updated: "2026-11-28"
image: "/images/case/rail-transit/rail-transit-hero.jpg"
imageAlt: "Túnel ferroviario subterráneo monitoreado para convergencia de revestimiento, asentamiento y estabilidad del macizo"
head:
  - - meta
    - name: keywords
      content: "sistema de monitoreo de túneles, monitoreo de convergencia de túneles, instrumentación de túneles, asentamiento de clave, flexible array túnel, inclinómetro fijo túnel"
takeaways:
  - "La deformación del túnel evoluciona con mayor rapidez entre 1 y 3 diámetros del frente de excavación."
  - "Las matrices flexibles en anillo (SCIS-FI-02) miden la convergencia continua incluso cuando maquinaria o tráfico bloquean la visibilidad óptica."
  - "Los inclinómetros fijos (SCIS-IPI-03) en portales, pozos y sondeos superficiales revelan relajación del terreno antes de que aparezcan fisuras."
  - "Relacione siempre las curvas de desplazamiento con la distancia al frente, instalación de sostenimiento y presión de agua."
  - "Verifique almacenamiento local ante caídas de red e integración RS-485 / Modbus RTU con el SCADA del túnel."
relatedProducts:
  - title: "Inclinómetro Flexible (SCIS-FI-02)"
    href: "/es/products/deformation-monitoring/flexible-inclinometer"
    summary: "Convergencia en anillo de túneles y perfiles 3D en sondeos verticales u horizontales."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "SCIS-FI-02 para convergencia de túneles"
  - title: "Inclinómetro Fijo (SCIS-IPI-03)"
    href: "/es/products/deformation-monitoring/in-place-inclinometer"
    summary: "Cadenas automatizadas en sondeos para portales, pozos y estructuras adyacentes."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "SCIS-IPI-03 para portales de túnel"
  - title: "Inclinómetro Deslizante Portátil (Serie SCIS)"
    href: "/es/products/deformation-monitoring/sliding-inclinometer"
    summary: "Verificación periódica A0/A180 en sondeos perimetrales."
    image: "/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg"
    imageAlt: "Inclinómetro deslizante portátil"
relatedArticles:
  - title: "Inclinómetro flexible vs inclinómetro tradicional"
    href: "/es/solutions/inclinometro-flexible-vs-inclinometro-tradicional"
    category: "Guías de productos"
    summary: "Por qué el matriz flexible en anillo complementa a las sondas rígidas en geometrías curvas."
  - title: "Integración de inclinómetros RS485: decodifique una respuesta primero"
    href: "/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros"
    category: "Automatización"
    summary: "Valide mapas Modbus RTU y registros antes de conectar sensores al SCADA del túnel."
  - title: "Sistema de monitoreo de taludes: desplazamiento, lluvia y agua subterránea"
    href: "/es/solutions/sistema-monitoreo-taludes-desplazamiento-lluvia-agua-subterranea"
    category: "Aplicaciones de monitoreo"
    summary: "Control de estabilidad en portales de túnel y laderas adyacentes."
  - title: "Monitoreo de excavación profunda con IPI en la Estación Huajiachi"
    href: "/es/solutions/deep-excavation-monitoring-huajiachi-station-es"
    category: "Notas de campo"
    summary: "Experiencia de monitoreo automatizado con IPI en obras subterráneas de metro."
faqs:
  - question: "¿Qué parámetros son prioritarios durante la excavación de un túnel?"
    answer: "Convergencia del revestimiento, asentamiento de clave, desplazamiento del terreno circundante en sondeos, esfuerzo del sostenimiento, presión de agua intersticial y asentamiento superficial en túneles urbanos."
  - question: "¿Cómo monitorear convergencia cuando no hay línea de vista para estación total?"
    answer: "Cuando equipos de tuneladora, conductos de ventilación o tráfico bloquean los prismas ópticos, un inclinómetro flexible (SCIS-FI-02) instalado en anillo sobre el revestimiento proporciona convergencia automática continua."
  - question: "¿Cuándo instalar inclinómetros en sondeos desde la superficie sobre un túnel?"
    answer: "En túneles urbanos someros, portales, galerías transversales, zonas cercanas a cimentaciones existentes y tramos de suelo blando para detectar relajación lateral del terreno antes de daños en superficie."
  - question: "¿Pueden integrarse estos sensores al SCADA de un túnel en operación?"
    answer: "Sí. Los sensores con interfaz documentada RS-485 / Modbus RTU pueden conectarse a registradores o plataformas SCADA verificando previamente el mapa de registros, orden de bytes y códigos de estado."
---

Consulte los [casos de monitoreo de convergencia de túneles](/es/cases/tunnel-convergence) para comparar el perfil del revestimiento con la distancia medida entre dos puntos. Si el trazado sigue un arco, revise las opciones del [inclinómetro flexible](/es/products/deformation-monitoring/flexible-inclinometer).

## Qué mide un sistema integral de monitoreo de túneles

La excavación redistribuye de inmediato las tensiones del macizo. Medir únicamente la convergencia interna indica cuánto se cerró la sección, pero no revela si el origen es aflojamiento superficial, deformación profunda detrás del revestimiento o aumento de presión de agua.

| Zona del túnel / riesgo | Magnitud física | Instrumentación típica | Decisión de ingeniería |
| --- | --- | --- | --- |
| **Sección interna del túnel** | Convergencia y ovalización | [inclinómetro flexible en anillo (SCIS-FI-02)](/es/products/deformation-monitoring/flexible-inclinometer), estación total | Verificar si la deformación se estabiliza tras cerrar el anillo de sostenimiento |
| **Clave y plataforma de vía** | Asentamiento longitudinal y diferencial | Nivel hidrostático, nivelación óptica, clinómetros | Controlar tolerancias geométricas de vía y juntas de dovelas |
| **Terreno circundante, portales y pozos** | Desplazamiento lateral profundo | [Inclinómetro fijo (SCIS-IPI-03)](/es/products/deformation-monitoring/in-place-inclinometer) o [SCIS-FI-02](/es/products/deformation-monitoring/flexible-inclinometer) vertical | Medir la extensión de la zona de relajación hacia edificios o laderas |
| **Sostenimiento y agua** | Deformación de hormigón, carga en pernos, presión de poros | Sensores de cuerda vibrante y piezómetros | Confirmar reserva estructural y drenaje tras el revestimiento |

![Instalación en anillo de un inclinómetro flexible alrededor de una sección de túnel para monitoreo de convergencia](/images/products/flexible-inclinometer/flexible-inclinometer-convergence-monitoring.svg)

*La instalación circunferencial del inclinómetro flexible registra la convergencia del revestimiento sin depender de líneas de vista ópticas.*

## Excavación frente a operación: dos regímenes distintos

- **Durante la excavación (NATM, perforación y voladura o TBM)**: Entre 1 y 3 diámetros detrás del frente las velocidades de deformación son máximas. El muestreo automatizado continuo con [SCIS-FI-02](/es/products/deformation-monitoring/flexible-inclinometer) e [IPI SCIS-IPI-03](/es/products/deformation-monitoring/in-place-inclinometer) evita puntos ciegos cuando la maquinaria bloquea prismas.
- **Durante la operación ferroviaria o vial**: Las ventanas de acceso manual se limitan a horas nocturnas breves. Las cadenas digitales RS-485 y sensores de asentamiento operan dentro de gálibos estrechos con almacenamiento local ante cortes de comunicación.

## Selección de instrumentos y fiabilidad de datos en túneles

1. **Geometría curva de convergencia**: Use [SCIS-FI-02](/es/products/deformation-monitoring/flexible-inclinometer) en configuración anular.
2. **Sondeos verticales en portales, pozos o edificios cercanos**: Use [SCIS-IPI-03](/es/products/deformation-monitoring/in-place-inclinometer) en tubería ranurada para alta resolución, o inclinómetro flexible si se esperan grandes desplazamientos.
3. **Integración con SCADA y memoria local**: Valide el protocolo Modbus RTU con nuestra [guía de integración RS-485](/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros) y grafique siempre los datos respecto al **kilometraje y distancia al frente de excavación**.

¿Planifica instrumentar un túnel o portal? [Comparta el diámetro, recubrimiento y requisitos de integración](/es/contact) para preparar una propuesta técnica SCIS-FI-02 / SCIS-IPI-03.

<h2 class="sc-article-orange-heading">FAQ</h2>

### 1. ¿Qué parámetros son prioritarios durante la excavación de un túnel?

Convergencia del revestimiento, asentamiento de clave, desplazamiento del terreno circundante en sondeos, esfuerzo del sostenimiento, presión de agua intersticial y asentamiento superficial en túneles urbanos.

### 2. ¿Cómo monitorear convergencia cuando no hay línea de vista para estación total?

Cuando equipos de tuneladora, conductos de ventilación o tráfico bloquean los prismas ópticos, un inclinómetro flexible (SCIS-FI-02) instalado en anillo sobre el revestimiento proporciona convergencia automática continua.

### 3. ¿Cuándo instalar inclinómetros en sondeos desde la superficie sobre un túnel?

En túneles urbanos someros, portales, galerías transversales, zonas cercanas a cimentaciones existentes y tramos de suelo blando para detectar relajación lateral del terreno antes de daños en superficie.

### 4. ¿Pueden integrarse estos sensores al SCADA de un túnel en operación?

Sí. Los sensores con interfaz documentada RS-485 / Modbus RTU pueden conectarse a registradores o plataformas SCADA verificando previamente el mapa de registros, orden de bytes y códigos de estado.
