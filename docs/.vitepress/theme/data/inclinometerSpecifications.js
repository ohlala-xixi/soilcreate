export const inclinometerSelectionGuide = {
  href: '/specs/soilcreate-inclinometer-specifications-selection-guide.pdf',
  en: {
    title: 'Inclinometer Specifications & Selection Guide',
    download: 'Download Inclinometer Selection Guide',
    details: 'PDF · English · 4 pages'
  },
  es: {
    title: 'Especificaciones y guía de selección de inclinómetros',
    download: 'Descargar guía de inclinómetros (PDF en inglés)',
    details: 'PDF · En inglés · 4 páginas'
  }
}

export const inclinometerModelCodes = {
  slidingA: 'SCIS-SI-01-A',
  slidingB: 'SCIS-SI-01-B',
  flexibleStandard: 'SCIS-FI-02',
  flexibleHydro: 'SCIS-FI-02-H',
  ipiStandard: 'SCIS-IPI-03'
}

// Displacement resolution in mm/m, from the 2026-12-02 selection guide.
export const inclinometerResolution = {
  slidingA: 0.005,
  slidingB: 0.01,
  automatedStandard: 0.01,
  automatedCustom: 0.005
}

const code = inclinometerModelCodes
const resolution = inclinometerResolution
const row = (label, labelEs, en, es = en) => ({
  en: [label, ...[].concat(en)],
  es: [labelEs, ...[].concat(es)]
})
const sharedSlidingRow = (label, labelEs, en, es = en) => row(label, labelEs, [en, en], [es, es])

