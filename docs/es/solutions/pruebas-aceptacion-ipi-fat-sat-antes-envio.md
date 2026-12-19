---
layout: seo-article
lang: es-ES
title: "Pruebas de Aceptación IPI (FAT/SAT): Qué Acordar Antes del Envío"
searchTitle: "Pruebas de aceptación FAT y SAT para IPI"
description: "Acuerde las pruebas de aceptación de los IPI en fábrica y en obra. Verifique la identidad del equipo, la exportación de datos y el registro de incidencias."
answerFirst: "Las pruebas de aceptación de un inclinómetro fijo (IPI) deben permitir que el equipo receptor trace un resultado acordado desde los sensores identificados, pasando por la configuración y la línea base, hasta un registro exportado reproducible. Un certificado de calibración es solo una parte, no la entrega completa."
category: "Distribuidores y compras técnicas"
categoryId: "distributor-procurement-insights"
primaryKeyword: "pruebas de aceptación IPI"
readingTime: "5 min"
published: "2026-11-28"
updated: "2026-11-28"
image: "/images/products/in-place-inclinometer/in-place-inclinometer-sensor-chain.jpg"
imageAlt: "Cadena de inclinómetro fijo SCIS-IPI-03 lista para verificación de aceptación en fábrica y obra"
head:
  - - meta
    - name: keywords
      content: "pruebas de aceptación IPI, FAT SAT inclinómetro fijo, entrega inclinómetro IPI, evidencia de calibración, SCIS-IPI-03"
takeaways:
  - "Separe certificados de calibración, resultados de integración en fábrica (FAT) y recepción en campo (SAT)."
  - "Asigne un responsable con nombre, archivo entregable e hito de entrega a cada punto antes del despacho."
  - "Exija que el equipo receptor reproduzca al menos una curva aprobada usando el archivo fuente, mapa de canales, línea base y parámetros entregados."
  - "Registre cualquier pendiente en una bitácora de excepciones de cuatro campos (pendiente, impacto, responsable y evidencia de cierre)."
relatedProducts:
  - title: "Inclinómetro Fijo (SCIS-IPI-03)"
    href: "/es/products/deformation-monitoring/in-place-inclinometer"
    summary: "Cadena automatizada RS-485 con varillas ligeras de fibra de carbono y protección IP68 / 5 MPa."
    image: "/images/products/in-place-inclinometer/in-place-inclinometer-sensor-chain.jpg"
    imageAlt: "Inclinómetro fijo SCIS-IPI-03"
  - title: "Inclinómetro Flexible (SCIS-FI-02)"
    href: "/es/products/deformation-monitoring/flexible-inclinometer"
    summary: "Matriz flexible 3D segmentada para sondeos, asentamiento horizontal y túneles."
    image: "/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg"
    imageAlt: "Inclinómetro flexible SCIS-FI-02"
relatedArticles:
  - title: "Integración de inclinómetros RS485: decodifique una respuesta primero"
    href: "/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros"
    category: "Automatización"
    summary: "Verifique mapas de registros y decodificación flotante antes de conectar el registrador."
  - title: "Costos de monitoreo con inclinómetro: compare cotizaciones con el mismo alcance"
    href: "/es/solutions/costos-monitoreo-inclinometro-comparar-cotizaciones"
    category: "Compras técnicas"
    summary: "Asegure que las pruebas FAT/SAT y documentación estén reflejadas en el alcance cotizado."
  - title: "¿Qué es un inclinómetro fijo (IPI)? Guía práctica"
    href: "/es/solutions/que-es-un-inclinometro-fijo-ipi-guia-practica"
    category: "Guías de productos"
    summary: "Principio de medición, espaciamiento y puntos críticos de instalación del IPI."
  - title: "Monitoreo de excavación profunda con IPI en la Estación Huajiachi"
    href: "/es/solutions/deep-excavation-monitoring-huajiachi-station-es"
    category: "Notas de campo"
    summary: "Ejemplo de monitoreo automatizado IPI en excavación profunda de metro."
faqs:
  - question: "¿Un certificado de calibración demuestra que el sistema IPI está listo en obra?"
    answer: "No. La calibración relaciona las indicaciones de un sensor identificado con valores de referencia bajo condiciones declaradas; la puesta en marcha en obra requiere además decodificación verificada, registro de profundidad y orientación, línea base aprobada y acceso al archivo exportado."
  - question: "¿Qué debe incluir una prueba de aceptación en fábrica (FAT) de un IPI?"
    answer: "Listado de números de serie vinculado a registros de calibración, revisiones aplicables de hardware/firmware y manuales de protocolo, verificación en banco entre respuesta cruda y valor exportado, y registro explícito de los puntos diferidos a sitio."
  - question: "¿Cuál es la verificación final más útil durante la entrega en sitio?"
    answer: "Entregar al equipo receptor el archivo fuente de observaciones, el mapa canal-posición, la línea base aprobada y los ajustes de conversión, y confirmar que puede reproducir una curva aprobada sin depender de pasos no documentados."
