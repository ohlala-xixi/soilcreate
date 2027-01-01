---
layout: seo-article
lang: es-ES
title: "Analizador Gratuito de Datos de Inclinómetro Deslizante (CSV y XLSX): Control de Checksum, Corrección de Sesgo y Monitoreo Multicampaña"
searchTitle: "Analizador gratuito de inclinómetro deslizante | CSV y XLSX"
description: "Analice archivos brutos .CSV y .XLSX de inclinómetros deslizantes 100 % en su navegador: control de checksum A0+A180, corrección lineal de rotación (SLOPE y R²) y evolución multicampaña según ISO 18674-3 y ASTM D6230."
answerFirst: "El Analizador de Datos de Inclinómetro Deslizante SoilCreate V2.0 es una herramienta gratuita que funciona 100 % en su navegador y procesa archivos brutos .CSV y .XLSX sin subir datos a ningún servidor. Arrastre 1 archivo para control de calidad A0+A180, 2 archivos para diagnóstico lineal de sesgo (SLOPE y R²) o de 3 a 30+ archivos para seguimiento multicampaña de superficies de falla, límites de alarma personalizados y exportación CSV/PDF."
category: "Guías de productos"
categoryId: "product-guides"
primaryKeyword: "analizador gratuito datos inclinómetro deslizante"
readingTime: "5 min"
published: "2027-01-02"
updated: "2027-01-02"
image: "/images/tools/sliding-inclinometer-analyzer-preview.jpg"
imageAlt: "Analizador de Datos de Inclinómetro Deslizante SoilCreate V2.0 mostrando diagnóstico lineal R² y perfiles verticales de sondeo"
head:
  - - meta
    - name: keywords
      content: "analizador gratuito inclinómetro deslizante, software análisis datos inclinómetro, inclinómetro CSV XLSX, checksum A0 A180, corrección sesgo inclinómetro R2, ISO 18674-3, ASTM D6230, SCIS-SI-01"
takeaways:
  - "Herramienta 100 % local en el navegador: procesa .CSV y .XLSX sin subir archivos de obra a la nube y sin registro."
  - "Compatible con lecturas brutas pareadas A0/A180 y B0/B180 de los inclinómetros deslizantes SCIS-SI-01-A / SCIS-SI-01-B."
  - "Modo de 1 campaña: perfil vertical del sondeo, marcado en rojo de valores atípicos de checksum y conversión 0.5 m / 1.0 m (2× N_Profile)."
  - "Modo de 2 campañas (Módulos 1–3): calcula pendiente lineal k y R² para aislar sesgo sistemático de rotación, advirtiendo nunca forzar corrección lineal en deformaciones no lineales reales."
  - "Modo multicampaña (3–30+ campañas): superposición de curvas de desplazamiento, serie temporal por profundidad, umbrales de alarma editables y exportación directa a CSV o PDF."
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
  - title: "Guía de Datos CSV del Inclinómetro Deslizante: A0/A180, Checksum, Profile, ProfileK y N_Profile"
    href: "/es/solutions/guia-datos-csv-inclinometro-deslizante"
  - title: "Guía Práctica de Inclinómetro Portátil Deslizante: Lecturas A0/A180, Checksum y Control de Errores"
    href: "/es/solutions/guia-practica-inclinometro-portatil-deslizante-a0-a180"
  - title: "Inclinómetro Manual vs Automatizado: Cómo Elegir para su Proyecto"
    href: "/es/solutions/inclinometro-manual-vs-automatizado"
faqs:
  - question: "¿Mis archivos CSV o Excel se suben a algún servidor externo?"
    answer: "No. El Analizador de Datos de Inclinómetro Deslizante SoilCreate V2.0 procesa tanto archivos .csv como .xlsx 100 % de forma local en su navegador. Sus datos geotécnicos nunca salen de su equipo."
  - question: "¿Cuándo conviene aplicar la corrección lineal de sesgo y cuándo NO?"
    answer: "La corrección lineal se aplica únicamente cuando la diferencia entre dos campañas forma una recta clara (R² ≥ 0.90) originada por sesgo sistemático de la sonda (desgaste de ruedas guía, cambio de sonda o recalibración del cero) y la boca del tubo está verificada. Si R² es bajo (< 0.75) o existe vuelco real en voladizo, nunca debe forzarse la corrección lineal."
  - question: "¿Admite pasos de lectura de 0.5 m y 1.0 m?"
    answer: "Sí. La distancia estándar entre ruedas de la sonda SCIS-SI-01 es de 0.5 m. Puede mantener el modo 0.5 m (Profile) o cambiar en un clic a 1.0 m (2× N_Profile) en la barra superior."
