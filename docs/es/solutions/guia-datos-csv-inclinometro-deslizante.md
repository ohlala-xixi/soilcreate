---
layout: seo-article
lang: es-ES
title: "Guía de Datos CSV del Inclinómetro Deslizante: Cómo Interpretar A0/A180, Checksum, Profile, ProfileK y N_Profile"
searchTitle: "Guía de datos CSV del inclinómetro deslizante | SCIS-SI-01"
description: "Referencia columna por columna para leer el archivo CSV bruto del inclinómetro deslizante Bluetooth SoilCreate (SCIS-SI-01-A / SCIS-SI-01-B): A0+A180, Profile, ProfileK y N_Profile (2×). Incluye PDF gratuito de 1 página."
answerFirst: "Cada archivo CSV bruto exportado desde un inclinómetro deslizante Bluetooth SoilCreate (SCIS-SI-01-A / SCIS-SI-01-B) incluye secciones paralelas para el eje A (A0/A180) y el eje B (B0/B180): (A0 − A180) / 2 entrega el desplazamiento elemental corregido por cada 0.5 m de distancia entre ruedas, A0 + A180 es el checksum de control de calidad, Profile acumula desde el fondo fijo, ProfileK acumula desde la boca fija y N_Profile aplica el factor exacto 2× cuando la campaña se ejecuta a pasos de 1.0 m."
category: "Guías de productos"
categoryId: "product-guides"
primaryKeyword: "datos CSV inclinómetro deslizante"
readingTime: "5 min"
published: "2026-12-31"
updated: "2026-12-31"
image: "/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg"
imageAlt: "Inclinómetro deslizante Bluetooth SoilCreate SCIS-SI-01 con carrete para exportación de datos CSV en sondeos"
head:
  - - meta
    - name: keywords
      content: "datos CSV inclinómetro deslizante, columnas CSV inclinómetro, A0 A180 Profile ProfileK N_Profile, checksum inclinómetro, SCIS-SI-01-A, SCIS-SI-01-B, inclinómetro portátil Bluetooth"
takeaways:
  - "Descargue directamente la hoja de referencia rápida en PDF de 1 página (en inglés), sin registro ni formularios."
  - "Revise primero la columna de checksum A0+A180 (y B0+B180): un valor prácticamente constante valida la campaña; los picos bruscos alertan de un error puntual a esa profundidad."
  - "Use Profile cuando el fondo del sondeo está empotrado en estrato firme; use ProfileK solo cuando el fondo puede moverse y la boca del tubo se controla con estación total o GNSS."
  - "Ajuste la columna acumulada al paso de extracción: use Profile para pasos de 0.5 m (igual a la base de ruedas de 0.5 m) y N_Profile (2 × Profile) para pasos de 1.0 m."
  - "Un único Profile muestra solo la forma inicial de la tubería; el movimiento real del terreno se obtiene restando la lectura base (Profile actual − Profile inicial)."
relatedProducts:
  - title: "Inclinómetro Deslizante Portátil (SCIS-SI-01-A / SCIS-SI-01-B)"
    href: "/es/products/deformation-monitoring/sliding-inclinometer"
    summary: "Sistema inclinómétrico Bluetooth de 7.5 kg para campañas manuales con un solo técnico, exportación directa CSV A0/A180 y precisión ±1.5 mm / 30 m."
    image: "/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg"
    imageAlt: "Inclinómetro deslizante portátil SCIS-SI-01"
  - title: "Inclinómetro Fijo (SCIS-IPI-03)"
    href: "/es/products/deformation-monitoring/in-place-inclinometer"
    summary: "Cadena automatizada RS-485 para monitoreo continuo 24/7 de desplazamientos horizontales profundos."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg"
    imageAlt: "Inclinómetro fijo SCIS-IPI-03"
relatedArticles:
  - title: "Analizador Gratuito de Datos de Inclinómetro Deslizante (CSV y XLSX): Checksum, Sesgo R² y Multicampaña"
    href: "/es/solutions/analizador-gratuito-datos-inclinometro-deslizante-csv-xlsx"
  - title: "Guía Práctica de Inclinómetro Portátil Deslizante: Lecturas A0/A180, Checksum y Control de Errores"
    href: "/es/solutions/guia-practica-inclinometro-portatil-deslizante-a0-a180"
  - title: "Integración de Inclinómetros RS485: Decodifique Una Respuesta Antes de Conectar el Sistema"
    href: "/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros"
  - title: "Inclinómetro Manual vs Automatizado: Cómo Elegir para su Proyecto"
    href: "/es/solutions/inclinometro-manual-vs-automatizado"