---

La conversación de recepción debe empezar con una pregunta práctica: si el proveedor se retira mañana, ¿puede el equipo receptor reproducir una de las curvas reportadas hoy usando únicamente los archivos entregados?

## Tres registros que no deben mezclarse

- **Evidencia de calibración del sensor**: Relaciona un equipo identificado con valores de referencia bajo condiciones declaradas ([VIM 2.39](https://jcgm.bipm.org/vim/en/2.39.html)). Coteje el número de serie, magnitud medida, rango, condiciones e incertidumbre; no sustituya esta evaluación por un dato de resolución o repetibilidad.
- **Resultados de integración en fábrica (FAT)**: Documentan qué demostró el conjunto sensor–registrador–software antes del envío, indicando identidades y versiones.
- **Resultados de recepción en obra (SAT)**: Verifican tras la instalación la profundidad y orientación reales, marcas de tiempo, línea base, transmisión y acceso efectivo a los archivos.

## Acuerde responsabilidades antes del envío

| Elemento de entrega | Responsabilidad propuesta a acordar | Evidencia que debe recibir el cliente |
| --- | --- | --- |
| Identidad del equipo suministrado | Proveedor o distribuidor | Modelo, lista de números de serie, registros de calibración y versiones de manuales |
| Resultado sensor a registrador | Parte encargada de la integración | Registro de entrada, parámetros de conversión y valor exportado reproducible |
| Asignación instalada | Contratista de instalación + revisor designado | Registro de posición y orientación as-built, mapa de canales y línea base aprobada |
| Revisión y excepciones | Autoridad de aceptación del proyecto | Criterio acordado, resultado, pendiente, responsable y evidencia de cierre |

## Matriz de planificación de aceptación

| ID | Requisito a demostrar | Evidencia a conservar | Decisión |
| --- | --- | --- | --- |
| A-01 | El canal exportado coincide con la posición instalada | Mapa de series y fila exportada verificada | Coincide / Discrepancia / No probado |
| A-02 | La respuesta cruda se convierte a la magnitud acordada | Registro de entrada, versión de conversión y valor esperado | Resultado y criterio |
| A-03 | Los datos faltantes son identificables | Registro de prueba en banco aislado y archivo exportado | Demostrado / Pendiente |
| A-04 | El equipo receptor reproduce una curva aprobada | Archivo fuente, línea base, ajustes y salida reproducida | Reproducido / Faltan insumos |

Añada en cada fila etapa (fábrica o sitio), fecha, configuración, responsable y nombre de archivo. Un cuadro vacío nunca equivale a aprobado. Cualquier hallazgo debe mantenerse en una bitácora de excepciones con cuatro campos: **pendiente, efecto en el uso, responsable y evidencia de cierre**.

Para [SCIS-IPI-03](/es/products/deformation-monitoring/in-place-inclinometer), [envíe la matriz de aceptación propuesta junto con su solicitud](/es/contact) y consulte qué pruebas y entregables se incluyen en la oferta base.

<h2 class="sc-article-orange-heading">FAQ</h2>

### 1. ¿Un certificado de calibración demuestra que el sistema IPI está listo en obra?

No. La calibración relaciona las indicaciones de un sensor identificado con valores de referencia bajo condiciones declaradas; la puesta en marcha en obra requiere además decodificación verificada, registro de profundidad y orientación, línea base aprobada y acceso al archivo exportado.

### 2. ¿Qué debe incluir una prueba de aceptación en fábrica (FAT) de un IPI?

Listado de números de serie vinculado a registros de calibración, revisiones aplicables de hardware/firmware y manuales de protocolo, verificación en banco entre respuesta cruda y valor exportado, y registro explícito de los puntos diferidos a sitio.

### 3. ¿Cuál es la verificación final más útil durante la entrega en sitio?

Entregar al equipo receptor el archivo fuente de observaciones, el mapa canal-posición, la línea base aprobada y los ajustes de conversión, y confirmar que puede reproducir una curva aprobada sin depender de pasos no documentados.

## Referencias

- [JCGM/BIPM, VIM 3, 2.39: Calibration](https://jcgm.bipm.org/vim/en/2.39.html)
- [NIST: Metrological Traceability](https://www.nist.gov/metrology/metrological-traceability)