---

Procesar campañas manuales de inclinometría en sondeos no debería exigir fórmulas frágiles en Excel ni licencias cerradas. El **Analizador de Datos de Inclinómetro Deslizante SoilCreate V2.0** se ejecuta **100 % localmente en su navegador**, lee archivos nativos `.csv` y `.xlsx` de las sondas `SCIS-SI-01-A / SCIS-SI-01-B` y ofrece control de calidad transparente y graficado multicampaña al instante.

> **Abrir la herramienta gratuita (sin registro ni subida de archivos):**
> [Abrir SoilCreate Sliding Inclinometer Data Analyzer V2.0 →](/tools/sliding-inclinometer-analyzer/)

---

## Video demostrativo de 75 segundos

Vea cómo funciona el control de calidad de una campaña, la corrección lineal `R²` entre dos campañas y el seguimiento de planos de deslizamiento en 6 campañas:

<div style="position:relative;width:100%;padding-top:56.25%;margin:1.25rem 0;border-radius:10px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.12);background:#0f172a;">
  <iframe
    src="https://www.youtube.com/embed/cQxrU-rrlfY?rel=0"
    title="Demostración del Analizador de Datos de Inclinómetro Deslizante SoilCreate V2.0"
    style="position:absolute;inset:0;width:100%;height:100%;border:0;"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
    loading="lazy"
  ></iframe>
</div>

---

## Tres modos automáticos según la cantidad de archivos

| Archivos cargados | Modo automático | Capacidades clave para ingeniería |
| :--- | :--- | :--- |
| **1 archivo** | **Control de calidad (1 campaña)** | Grafica el perfil vertical (`Profile` / `ProfileK`) y el checksum `A0+A180` / `B0+B180`; resalta en rojo profundidades fuera de tolerancia (±0.5 / ±1.0 / ±2.0 mm) y soporta escala `0.5 m` y `1.0 m (2× N_Profile)`. |
| **2 archivos** | **Módulos 1–3 (2 campañas)** | Calcula `P₂ − P₁`, pendiente lineal `k (SLOPE)` y `R² (RSQ)`, identifica errores sistemáticos de rotación y compara los perfiles **antes y después** de la corrección. |
| **3–30+ archivos** | **Monitoreo multicampaña** | Ordena las campañas cronológicamente, superpone curvas de desplazamiento lateral acumulado para evidenciar planos de corte, grafica series temporales por profundidad y monitorea la deriva del checksum. |

---

## Normativa transparente y criterios de seguridad en obra

Todas las fórmulas y semáforos de control están documentados dentro del panel **Standards & Criteria**:

1. **Referencia normativa**: Alineado con **`ISO 18674-3`** (pasadas pareadas `0°/180°`, checksum e integración desde fondo fijo), **`ASTM D6230`** (base de ruedas de 0.5 m y control de errores sistemáticos) y el método de mínimos cuadrados **Dunnicliff Bias-Shift**.
2. **Protección contra sobrecorrección**: Un `R² ≥ 0.90` en rampa recta indica sesgo sistemático. Si `R² < 0.75` (abombamiento local de falla o ruido de campo), la plataforma muestra alerta roja para **no forzar la corrección lineal** y recuerda contrastar la boca del sondeo con estación total o GNSS.
3. **Umbrales de alarma personalizables**: Ajuste en vivo el **Límite de Alarma de Desplazamiento** (`10–15 mm` en excavaciones urbanas/metro frente a `30–50 mm` en taludes naturales) y límites independientes de dispersión de checksum para eje A y eje B.
4. **Entregables en un clic**: Copie el resumen de diagnóstico, exporte tablas CSV limpias o imprima un informe PDF directamente desde el navegador.

---

## Pruébelo gratis con los ejemplos integrados o sus propios archivos

- **Abrir el analizador**: [SoilCreate Sliding Inclinometer Data Analyzer V2.0](/tools/sliding-inclinometer-analyzer/) (incluye 3 conjuntos reales de prueba: `Deep Hole Demo 39.5m`, `2-Survey Demo 252807` y `Multi-Survey Demo 6 Runs`)
- **Guía rápida de columnas CSV (PDF)**: [SoilCreate Sliding Inclinometer Raw CSV Data Guide (PDF · En inglés)](/specs/soilcreate-sliding-inclinometer-raw-csv-data-guide.pdf)
- **Especificaciones del equipo**: [Inclinómetro Deslizante Portátil SCIS-SI-01-A / SCIS-SI-01-B](/es/products/deformation-monitoring/sliding-inclinometer)