faqs:
  - question: "¿Por qué N_Profile es exactamente igual a 2 × Profile en el CSV exportado?"
    answer: "La sonda SCIS-SI-01 tiene una distancia entre ruedas (wheelbase) de 0.5 m, por lo que cada lectura (A0 − A180) / 2 corresponde a un intervalo de 0.5 m. Si la campaña se realiza con pasos de 1.0 m (por ejemplo, 40 estaciones en un sondeo de 40 m), cada paso duplica la base de la sonda y debe emplearse N_Profile. Si se mide cada 0.5 m (40 estaciones en 20 m), se utiliza Profile directamente."
  - question: "¿Cuándo conviene usar ProfileK en lugar de Profile?"
    answer: "Utilice Profile (fondo fijo) en sondeos estándar empotrados en roca o suelo competente por debajo de la superficie de falla. Utilice ProfileK (boca fija) únicamente cuando el fondo del sondeo no alcanza un estrato estable y el desplazamiento de la boca se mide de forma independiente con estación total o GNSS."
  - question: "¿La columna Profile de una sola campaña representa el desplazamiento del terreno?"
    answer: "No. El Profile de una campaña individual muestra únicamente la geometría inicial de instalación de la tubería inclinométrica. El desplazamiento horizontal real del terreno se calcula restando la campaña base en el mismo eje: Profile actual − Profile inicial."
---

Cuando un equipo geotécnico exporta los archivos brutos desde el **Inclinómetro Deslizante Bluetooth SoilCreate (`SCIS-SI-01-A` / `SCIS-SI-01-B`)**, la tabla CSV mantiene total transparencia matemática: incluye lecturas directas e invertidas, checksum de control de calidad, desplazamientos elementales y perfiles acumulados para auditar los datos directamente en Excel, Python o su propia plataforma de auscultación.

A continuación encontrará el significado exacto de cada columna y una **hoja de referencia rápida en PDF de 1 página** lista para descargar e imprimir.

> **Descarga directa de PDF (sin registro):**
> [Descargar Guía de Datos CSV del Inclinómetro Deslizante (PDF · En inglés · 1 página)](/specs/soilcreate-sliding-inclinometer-raw-csv-data-guide.pdf) · También disponible en el [Centro de descargas](/es/downloads/).

---

## Referencia de columnas del CSV bruto (Ejemplo Eje A; Eje B idéntico)

El archivo CSV exportado contiene dos bloques equivalentes: el **eje A (`A0` / `A180`)**, alineado con la dirección principal esperada de movimiento, y el **eje B (`B0` / `B180`)**, perpendicular a 90°.

| Columna | Significado | Lógica de cálculo y uso en obra |
| :--- | :--- | :--- |
| `Depth` | N.º de estación / Profundidad (`1 ~ 40`) | `1` corresponde a la boca del sondeo (parte superior) y `40` al fondo. Confirme si el paso de extracción en campo fue de **1.0 m** o **0.5 m** (ver `N_Profile`). |
| `A0` / `A180` | Lecturas brutas directa (`0°`) e invertida (`180°`) | Dos lecturas tomadas a la misma profundidad girando la sonda `180°`, para cancelar el error de cero (offset) del sensor. |
| `A0+A180` | **Checksum (Columna clave de QC)** | Las inclinaciones directa e invertida se anulan teóricamente, dejando `2 × offset de cero`. Los valores deben mantenerse **casi constantes en todo el sondeo**; los picos bruscos indican posibles errores de medición a esa profundidad. |
| `(A0-A180)/2` | Desplazamiento elemental corregido | Semidiferencia entre las lecturas de `0°` y `180°`, entregando el desplazamiento horizontal real por intervalo (típicamente en `mm` por cada `0.5 m` de distancia entre ruedas). |
| `Profile` | Perfil acumulado con **fondo fijo** | Asume el fondo (`Depth 40`) empotrado en terreno estable y suma `(A0-A180)/2` de abajo hacia arriba (coincide con el archivo `Profile (from bottom)`). Es el método más habitual en geotecnia. |
| `ProfileK` | Perfil acumulado con **boca fija** | Asume la boca fija y suma `-(A0-A180)/2` de arriba hacia abajo. Se utiliza cuando el fondo no llega a estrato firme y la boca se controla aparte (p. ej., con estación total). |
| `N_Profile` / `N_ProfileK` | Perfil acumulado **escalado 2×** | Exactamente `2 × Profile` y `2 × ProfileK` (por ejemplo, en boca eje A `708.08 = 2 × 354.04`). Como la distancia entre ruedas de la sonda es **0.5 m**, si se mide a pasos de **1.0 m** (sondeo de 40 m) debe usarse `N_Profile`; si se mide cada **0.5 m** (sondeo de 20 m, donde `1–40` es el número de estación), se usa `Profile` directamente. |