const tables = {
  'sliding-inclinometer': [{
    en: ['Parameter', `Class A High Precision · ${code.slidingA}`, `Class B Standard · ${code.slidingB}`],
    es: ['Parámetro', `Clase A de alta precisión · ${code.slidingA}`, `Clase B estándar · ${code.slidingB}`],
    rows: [
      row('Product type', 'Tipo de producto', ['High-precision Bluetooth sliding inclinometer', 'Standard Bluetooth sliding inclinometer'], ['Inclinómetro deslizante Bluetooth de alta precisión', 'Inclinómetro deslizante Bluetooth estándar']),
      sharedSlidingRow('Sensor', 'Sensor', 'High-precision MEMS accelerometer', 'Acelerómetro MEMS de alta precisión'),
      sharedSlidingRow('MEMS per probe', 'MEMS por sonda', '2 (dual-axis) standard; 1 (single-axis) optional', '2 (biaxial) de serie; 1 (uniaxial) opcional'),
      sharedSlidingRow('Measuring range', 'Rango de medición', '±15° / ±30°'),
      row('Displacement resolution', 'Resolución de desplazamiento', [`${resolution.slidingA} mm/m`, `${resolution.slidingB} mm/m`], ['0,005 mm/m', '0,01 mm/m']),
      row('Angular repeatability', 'Repetibilidad angular', ['±0.003°', '±0.006°'], ['±0,003°', '±0,006°']),
      row('System accuracy over 30 m', 'Exactitud del sistema en 30 m', ['±1.5 mm max.', '±2.0 mm max.'], ['±1,5 mm máx.', '±2,0 mm máx.']),
      sharedSlidingRow('Probe length / wheelbase', 'Longitud de sonda / distancia entre ruedas', '0.75 m / 500 mm', '0,75 m / 500 mm'),
      sharedSlidingRow('Compatible casing', 'Tubería compatible', 'Four-groove PVC/ABS inclinometer casing, Ø70 mm inner diameter', 'Tubería inclinométrica de PVC/ABS de cuatro ranuras, Ø70 mm interior'),
      sharedSlidingRow('Ingress and pressure protection', 'Protección contra ingreso y presión', 'IP68 / 3 MPa (300 m equivalent water head)', 'IP68 / 3 MPa (columna de agua equivalente de 300 m)'),
      row('Battery / continuous operation', 'Batería / operación continua', ['7.4 V lithium; up to 80 h', '7.4 V lithium; 60–80 h'], ['Litio de 7,4 V; hasta 80 h', 'Litio de 7,4 V; 60–80 h']),
      sharedSlidingRow('Operating temperature', 'Temperatura de operación', '−20 °C to +70 °C', '−20 °C a +70 °C'),
      sharedSlidingRow('System net weight', 'Peso neto del sistema', '7.5 kg', '7,5 kg'),
      sharedSlidingRow('Main material', 'Material principal', 'High-strength corrosion-resistant stainless steel', 'Acero inoxidable de alta resistencia y resistente a la corrosión'),
      sharedSlidingRow('Control cable', 'Cable de control', '50 m standard; 80 m / 100 m optional; custom up to 180 m', '50 m de serie; 80 m / 100 m opcionales; a medida hasta 180 m'),
      sharedSlidingRow('Data transfer', 'Transmisión de datos', 'Bluetooth to mobile app and cloud sync', 'Bluetooth a la aplicación móvil y sincronización con la nube'),
      sharedSlidingRow('Typical survey efficiency', 'Rendimiento típico de campaña', 'One operator; about 5 min per 30 m borehole', 'Una persona; unos 5 min por sondeo de 30 m')
    ]
  }],
  'in-place-inclinometer': [{
    en: ['Parameter', `Specification · ${code.ipiStandard}`],
    es: ['Parámetro', `Especificación · ${code.ipiStandard}`],
    rows: [
      row('Product type', 'Tipo de producto', 'High-precision in-place inclinometer system', 'Sistema de inclinómetros fijos de alta precisión'),
      row('Sensor', 'Sensor', '1 MEMS accelerometer per segment as standard; optional electrolyte sensing element for multiyear projects', '1 acelerómetro MEMS por tramo de serie; elemento electrolítico opcional para proyectos de varios años'),
      row('Measuring range', 'Rango de medición', '±15° / ±30°'),
      row('Displacement resolution', 'Resolución de desplazamiento', '0.01 mm/m standard; 0.005 mm/m custom', '0,01 mm/m de serie; 0,005 mm/m a medida'),
      row('Angular repeatability', 'Repetibilidad angular', '±0.001°', '±0,001°'),
      row('Long-term stability', 'Estabilidad a largo plazo', '< ±0.01% for the standard setup. The optional electrolyte element is quoted at order 1 × 10⁻⁸; confirm the basis, test duration and calibration conditions.', '< ±0,01 % para la configuración estándar. Para el elemento electrolítico opcional se indica un orden de 1 × 10⁻⁸; confirme la base de cálculo, la duración del ensayo y las condiciones de calibración.'),
      row('Data output', 'Salida de datos', 'X/Y displacement and inclination', 'Desplazamiento e inclinación en X/Y'),
      row('Temperature sensing', 'Medición de temperatura', 'Not included as standard. Optional sensor, approximately one month custom lead time.', 'El equipo de serie viene sin sensor. Sensor opcional, con un plazo de configuración de aproximadamente un mes.'),
      row('Rod length / wheelbase', 'Longitud de varilla / distancia entre ruedas', '0.79 m / 1 m rods; 0.5–1 m wheelbase; sections assembled on site', 'Varillas de 0,79 m / 1 m; distancia entre ruedas de 0,5–1 m; tramos ensamblables en obra'),
      row('Rod material and weight', 'Material y peso de la varilla', 'Full carbon fiber; 120 g/m', 'Fibra de carbono; 120 g/m'),
      row('Tensile strength', 'Resistencia a la tracción', '≥5.5 kN', '≥5,5 kN'),
      row('Segment net weight', 'Peso neto por tramo', 'Approx. 1 kg per segment', 'Aprox. 1 kg por tramo'),
      row('Ingress and pressure protection', 'Protección contra ingreso y presión', 'IP68 / 5 MPa (500 m equivalent water head)', 'IP68 / 5 MPa (columna de agua equivalente de 500 m)'),
      row('Operating temperature', 'Temperatura de operación', '−20 °C to +70 °C', '−20 °C a +70 °C'),
      row('Power supply and consumption', 'Alimentación y consumo', '12 V DC; ≤0.05 W per segment; independent solar power supported', '12 V CC; ≤0,05 W por tramo; compatible con alimentación solar independiente'),
      row('Wired bus', 'Bus cableado', 'RS-485, up to 128 segments per cable with AutoID; Modbus RTU / proprietary protocol', 'RS-485, hasta 128 tramos por cable con AutoID; Modbus RTU / protocolo propietario'),
      row('Logger uplink', 'Conexión del registrador', '4G/5G; customer SIM and private APN supported', '4G/5G; compatible con SIM del cliente y APN privado'),
      row('Network protocols', 'Protocolos de red', 'HTTP / MQTT; network pass-through with at least 2 sockets', 'HTTP / MQTT; transmisión transparente con al menos 2 sockets'),
      row('Monitoring interval', 'Intervalo de monitoreo', 'Configurable from 1 minute to 24 hours', 'Configurable de 1 minuto a 24 horas'),
      row('Controller or logger storage', 'Almacenamiento del controlador o registrador', '≥16 GB with offline logging and automatic upload resumption. Retention can exceed 1 year depending on configuration and interval.', '≥16 GB con registro sin conexión y reanudación automática de la carga. La retención puede superar un año según la configuración y el intervalo.'),
      row('System functions', 'Funciones del sistema', 'Torsion and offset correction; tunnel convergence applications; remote diagnostics, configuration and OTA updates', 'Corrección de torsión y desviación; aplicaciones de convergencia en túneles; diagnóstico, configuración y actualizaciones OTA remotos')
    ]
  }],
  'flexible-inclinometer': [{
    en: ['Parameter', `Specification · ${code.flexibleStandard} / ${code.flexibleHydro}`],
    es: ['Parámetro', `Especificación · ${code.flexibleStandard} / ${code.flexibleHydro}`],
    rows: [
      row('Product type', 'Tipo de producto', 'Flexible inclinometer / array displacement meter', 'Inclinómetro flexible / medidor de desplazamiento en matriz'),
      row('Sensor and axes', 'Sensor y ejes', '1 MEMS accelerometer per segment; 3D (X, Y, Z)', '1 acelerómetro MEMS por tramo; 3D (X, Y, Z)'),
      row('Angular range / resolution', 'Rango / resolución angular', '0–360° / 1″ (approx. 0.0003°)', '0–360° / 1″ (aprox. 0,0003°)'),
      row('Displacement resolution', 'Resolución de desplazamiento', '0.01 mm/m standard; 0.005 mm/m custom', '0,01 mm/m de serie; 0,005 mm/m a medida'),
      row('Angular repeatability', 'Repetibilidad angular', '±0.002°', '±0,002°'),
      row('System stability', 'Estabilidad del sistema', 'Better than ±0.3 mm / 30 m', 'Mejor que ±0,3 mm / 30 m'),
      row('Torsion correction accuracy', 'Exactitud de corrección de torsión', 'Better than 0.5°', 'Mejor que 0,5°'),
      row('Temperature sensing', 'Medición de temperatura', 'Not included as standard. Optional sensor with accuracy better than ±0.1 °C, approximately one month custom lead time.', 'El equipo de serie viene sin sensor. Sensor opcional con exactitud mejor que ±0,1 °C y plazo de configuración de aproximadamente un mes.'),
      row('Radial compression and tensile strength', 'Compresión radial y resistencia a la tracción', '>10 kN each', '>10 kN en ambos casos'),
      row('Body / maximum / splice diameter', 'Diámetro del cuerpo / máximo / unión', '18 mm / 25 mm / 29 mm'),
      row('Rod coaxiality', 'Coaxialidad de la varilla', '0.5 mm', '0,5 mm'),
      row('Weight per metre', 'Peso por metro', '≤0.6 kg/m', '≤0,6 kg/m'),
      row('Main material', 'Material principal', 'High-strength corrosion-resistant stainless steel', 'Acero inoxidable de alta resistencia y resistente a la corrosión'),
      row('Segments and assembly', 'Tramos y montaje', '0.3 / 0.5 / 1 m; custom lengths; field-assembled, recoverable and reusable where site access allows', '0,3 / 0,5 / 1 m; longitudes a medida; montaje en obra, recuperación y reutilización según el acceso'),
      row('Bend angle and minimum bend radius', 'Ángulo y radio mínimo de curvatura', 'Up to 180° at a segment joint; Rmin ≥0.3 m', 'Hasta 180° en una unión; Rmín ≥0,3 m'),
      row('Segments per cable', 'Tramos por cable', 'Up to 128 with AutoID', 'Hasta 128 con AutoID'),
      row('Communication', 'Comunicación', 'RS-485 Modbus RTU; 4G and cloud analysis with a paired logger', 'RS-485 Modbus RTU; 4G y análisis en la nube con un registrador compatible'),
      row('Internal sensor sampling', 'Muestreo interno del sensor', 'Up to 10 kHz', 'Hasta 10 kHz'),
      row('Online data transmission', 'Transmisión de datos en línea', 'Up to 1 Hz', 'Hasta 1 Hz'),
      row('Power supply and current', 'Alimentación y corriente', '12–24 V DC; typically 3.2 mA per segment at 12 V', '12–24 V CC; típicamente 3,2 mA por tramo a 12 V'),
      row('Ingress and pressure protection', 'Protección contra ingreso y presión', 'IP68 / 5 MPa (500 m equivalent water head); 8 MPa project option', 'IP68 / 5 MPa (columna de agua equivalente de 500 m); opción de 8 MPa según el proyecto'),
      row('Operating environment', 'Entorno de operación', '−40 °C to +60 °C; ≤95% relative humidity; HAST tested', '−40 °C a +60 °C; humedad relativa ≤95 %; ensayado mediante HAST'),
      row('Electromagnetic compatibility', 'Compatibilidad electromagnética', 'Passed EMC testing', 'Ensayo EMC superado'),
      row('Recommended vertical depth', 'Profundidad vertical recomendada', 'Up to 150 m; confirm longer vertical layouts with engineering', 'Hasta 150 m; confirme trazados verticales de mayor profundidad con ingeniería')
    ]
  }, {
    en: ['Configuration', `Standard · ${code.flexibleStandard}`, `Hydro Enhanced · ${code.flexibleHydro}`],
    es: ['Configuración', `Estándar · ${code.flexibleStandard}`, `Reforzada para obras hidráulicas · ${code.flexibleHydro}`],
    rows: [
      row('Typical use', 'Uso típico', ['Excavations, slopes, metro, roadbeds and tunnels', 'Dams, reservoirs, hydropower and humid, corrosive or electrically complex sites'], ['Excavaciones, taludes, metro, terraplenes viales y túneles', 'Presas, embalses, centrales hidroeléctricas y entornos húmedos, corrosivos o eléctricos complejos']),
      row('Corrosion and sealing', 'Corrosión y sellado', ['Stainless steel and standard IP68 sealing', 'Application-specific reinforcement based on water quality, humidity, exposure and service life'], ['Acero inoxidable y sellado IP68 estándar', 'Refuerzo según la calidad del agua, la humedad, la exposición y la vida útil']),
      row('EMC', 'EMC', ['Standard EMC testing', 'Coordinated cable routing, shielding, grounding, surge protection and communication design'], ['Ensayo EMC estándar', 'Diseño coordinado de cableado, apantallamiento, puesta a tierra, protección contra sobretensiones y comunicación']),
      row('Structure', 'Estructura', ['Standard stainless-steel rod machining', 'Optimized rod and critical surface machining for demanding conditions'], ['Mecanizado estándar de la varilla de acero inoxidable', 'Mecanizado optimizado de la varilla y de superficies críticas para condiciones exigentes'])
    ]
  }]
}

export const specificationTableMarker = '<!-- CURRENT INCLINOMETER SPECIFICATIONS -->'

const escapeHtml = value => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character])

export function renderInclinometerSpecifications(product, locale) {
  const language = locale === 'es' ? 'es' : 'en'
  const label = language === 'es' ? 'Tabla de especificaciones técnicas' : 'Technical specification table'
  return (tables[product] || []).map((table, index) => {
    const heading = table[language].map(value => `<th scope="col">${escapeHtml(value)}</th>`).join('')
    const rows = table.rows.map(item => {
      const [name, ...values] = item[language]
      return `<tr><th scope="row">${escapeHtml(name)}</th>${values.map(value => `<td>${escapeHtml(value)}</td>`).join('')}</tr>`
    }).join('')
    return `<div tabindex="0" role="region" aria-label="${label} ${index + 1}" class="table-wrap sc-current-spec-table reveal"><table class="spec-table"><thead><tr>${heading}</tr></thead><tbody>${rows}</tbody></table></div>`
  }).join('\n')
}