**El eje B sigue exactamente la misma lógica:** emplea las columnas `B0`, `B180`, `B0+B180` y `(B0-B180)/2`, con las mismas reglas de acumulación para `Profile`, `ProfileK`, `N_Profile` y `N_ProfileK`.

---

## Tres verificaciones clave antes de emitir informes geotécnicos

### 1. Audite `A0+A180` antes de graficar curvas
Antes de incorporar los datos al informe del proyecto, revise las columnas `A0+A180` y `B0+B180`:
- Una banda estable y plana confirma buena estabilización térmica y correcto asentamiento de las ruedas en las ranuras de la tubería.
- Un pico aislado suele indicar una rueda apoyada sobre una junta de acople o una lectura tomada antes de estabilizar la sonda. Repetir esa pasada en obra toma menos de 2 minutos y evita falsas alarmas de plano de corte.

Para diagnosticar derivas de sesgo y errores de campaña paso a paso, consulte nuestra [Guía Práctica de Lecturas A0/A180 y Checksum](/es/solutions/guia-practica-inclinometro-portatil-deslizante-a0-a180).

### 2. Evite el error de escala `2×` entre pasos de `0.5 m` y `1.0 m`
Dado que la sonda tiene una base de ruedas de **0.5 m**, cada semidiferencia `(A0-A180)/2` representa el desplazamiento en `0.5 m`:
- **Paso de 0.5 m** (estándar recomendado para máxima resolución en planos de deslizamiento): 40 estaciones = sondeo de **20 m** → usar **`Profile`**.
- **Paso de 1.0 m** (campaña rápida): 40 estaciones = sondeo de **40 m** → usar **`N_Profile`** (`2 × Profile`).

### 3. Diferencie la forma de la tubería del movimiento real del terreno
El `Profile` de una sola medición refleja **únicamente la desviación inicial de instalación de la tubería inclinométrica**, no la deformación real del talud o muro pantalla.

Para calcular el desplazamiento horizontal real del terreno a cada profundidad:

```text
Desplazamiento(z) = Profile actual(z) − Profile inicial(z)
```

Compare siempre campañas sobre el **mismo eje** (`A` contra `A`, `B` contra `B`), con el **mismo modo de referencia** (`Profile` o `ProfileK`) y el **mismo paso de lectura**.

---

## Descargue la guía y valide sus archivos CSV

- **Hoja de referencia rápida (PDF)**: [SoilCreate Sliding Inclinometer Raw CSV Data Guide (PDF · En inglés)](/specs/soilcreate-sliding-inclinometer-raw-csv-data-guide.pdf)
- **Analice sus archivos CSV y XLSX gratis en el navegador**: Arrastre sus archivos brutos al [Analizador de Datos de Inclinómetro Deslizante SoilCreate V2.0](/tools/sliding-inclinometer-analyzer/) (QC de checksum, corrección lineal `R²` y seguimiento multicampaña 100 % local), o use el [Inclinometer CSV Plotter](/tools/inclinometer-csv-plotter/).
- **Especificaciones del equipo**: Consulte el [Inclinómetro Deslizante Portátil SCIS-SI-01-A / SCIS-SI-01-B](/es/products/deformation-monitoring/sliding-inclinometer) o [contacte a nuestro equipo técnico](/es/contact).
