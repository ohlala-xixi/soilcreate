<script setup>
import { computed, ref } from 'vue'
import { contactEmail, formspreeEndpoint } from '../data/site.js'
import { trackEvent } from '../utils/tracking.js'

const props = defineProps({
  locale: {
    type: String,
    default: 'en'
  }
})

const isSpanish = computed(() => props.locale === 'es')
const subscriberEmail = ref('')
const subscribing = ref(false)
const subscribeStatus = ref('')
const subscribeStatusType = ref('success')
const activeCategory = ref('all')
const activeProduct = ref('all')
const viewMode = ref('list') // list (default clean editorial list) | grid
const searchQuery = ref('')

const productFilters = computed(() => isSpanish.value
  ? [
      { id: 'all', label: 'Todos los productos' },
      { id: 'fi', label: 'Inclinómetro Flexible (FI)' },
      { id: 'ipi', label: 'Inclinómetro Fijo (IPI)' },
      { id: 'si', label: 'Portátil Deslizante (SI)' },
      { id: 'modbus', label: 'RS-485 / Código Abierto' },
    ]
  : [
      { id: 'all', label: 'All Topics' },
      { id: 'fi', label: 'Flexible (FI / SAA)' },
      { id: 'ipi', label: 'In-Place (IPI)' },
      { id: 'si', label: 'Sliding (SI)' },
      { id: 'modbus', label: 'RS-485 & Open Source' },
    ])

const productRegex = {
  fi: /flexible|shape\s*array|scis-fi|\bsaa\b|geohazard|deslizamiento|presa|dam-settlement/i,
  ipi: /in-place|\bipi\b|scis-ipi|fijo|huajiachi|fat-sat/i,
  si: /sliding|portable|a0-a180|portatil|deslizante|error-control/i,
  modbus: /modbus|rs485|esp32|open-source|codigo-abierto|cloud-alarms/i,
}

const copy = computed(() => isSpanish.value
  ? {
      heroTitle: 'Soluciones y proyectos',
      heroIntro: 'Explore soluciones prácticas de monitoreo para excavaciones profundas, taludes, presas, túneles y sitios industriales. SoilCreate ayuda a contratistas y distribuidores a elegir instrumentos confiables y rentables para condiciones reales de campo.',
      subscribeLabel: 'Reciba nuevas soluciones cada mes.',
      emailPlaceholder: 'Email corporativo',
      loading: 'Enviando...',
      subscribe: 'Suscribirse',
      subscribed: '✓ Suscripción completada',
      failed: 'No se pudo completar la suscripción. Inténtelo de nuevo más tarde.',
      sidebar: 'Categorías de soluciones',
      sidebarAria: 'Categorías de soluciones',
      allNews: 'Todos los artículos',
      searchLabel: 'Buscar soluciones',
      searchPlaceholder: 'Buscar tema o producto',
      readArticle: 'Leer artículo ➔',
      emptyTitle: 'No se encontraron artículos',
      emptyCopy: 'Pruebe con otra palabra clave o seleccione otra categoría.'
    }
  : {
      heroTitle: 'Solutions & Projects',
      heroIntro: 'Explore practical monitoring solutions for deep excavations, slopes, dams, tunnels, and industrial sites. SoilCreate helps contractors and distributors choose reliable, cost-effective instruments that fit real project budgets and field conditions.',
      subscribeLabel: 'More project solutions, delivered monthly.',
      emailPlaceholder: 'Your Business Email',
      loading: 'Loading...',
      subscribe: 'Subscribe',
      subscribed: '✓ Subscribed successfully',
      failed: 'Subscription failed. Please try again later.',
      sidebar: 'Solutions Categories',
      sidebarAria: 'Solutions categories',
      allNews: 'All News',
      searchLabel: 'Search solutions',
      searchPlaceholder: 'Search topic or product',
      readArticle: 'Read Article ➔',
      emptyTitle: 'No matching articles',
      emptyCopy: 'Try another keyword or select a different category.'
    })

const categories = [
  { id: 'inclinometer-basics', label: 'Inclinometer Basics', labelEs: 'Fundamentos de inclinómetros' },
  { id: 'product-guides', label: 'Product Guides', labelEs: 'Guías de productos' },
  { id: 'installation-troubleshooting', label: 'Installation & Troubleshooting', labelEs: 'Instalación y solución de problemas' },
  { id: 'monitoring-applications', label: 'Monitoring Applications', labelEs: 'Aplicaciones de monitoreo' },
  { id: 'data-alarms-risk-warning', label: 'Data, Alarms & Risk Warning', labelEs: 'Datos, alarmas y alerta de riesgos' },
  { id: 'automation-monitoring-technology', label: 'Automation & Monitoring Technology', labelEs: 'Automatización y tecnología de monitoreo' },
  { id: 'distributor-procurement-insights', label: 'Distributor & Procurement Insights', labelEs: 'Distribuidores y compras técnicas' },
  { id: 'solutions-field-notes', label: 'Solutions & Field Notes', labelEs: 'Soluciones y notas de campo' }
]

const localizedCategories = computed(() => categories.map((category) => ({
  ...category,
  displayLabel: isSpanish.value ? category.labelEs : category.label
})))

const articles = [
  {
    title: 'Free Sliding Inclinometer Data Analyzer (CSV & XLSX): Checksum QC, Bias-Shift Correction & Multi-Survey Tracking',
    href: '/solutions/free-sliding-inclinometer-data-analyzer-csv-xlsx',
    categoryId: 'product-guides',
    category: 'Product Guides',
    image: '/images/tools/sliding-inclinometer-analyzer-preview.jpg',
    imageAlt: 'SoilCreate Sliding Inclinometer Data Analyzer V2.0 showing R² linear bias-shift diagnostics and vertical borehole profiles',
    summary: 'Free 100% browser-based analyzer for SCIS-SI-01 raw .CSV & .XLSX files: single-pass A0+A180 checksum QC, R² linear bias-shift fix, and multi-survey landslide tracking, with 75-second video walkthrough.'
  },
  {
    title: 'Sliding Inclinometer Raw CSV Data Guide: Decoding A0/A180, Checksum, Profile, ProfileK & N_Profile',
    href: '/solutions/sliding-inclinometer-raw-csv-data-guide',
    categoryId: 'product-guides',
    category: 'Product Guides',
    image: '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg',
    imageAlt: 'SoilCreate SCIS-SI-01 Bluetooth sliding inclinometer probe and cable reel for raw CSV borehole data export',
    summary: 'Column-by-column specification for SCIS-SI-01-A / SCIS-SI-01-B raw CSV exports—covering A0+A180 checksum QC, Profile vs ProfileK, and 2× N_Profile scaling, with a free 1-page PDF.'
  },
  {
    title: 'Automated Inclinometer Installation Troubleshooting: Common Field Errors and Fixes',
    href: '/solutions/automated-inclinometer-installation-troubleshooting-common-field-errors-and-fixes',
    categoryId: 'installation-troubleshooting',
    category: 'Installation & Troubleshooting',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Field technician checking automated inclinometer installation quality on a geotechnical monitoring site',
    summary: 'A practical troubleshooting guide for installation teams who need cleaner inclinometer data, fewer site returns, and faster commissioning.'
  },
  {
    title: 'Automated Inclinometer Monitoring System: From Sensor Data to Cloud Alarms',
    href: '/solutions/automated-inclinometer-monitoring-system-from-sensor-data-to-cloud-alarms',
    categoryId: 'automation-monitoring-technology',
    category: 'Automation & Monitoring Technology',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Automated inclinometer monitoring system sending sensor data to a cloud alarm platform',
    summary: 'See how sensors, data loggers, telemetry, alarm rules, and cloud dashboards work together in a real monitoring workflow.'
  },
  {
    title: 'Bridge Health Monitoring System: Structural & Foundation Measurements from Construction to Operation',
    href: '/solutions/bridge-health-monitoring-system-what-to-track-from-construction-to-operation',
    categoryId: 'monitoring-applications',
    category: 'Monitoring Applications',
    image: '/images/case/bridge-structure/bridge-structure-hero.jpg',
    imageAlt: 'Bridge health monitoring system tracking structural strain, pier tilt, and foundation deformation',
    summary: 'How bridge monitoring pairs superstructure strain and vibration with pier tilt, abutment IPI boreholes, and approach settlement arrays.'
  },
  {
    title: 'Dam Safety Monitoring System: How Seepage, Deformation, Rainfall, and Water Level Work Together',
    href: '/solutions/dam-safety-monitoring-system',
    categoryId: 'monitoring-applications',
    category: 'Monitoring Applications',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Dam safety monitoring system combining seepage deformation rainfall and water level data',
    summary: 'A practical look at dam monitoring data streams and how teams use them together instead of reacting to one sensor alone.'
  },
  {
    title: 'Deep Excavation Collapse Case Study: What Monitoring Failure Teaches Contractors',
    href: '/solutions/deep-excavation-collapse-case-study-what-monitoring-failure-teaches-contractors',
    categoryId: 'solutions-field-notes',
    category: 'Solutions & Field Notes',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Infrastructure bridge project representing deep excavation and geotechnical monitoring risk control',
    summary: 'A practical field note on how linked monitoring data, alarm rules, and data quality checks help contractors interpret deep excavation movement before risks escalate.'
  },
  {
    title: 'Deep Excavation Monitoring with IPI: First-Hand Data from the Huajiachi Station Incident',
    href: '/solutions/deep-excavation-monitoring-huajiachi-station',
    categoryId: 'solutions-field-notes',
    category: 'Solutions & Field Notes',
    image: '/images/solutions/deep-excavation-monitoring-huajiachi-station/hero.webp',
    imageAlt: 'IPI deep excavation monitoring showing retaining wall deformation and deep movement at Huajiachi Station',
    summary: 'See how IPI monitoring captured deep excavation deformation at Huajiachi Station, including a 31 m deformation zone and displacement approaching 70 mm.'
  },
  {
    title: 'Deep Excavation Horizontal Displacement Monitoring: Warning Signs Before Failure',
    href: '/solutions/deep-excavation-horizontal-displacement-monitoring-warning-signs',
    categoryId: 'data-alarms-risk-warning',
    category: 'Data, Alarms & Risk Warning',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Deep excavation horizontal displacement monitoring chart showing early warning signs',
    summary: 'Learn what abnormal lateral movement can look like before a deep excavation turns into a site emergency.'
  },
  {
    title: 'Deep Excavation Horizontal Displacement Monitoring with Strut Force, Settlement, and Groundwater',
    href: '/solutions/deep-excavation-horizontal-displacement-monitoring-strut-force-settlement-groundwater',
    categoryId: 'data-alarms-risk-warning',
    category: 'Data, Alarms & Risk Warning',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Deep excavation monitoring dashboard comparing displacement strut force settlement and groundwater',
    summary: 'A guide to reading excavation movement together with strut force, settlement, and groundwater instead of judging one curve in isolation.'
  },
  {
    title: 'Deep Excavation Monitoring Alarm Values: Why Cumulative Movement and Rate Both Matter',
    href: '/solutions/deep-excavation-monitoring-alarm-values-why-cumulative-movement-and-rate-both-matter',
    categoryId: 'data-alarms-risk-warning',
    category: 'Data, Alarms & Risk Warning',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Deep excavation monitoring alarm thresholds comparing cumulative movement and displacement rate',
    summary: 'A clear explanation of how alarm values work and why both total displacement and movement speed matter on site.'
  },
  {
    title: 'Flexible Inclinometer Specification Guide for Geotechnical Monitoring Procurement',
    href: '/solutions/flexible-inclinometer-specification-guide-for-geotechnical-monitoring-procurement',
    categoryId: 'distributor-procurement-insights',
    category: 'Distributor & Procurement Insights',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Flexible inclinometer specification sheet for geotechnical monitoring procurement teams',
    summary: 'A buyer-friendly checklist for accuracy, range, temperature stability, communication, installation, and long-term service.'
  },
  {
    title: 'Automated Dam Settlement & Deep Horizontal Displacement Monitoring: Phase II Hydropower Hub Case Study',
    href: '/solutions/dam-settlement-deep-displacement-flexible-inclinometer-case',
    categoryId: 'solutions-field-notes',
    category: 'Solutions & Field Notes',
    image: '/images/solutions/dam-flexible-inclinometer-case/dam-project-valley-overview.jpg',
    imageAlt: 'Phase II water conservancy dam valley and automated monitoring site overview',
    summary: 'Field case study showing horizontal crest settlement trenches, deep vertical boreholes, and 4G RS-485 commissioning with SCIS-FI-02-H flexible inclinometers.'
  },
  {
    title: 'Flexible Inclinometer Applications in Geohazard Monitoring: Landslides, Rockfalls & Debris Flows',
    href: '/solutions/flexible-inclinometer-geohazard-monitoring-landslide-rockfall-debris-flow',
    categoryId: 'monitoring-applications',
    category: 'Monitoring Applications',
    image: '/images/solutions/geohazard-monitoring/landslide-slip-surface-monitoring.jpg',
    imageAlt: 'Large-scale mountain landslide runout zone illustrating deep slip-surface monitoring challenges',
    summary: 'How SCIS-FI-02 flexible inclinometers pinpoint 8–15 m slip planes, compensate casing twist, and cut highway landslide remediation costs by 40%.'
  },
  {
    title: 'Open-Sourcing Our Flexible Inclinometer Controller Stack: ESP32-S3 Firmware, Open Modbus RTU & Android App',
    href: '/solutions/open-source-flexible-inclinometer-controller-esp32-modbus',
    categoryId: 'system-integration',
    category: 'System Integration',
    image: '/images/solutions/open-source-inclinometer-controller/open-source-controller-stack.png',
    imageAlt: 'SoilCreate open-source flexible inclinometer controller stack: ESP32-S3 CircuitPython firmware and Kotlin Jetpack Compose Android App',
    summary: 'Full technical breakdown of our open-source ESP32-S3 CircuitPython firmware (~10 μA sleep, 2–4 RS-485 channels, Modbus RTU/MQTT) and Kotlin Android configuration app.'
  },
  {
    title: 'Modular Shape Array Inclinometer & Compatibility Guide: Open Modbus vs Proprietary Loggers',
    href: '/solutions/shapearray-alternative-compatibility-guide',
    categoryId: 'product-guides',
    category: 'Product Guides',
    image: '/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg',
    imageAlt: 'SoilCreate SCIS-FI-02 modular flexible shape array inclinometer with stainless-steel segments',
    summary: 'Compare modular RS-485/Modbus flexible shape array inclinometers against proprietary fixed-length arrays and rigid IPI strings.'
  },
  {
    title: 'A0 / A180 Checksum & Bias Shift: Step-by-Step Portable Inclinometer Survey Guide',
    href: '/solutions/portable-inclinometer-a0-a180-checksum-field-guide',
    categoryId: 'installation-troubleshooting',
    category: 'Installation & Troubleshooting',
    image: '/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg',
    imageAlt: 'SoilCreate SCIS-SI-01 Bluetooth portable sliding inclinometer probe and cable reel',
    summary: 'Run A0 and A180 borehole passes, verify field checksums, diagnose bias shift vs casing error, and plot CSV profiles free online.'
  },
  {
    title: 'IPI String Gauge Length & Spacing Design Guide (0.5 m / 1 m / 2 m / 3 m)',
    href: '/solutions/ipi-string-gauge-length-spacing-design-guide',
    categoryId: 'product-guides',
    category: 'Product Guides',
    image: '/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg',
    imageAlt: 'SoilCreate SCIS-IPI-03 automated in-place inclinometer sensor chain with carbon-fiber rods',
    summary: 'Design zoned IPI sensor spacing across shear zones, check 120 g/m carbon-fiber rod handling, and size single-bus RS-485 Modbus strings.'
  },
  {
    title: 'Flexible Inclinometer vs. In-Place Inclinometer (IPI): 3-Year TCO, Accuracy & Field Selection',
    href: '/solutions/flexible-inclinometer-vs-in-place-inclinometer-tco-accuracy',
    categoryId: 'product-guides',
    category: 'Product Guides',
    image: '/images/products/in-place-inclinometer/in-place-inclinometer-bundle.jpg',
    imageAlt: 'SoilCreate automated inclinometer hardware comparison for multi-year geotechnical monitoring TCO',
    summary: 'Compare SCIS-FI-02 flexible arrays and SCIS-IPI-03 sensor chains across 3-year TCO, accuracy, shear survival, and project reuse.'
  },
  {
    title: 'Flexible Inclinometer vs Traditional Inclinometer: Engineering & Cost Comparison',
    href: '/solutions/flexible-inclinometer-vs-traditional-inclinometer',
    categoryId: 'product-guides',
    category: 'Product Guides',
    image: '/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg',
    imageAlt: 'SoilCreate SCIS-FI-02 flexible inclinometer compared with traditional borehole probes',
    summary: 'Compare flexible inclinometers, IPI sensor chains, and traditional sliding probes by geometry, casing, reading frequency, and lifecycle cost.'
  },
  {
    title: 'Inclinometer Monitoring Costs: Compare Quotations on the Same Scope',
    href: '/solutions/inclinometer-monitoring-total-cost-ownership-worksheet',
    categoryId: 'distributor-procurement-insights',
    category: 'Distributor & Procurement Insights',
    image: '/images/products/in-place-inclinometer/in-place-inclinometer-bundle.jpg',
    imageAlt: 'SoilCreate inclinometer sensor bundle for project cost and quotation comparison',
    summary: 'Compare manual and automated inclinometer quotations using a two-year worked budget and a common six-line RFQ schedule.'
  },
  {
    title: 'Inclinometer Operation and Error Control: A Field Guide for Reliable Readings',
    href: '/solutions/inclinometer-operation-and-error-control-a-field-guide-for-reliable-readings',
    categoryId: 'installation-troubleshooting',
    category: 'Installation & Troubleshooting',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Field engineer controlling inclinometer reading errors during geotechnical monitoring',
    summary: 'A field guide for reducing reading noise, drift, casing issues, operator mistakes, and reporting errors.'
  },
  {
    title: 'Inclinometer Selection Guide: Deep Excavation, Slope, Dam, and Tunnel Projects',
    href: '/solutions/inclinometer-selection-guide-deep-excavation-slope-dam-tunnel',
    categoryId: 'product-guides',
    category: 'Product Guides',
    image: '/images/home/soilcreate-monitoring-instruments-hero.jpg',
    imageAlt: 'SoilCreate geotechnical inclinometer and deformation monitoring instrument lineup',
    summary: 'Choose the right inclinometer setup by project risk, installation conditions, data frequency, and procurement priorities.'
  },
  {
    title: 'IPI Acceptance Testing: What to Agree Before Shipment',
    href: '/solutions/ipi-factory-site-acceptance-test-evidence',
    categoryId: 'distributor-procurement-insights',
    category: 'Distributor & Procurement Insights',
    image: '/images/products/in-place-inclinometer/in-place-inclinometer-sensor-chain.jpg',
    imageAlt: 'SoilCreate SCIS-IPI-03 in-place inclinometer sensor chain for factory and site handover',
    summary: 'Define factory and site handover evidence before shipment: serial-number calibration maps, reproducible exports, and exception closeout.'
  },
  {
    title: 'Open-Pit Mine Slope Monitoring: How Automation Reduces Inspection Blind Spots',
    href: '/solutions/open-pit-mine-slope-monitoring-how-automation-reduces-inspection-blind-spots',
    categoryId: 'monitoring-applications',
    category: 'Monitoring Applications',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Open-pit mine slope monitoring system reducing inspection blind spots with automated sensors',
    summary: 'A practical monitoring plan for mine slopes where manual inspection alone can miss deep movement and fast-changing risk.'
  },
  {
    title: 'RS485 Inclinometer Integration: Decode One Response Before Connecting the System',
    href: '/solutions/rs485-modbus-inclinometer-register-map-compatibility',
    categoryId: 'automation-monitoring-technology',
    category: 'Automation & Monitoring Technology',
    image: '/images/products/data-acquisition-monitoring-cloud/data-acquisition-gateway.jpg',
    imageAlt: 'SoilCreate RS485 data acquisition gateway and Modbus RTU inclinometer integration',
    summary: 'Verify device register maps, IEEE-754 float decoding, logger settings, and sample exports before ordering an RS-485 inclinometer package.'
  },
  {
    title: 'Slope Monitoring System: Linking Deep Displacement, Rainfall & Groundwater for Landslide Warning',
    href: '/solutions/slope-monitoring-system-how-deep-displacement-rainfall-and-groundwater-work-together',
    categoryId: 'monitoring-applications',
    category: 'Monitoring Applications',
    image: '/images/case/slope-landslide/geohazard-pipeline-monitoring.jpg',
    imageAlt: 'Automated slope and landslide monitoring station deployed along a hillside geohazard zone',
    summary: 'Correlate deep borehole shear profiles (IPI and FI) with GNSS surface movement, piezometers, and rainfall intensity.'
  },
  {
    title: 'SoilCreate Inclinometer Selection Guide for Different Geotechnical Projects',
    href: '/solutions/soilcreate-inclinometer-selection-guide-for-different-geotechnical-projects',
    categoryId: 'distributor-procurement-insights',
    category: 'Distributor & Procurement Insights',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'SoilCreate inclinometer selection guide for contractors distributors and monitoring service companies',
    summary: 'A procurement guide for matching SoilCreate inclinometer options to site risk, budget, installation limits, and service needs.'
  },
  {
    title: 'Tunnel Monitoring System: Tracking Convergence, Crown Settlement & Surrounding Ground Stability',
    href: '/solutions/tunnel-monitoring-system-how-to-track-convergence-and-rock-mass-stability-over-time',
    categoryId: 'monitoring-applications',
    category: 'Monitoring Applications',
    image: '/images/case/rail-transit/rail-transit-hero.jpg',
    imageAlt: 'Underground rail transit tunnel monitored for lining convergence, settlement, and surrounding ground stability',
    summary: 'Coordinate ring-laid flexible array convergence, crown settlement, borehole ground profiles, and excavation-stage alarm rules.'
  },
  {
    title: 'What Is a 3D Flexible Displacement Array? A Practical Guide',
    href: '/solutions/what-is-a-3d-flexible-displacement-array-saa-a-practical-guide',
    categoryId: 'inclinometer-basics',
    category: 'Inclinometer Basics',
    image: '/images/products/flexible-inclinometer/flexible-inclinometer.jpg',
    imageAlt: '3D flexible displacement array FI used for automated geotechnical deformation monitoring',
    summary: 'A plain-English guide to FI systems, how they measure shape and displacement, and where they fit in geotechnical monitoring.'
  },
  {
    title: 'What Is a Geotechnical Inclinometer? Types, Uses, and Monitoring Value',
    href: '/solutions/what-is-a-geotechnical-inclinometer-types-uses-monitoring-value',
    categoryId: 'inclinometer-basics',
    category: 'Inclinometer Basics',
    image: '/images/shared/hero/bridge-infrastructure-hero.jpg',
    imageAlt: 'Geotechnical inclinometer types and monitoring value for lateral ground movement',
    summary: 'A simple guide to inclinometer types, common applications, and why lateral movement data matters for project risk control.'
  },
  {
    title: 'What Is an In-Place Inclinometer (IPI)? Working Principle, Spacing & Field Guide',
    href: '/solutions/what-is-an-in-place-inclinometer-ipi-a-practical-guide-for-geotechnical-monitoring',
    categoryId: 'product-guides',
    category: 'Product Guides',
    image: '/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg',
    imageAlt: 'SoilCreate SCIS-IPI-03 in-place inclinometer sensor chain',
    summary: 'How permanent IPI sensor chains work inside grooved casing, how to plan sensor spacing, and when to specify SCIS-IPI-03.'
  }
]

const spanishSolutionArticles = [
  {
    title: 'Analizador Gratuito de Datos de Inclinómetro Deslizante (CSV y XLSX): Checksum, Sesgo R² y Multicampaña',
    href: '/es/solutions/analizador-gratuito-datos-inclinometro-deslizante-csv-xlsx',
    categoryId: 'product-guides',
    category: 'Guías de productos',
    image: '/images/tools/sliding-inclinometer-analyzer-preview.jpg',
    imageAlt: 'Analizador de Datos de Inclinómetro Deslizante SoilCreate V2.0 mostrando diagnóstico lineal R² y perfiles verticales',
    summary: 'Herramienta gratuita 100 % en el navegador para archivos brutos .CSV y .XLSX de SCIS-SI-01: QC A0+A180, corrección lineal R² y monitoreo multicampaña, con video demostrativo de 75 s.'
  },
  {
    title: 'Guía de Datos CSV del Inclinómetro Deslizante: A0/A180, Checksum, Profile, ProfileK y N_Profile',
    href: '/es/solutions/guia-datos-csv-inclinometro-deslizante',
    categoryId: 'product-guides',
    category: 'Guías de productos',
    image: '/images/products/sliding-inclinometer/sliding-inclinometer-blue-reel.jpg',
    imageAlt: 'Inclinómetro deslizante Bluetooth SoilCreate SCIS-SI-01 con carrete para exportación de datos CSV en sondeos',
    summary: 'Referencia columna por columna del CSV bruto de SCIS-SI-01-A / SCIS-SI-01-B: checksum A0+A180, Profile vs ProfileK y escala 2× N_Profile, con PDF gratuito de 1 página.'
  },
  {
    title: 'Inclinómetro Flexible vs Inclinómetro Tradicional: Comparativa Técnica y de Costos',
    href: '/es/solutions/inclinometro-flexible-vs-inclinometro-tradicional',
    categoryId: 'product-guides',
    category: 'Guías de productos',
    image: '/images/products/flexible-inclinometer/flexible-inclinometer-product.jpg',
    imageAlt: 'Segmentos del inclinómetro flexible SCIS-FI-02 de SoilCreate',
    summary: 'Compare matrices de inclinómetros flexibles, cadenas IPI y sondas deslizantes manuales por geometría, tubería, frecuencia de lectura y costo de ciclo de vida.'
  },
  {
    title: 'Caso de Campo: Monitoreo Automatizado de Asentamiento y Desplazamiento Profundo en Presa (Fase II)',
    href: '/es/solutions/caso-monitoreo-asentamiento-desplazamiento-presa-inclinometro-flexible',
    categoryId: 'solutions-field-notes',
    category: 'Notas de campo',
    image: '/images/solutions/dam-flexible-inclinometer-case/dam-project-valley-overview.jpg',
    imageAlt: 'Vista general del complejo hidráulico Fase II y zona de monitoreo automatizado de presa',
    summary: 'Asentamiento horizontal en coronación, sondeos profundos y comisionado 4G RS-485 con inclinómetros flexibles SCIS-FI-02-H.'
  },
  {
    title: 'Aplicaciones del Inclinómetro Flexible en Monitoreo de Riesgos Geológicos: Deslizamientos, Desprendimientos y Flujos de Detritos',
    href: '/es/solutions/aplicaciones-inclinometro-flexible-monitoreo-deslizamientos-geotecnicos',
    categoryId: 'monitoring-applications',
    category: 'Aplicaciones de monitoreo',
    image: '/images/solutions/geohazard-monitoring/landslide-slip-surface-monitoring.jpg',
    imageAlt: 'Deslizamiento de ladera de gran escala donde los inclinómetros flexibles detectan superficies de corte profundas',
    summary: 'Cómo SCIS-FI-02 ubica planos de falla de 8–15 m, corrige torsión de tubería y reduce hasta un 40 % los costos de remediación.'
  },
  {
    title: 'Controlador de Inclinómetro Flexible de Código Abierto: Firmware ESP32-S3, Modbus RTU y App Android',
    href: '/es/solutions/controlador-inclinometro-flexible-codigo-abierto-esp32-modbus',
    categoryId: 'system-integration',
    category: 'Automatización',
    image: '/images/solutions/open-source-inclinometer-controller/open-source-controller-stack.png',
    imageAlt: 'Arquitectura de código abierto del controlador de inclinómetro flexible SoilCreate: firmware ESP32-S3 y App Android Kotlin',
    summary: 'Firmware CircuitPython en ESP32-S3 (~10 μA en reposo, 2–4 canales RS-485, MQTT) y App Android Kotlin con protocolos PDF descargables.'
  },
  {
    title: 'Guía Práctica de Inclinómetro Portátil Deslizante: Lecturas A0/A180, Checksum y Control de Errores',
    href: '/es/solutions/guia-practica-inclinometro-portatil-deslizante-a0-a180',
    categoryId: 'product-guides',
    category: 'Guías de productos',
    image: '/images/products/sliding-inclinometer/high-precision-sliding-inclinometer-product.jpg',
    imageAlt: 'Inclinómetro portátil deslizante Bluetooth SCIS-SI-01 de SoilCreate',
    summary: 'Procedimiento paso a paso para lecturas A0/A180, diagnóstico de checksum, tabla de errores en campo y graficado CSV gratuito.'
  },
  {
    title: '¿Qué es un Inclinómetro Fijo (IPI)? Principio de Funcionamiento, Espaciamiento y Guía de Campo',
    href: '/es/solutions/que-es-un-inclinometro-fijo-ipi-guia-practica',
    categoryId: 'product-guides',
    category: 'Guías de productos',
    image: '/images/products/in-place-inclinometer/in-place-inclinometer-ipi-product.jpg',
    imageAlt: 'Cadena de inclinómetro fijo SCIS-IPI-03 de SoilCreate',
    summary: 'Cómo funciona una cadena IPI dentro de tubería ranurada, diseño de espaciamiento y puntos críticos de instalación.'
  },
  {
    title: 'Sistema de Monitoreo de Túneles: Convergencia, Asentamiento de Clave y Estabilidad del Macizo Rocoso',
    href: '/es/solutions/sistema-monitoreo-tuneles-convergencia-estabilidad-macizo-rocoso',
    categoryId: 'monitoring-applications',
    category: 'Aplicaciones de monitoreo',
    image: '/images/case/rail-transit/rail-transit-hero.jpg',
    imageAlt: 'Túnel ferroviario monitoreado para convergencia y estabilidad del macizo',
    summary: 'Coordine matrices flexibles en anillo, asentamiento de clave, sondeos en portales y alarmas vinculadas al avance del frente.'
  },
  {
    title: 'Sistema de Monitoreo de Salud Estructural de Puentes: Estructura y Cimentación',
    href: '/es/solutions/sistema-monitoreo-salud-estructural-puentes',
    categoryId: 'monitoring-applications',
    category: 'Aplicaciones de monitoreo',
    image: '/images/case/bridge-structure/bridge-structure-hero.jpg',
    imageAlt: 'Estructura de puente instrumentada para monitoreo estructural y de cimentación',
    summary: 'Integre sensores de superestructura con inclinación de pilas, inclinómetros IPI en estribos y matrices de inclinómetros flexibles en terraplenes de acceso.'
  },
  {
    title: 'Plan de Monitoreo de Excavaciones Profundas: Desplazamiento Horizontal, Puntales, Asentamiento y Agua Subterránea',
    href: '/es/solutions/plan-de-monitoreo-de-excavaciones-profundas',
    categoryId: 'monitoring-applications',
    category: 'Aplicaciones de monitoreo',
    image: '/images/case/deep-foundation-pit/deep-foundation-pit-hero.jpg',
    imageAlt: 'Plan de monitoreo de excavaciones profundas con inclinómetros en muro pantalla',
    summary: 'Diseñe la red de inclinómetros in situ (SCIS-IPI-03) e inclinómetros flexibles (SCIS-FI-02), frecuencias de lectura y umbrales de alarma por acumulado y velocidad.'
  },
  {
    title: 'Sistema de Monitoreo de Taludes: Desplazamiento Profundo, Lluvia y Agua Subterránea',
    href: '/es/solutions/sistema-monitoreo-taludes-desplazamiento-lluvia-agua-subterranea',
    categoryId: 'monitoring-applications',
    category: 'Aplicaciones de monitoreo',
    image: '/images/case/slope-landslide/geohazard-pipeline-monitoring.jpg',
    imageAlt: 'Estación automatizada de monitoreo de taludes y deslizamientos',
    summary: 'Correlacione perfiles profundos IPI y FI con estaciones GNSS, piezómetros de presión de poros y lluvia.'
  },
  {
    title: 'Integración de Inclinómetros RS485: Decodifique Una Respuesta Antes de Conectar el Sistema',
    href: '/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros',
    categoryId: 'automation-monitoring-technology',
    category: 'Automatización y tecnología de monitoreo',
    image: '/images/products/data-acquisition-monitoring-cloud/data-acquisition-gateway.jpg',
    imageAlt: 'Gateway de adquisición RS485 de SoilCreate',
    summary: 'Verifique mapas de registros Modbus RTU, decodificación IEEE-754 y compatibilidad de registradores antes de ordenar.'
  },
  {
    title: 'Pruebas de Aceptación IPI (FAT/SAT): Qué Acordar Antes del Envío',
    href: '/es/solutions/pruebas-aceptacion-ipi-fat-sat-antes-envio',
    categoryId: 'distributor-procurement-insights',
    category: 'Distribuidores y compras técnicas',
    image: '/images/products/in-place-inclinometer/in-place-inclinometer-sensor-chain.jpg',
    imageAlt: 'Cadena SCIS-IPI-03 para pruebas de aceptación en fábrica y sitio',
    summary: 'Defina registros de calibración por serie, verificación en fábrica y entregables reproducibles antes del despacho.'
  },
  {
    title: 'Costos de Monitoreo con Inclinómetro: Compare Cotizaciones con el Mismo Alcance',
    href: '/es/solutions/costos-monitoreo-inclinometro-comparar-cotizaciones',
    categoryId: 'distributor-procurement-insights',
    category: 'Distribuidores y compras técnicas',
    image: '/images/products/in-place-inclinometer/in-place-inclinometer-bundle.jpg',
    imageAlt: 'Conjunto de sensores inclinómétricos SoilCreate para planificación presupuestaria',
    summary: 'Compare ofertas manuales y automatizadas con un presupuesto ejemplo a dos años y una tabla RFQ de seis partidas.'
  },
  {
    title: 'Monitoreo de Excavación Profunda con IPI: Datos de Primera Mano del Incidente en la Estación Huajiachi',
    href: '/es/solutions/deep-excavation-monitoring-huajiachi-station-es',
    categoryId: 'solutions-field-notes',
    category: 'Soluciones y notas de campo',
    image: '/images/solutions/deep-excavation-monitoring-huajiachi-station/hero.webp',
    imageAlt: 'Monitoreo de excavación profunda IPI que muestra la deformación del muro de contención y el movimiento profundo en la Estación Huajiachi',
    summary: 'Vea cómo el monitoreo IPI capturó la deformación de una excavación profunda en la Estación Huajiachi, incluyendo una zona de deformación de 31 m y desplazamiento cercano a 70 mm.'
  }
]

const displayedArticles = computed(() => isSpanish.value ? spanishSolutionArticles : articles)

const categoryCounts = computed(() => {
  const counts = { all: displayedArticles.value.length }
  for (const article of displayedArticles.value) {
    counts[article.categoryId] = (counts[article.categoryId] || 0) + 1
  }
  return counts
})

const searchText = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

const filteredArticles = computed(() => {
  const query = searchText(searchQuery.value)
  let scopedArticles = activeCategory.value === 'all'
    ? displayedArticles.value
    : displayedArticles.value.filter((article) => article.categoryId === activeCategory.value)

  if (activeProduct.value !== 'all' && productRegex[activeProduct.value]) {
    const rx = productRegex[activeProduct.value]
    scopedArticles = scopedArticles.filter((article) => rx.test(`${article.title} ${article.summary} ${article.href}`))
  }

  if (!query) return scopedArticles

  const terms = query.split(' ')
  return scopedArticles.filter((article) => {
    const text = searchText([article.title, article.summary, article.category, article.href, article.imageAlt].join(' '))
    return terms.every(term => text.includes(term))
  })
})

const featuredHrefs = computed(() => isSpanish.value
  ? [
      '/es/solutions/caso-monitoreo-asentamiento-desplazamiento-presa-inclinometro-flexible',
      '/es/solutions/controlador-inclinometro-flexible-codigo-abierto-esp32-modbus',
    ]
  : [
      '/solutions/dam-settlement-deep-displacement-flexible-inclinometer-case',
      '/solutions/open-source-flexible-inclinometer-controller-esp32-modbus',
    ])

const showFeatured = computed(() => viewMode.value === 'list' && activeCategory.value === 'all' && activeProduct.value === 'all' && !searchQuery.value.trim() && filteredArticles.value.length > 4)
const featuredArticles = computed(() => {
  if (!showFeatured.value) return []
  const picked = featuredHrefs.value
    .map(href => filteredArticles.value.find(a => a.href === href))
    .filter(Boolean)
  return picked.length === 2 ? picked : filteredArticles.value.slice(0, 2)
})
const listArticles = computed(() => {
  if (!showFeatured.value) return filteredArticles.value
  const featSet = new Set(featuredArticles.value.map(a => a.href))
  return filteredArticles.value.filter(a => !featSet.has(a.href))
})

const setCategory = (categoryId) => {
  activeCategory.value = categoryId
}

const submitSubscribe = async () => {
  subscribing.value = true
  subscribeStatus.value = ''

  try {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        _subject: 'Solutions Subscription',
        subject: 'Solutions Subscription',
        form_name: 'case_study_subscription',
        recipient: contactEmail,
        email: subscriberEmail.value
      })
    })

    if (!response.ok) throw new Error('Subscription failed')

    trackEvent('sign_up', {
      form_name: 'case_study_subscription'
    })
    subscriberEmail.value = ''
    subscribeStatusType.value = 'success'
    subscribeStatus.value = copy.value.subscribed
  } catch (error) {
    subscribeStatusType.value = 'error'
    subscribeStatus.value = copy.value.failed
  } finally {
    subscribing.value = false
  }
}
</script>


<template>
  <div class="sc-cs-hero">
    <div class="sc-cs-hero-inner">
      <h1>{{ copy.heroTitle }}</h1>
      <div class="sc-heading-line"></div>
      <p>{{ copy.heroIntro }}</p>
      <form class="sc-cs-subscribe" @submit.prevent="submitSubscribe">
        <label for="case-study-subscribe">{{ copy.subscribeLabel }}</label>
        <div class="sc-cs-subscribe-row">
          <input
            id="case-study-subscribe"
            v-model="subscriberEmail"
            type="email"
            name="email"
            :placeholder="copy.emailPlaceholder"
            autocomplete="email"
            required
          />
          <button type="submit" :disabled="subscribing">
            {{ subscribing ? copy.loading : copy.subscribe }}
          </button>
        </div>
        <p v-if="subscribeStatus" class="sc-cs-subscribe-status" :class="subscribeStatusType">
          {{ subscribeStatus }}
        </p>
      </form>
    </div>
  </div>

  <div class="sc-container sc-news-container">
    <div class="sc-catalog-layout sc-news-layout">
      <aside class="sc-sidebar sc-news-sidebar" :aria-label="copy.sidebarAria">
        <div class="sc-sidebar-header">{{ copy.sidebar }}</div>
        <div class="sc-news-search">
          <label for="solutions-search">{{ copy.searchLabel }}</label>
          <div class="sc-news-search-control">
            <span class="sc-news-search-icon" aria-hidden="true">⌕</span>
            <input
              id="solutions-search"
              v-model="searchQuery"
              type="search"
              :placeholder="copy.searchPlaceholder"
              autocomplete="off"
            />
            <button v-if="searchQuery" type="button" class="sc-news-search-clear" :aria-label="isSpanish ? 'Borrar búsqueda' : 'Clear search'" @click="searchQuery = ''">×</button>
          </div>
        </div>
        <ul class="sc-category-list">
          <li class="sc-has-submenu">
            <button
              class="sc-category-title"
              :class="{ active: activeCategory === 'all' }"
              type="button"
              @click="setCategory('all')"
            >
              {{ copy.allNews }} ({{ categoryCounts.all }})
            </button>
            <ul class="sc-submenu">
              <li v-for="category in localizedCategories" :key="category.id">
                <button
                  class="sc-sub-item"
                  :class="{ active: activeCategory === category.id }"
                  type="button"
                  @click="setCategory(category.id)"
                >
                  {{ category.displayLabel }}
                  <span v-if="categoryCounts[category.id]">({{ categoryCounts[category.id] }})</span>
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </aside>

      <section class="sc-product-grid-area sc-news-grid-area">
        <!-- 顶部筛选与视图切换栏 -->
        <div class="sc-sol-toolbar">
          <div class="sc-sol-pills" role="group" :aria-label="isSpanish ? 'Filtrar por producto' : 'Filter by product'">
            <button
              v-for="pf in productFilters"
              :key="pf.id"
              type="button"
              class="sc-sol-pill"
              :class="{ active: activeProduct === pf.id }"
              @click="activeProduct = pf.id"
            >
              {{ pf.label }}
            </button>
          </div>
          <div class="sc-sol-view-switch" role="group" :aria-label="isSpanish ? 'Vista' : 'View mode'">
            <span class="sc-sol-count">{{ filteredArticles.length }} {{ isSpanish ? 'artículos' : 'articles' }}</span>
            <button type="button" :class="{ active: viewMode === 'list' }" @click="viewMode = 'list'">
              {{ isSpanish ? 'Lista' : 'List' }}
            </button>
            <button type="button" :class="{ active: viewMode === 'grid' }" @click="viewMode = 'grid'">
              {{ isSpanish ? 'Tarjetas' : 'Cards' }}
            </button>
          </div>
        </div>

        <template v-if="filteredArticles.length">
          <!-- 精选区：仅展示最新 2 篇带独家实拍/架构图的重磅文章 -->
          <div v-if="featuredArticles.length" class="sc-sol-featured">
            <div class="sc-sol-section-label">{{ isSpanish ? 'Destacados recientes' : 'Featured Technical Notes' }}</div>
            <div class="sc-sol-featured-grid">
              <a v-for="article in featuredArticles" :key="article.href" :href="article.href" class="sc-sol-feat-card">
                <div class="sc-sol-feat-img">
                  <img :src="article.image" :alt="article.imageAlt" width="480" height="270" loading="eager" decoding="async">
                  <span class="sc-cs-tag">{{ article.category }}</span>
                </div>
                <div class="sc-sol-feat-body">
                  <h3>{{ article.title }}</h3>
                  <p>{{ article.summary }}</p>
                  <span class="sc-cs-readmore">{{ copy.readArticle }}</span>
                </div>
              </a>
            </div>
          </div>

          <!-- 默认清爽工程列表模式（消除重复配图，一屏可扫 7–8 篇） -->
          <div v-if="viewMode === 'list'" class="sc-sol-list-wrap">
            <div v-if="featuredArticles.length" class="sc-sol-section-label">
              {{ isSpanish ? 'Biblioteca técnica completa' : 'All Technical Guides & Field Notes' }}
            </div>
            <div class="sc-sol-list">
              <a v-for="article in listArticles" :key="article.href" :href="article.href" class="sc-sol-row">
                <div class="sc-sol-row-main">
                  <span class="sc-sol-cat">{{ article.category }}</span>
                  <h3>{{ article.title }}</h3>
                  <p>{{ article.summary }}</p>
                </div>
                <span class="sc-sol-row-cta">{{ copy.readArticle }}</span>
              </a>
            </div>
          </div>

          <!-- 备选卡片模式 -->
          <div v-else class="sc-cs-grid sc-cs-grid--sidebar">
            <a v-for="article in filteredArticles" :key="article.href" :href="article.href" class="sc-cs-card">
              <div class="sc-cs-img">
                <img
                  :src="article.image"
                  :alt="article.imageAlt"
                  width="480"
                  height="300"
                  loading="lazy"
                  decoding="async"
                >
                <span class="sc-cs-tag">{{ article.category }}</span>
              </div>
              <div class="sc-cs-content">
                <h3>{{ article.title }}</h3>
                <p>{{ article.summary }}</p>
                <span class="sc-cs-readmore">{{ copy.readArticle }}</span>
              </div>
            </a>
          </div>
        </template>
        <div v-else class="sc-news-empty">
          <h2>{{ copy.emptyTitle }}</h2>
          <p>{{ copy.emptyCopy }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.sc-sol-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid #e2e8f0;
}
.sc-sol-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.sc-sol-pill {
  border: 1px solid #d5dfe3;
  background: #fff;
  color: #334155;
  border-radius: 999px;
  padding: 6px 13px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all .15s ease;
}
.sc-sol-pill:hover {
  border-color: #d96b27;
  color: #d96b27;
}
.sc-sol-pill.active {
  background: #1e2d35;
  border-color: #1e2d35;
  color: #fff;
}
.sc-sol-view-switch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sc-sol-count {
  font-size: 12.5px;
  color: #64748b;
  margin-right: 6px;
}
.sc-sol-view-switch button {
  border: 1px solid #d5dfe3;
  background: #fff;
  color: #475569;
  border-radius: 6px;
  padding: 5px 11px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.sc-sol-view-switch button.active {
  background: #d96b27;
  border-color: #d96b27;
  color: #fff;
}
.sc-sol-section-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #64748b;
  margin-bottom: 12px;
}
.sc-sol-featured {
  margin-bottom: 26px;
}
.sc-sol-featured-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
.sc-sol-feat-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease;
}
.sc-sol-feat-card:hover {
  transform: translateY(-2px);
  border-color: #d96b27;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
}
.sc-sol-feat-img {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #f1f5f9;
}
.sc-sol-feat-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.sc-sol-feat-img .sc-cs-tag {
  font-size: 11px;
  padding: 4px 10px;
  max-width: calc(100% - 24px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sc-sol-feat-body {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
.sc-sol-feat-body h3 {
  margin: 0;
  font-size: 17px;
  line-height: 1.38;
  color: #1e293b;
}
.sc-sol-feat-body p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: #475569;
  flex: 1;
}
.sc-sol-list {
  display: flex;
  flex-direction: column;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #fff;
  overflow: hidden;
}
.sc-sol-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 16px 20px;
  border-bottom: 1px solid #edf2f7;
  text-decoration: none;
  color: inherit;
  transition: background .15s ease;
}
.sc-sol-row:last-child {
  border-bottom: none;
}
.sc-sol-row:hover {
  background: #f8fafc;
}
.sc-sol-row:hover h3 {
  color: #d96b27;
}
.sc-sol-row-main {
  min-width: 0;
  flex: 1;
}
.sc-sol-cat {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #c2571a;
  background: #fff3eb;
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 6px;
}
.sc-sol-row-main h3 {
  margin: 0 0 5px;
  font-size: 16px;
  line-height: 1.38;
  color: #0f172a;
  font-weight: 700;
  transition: color .15s ease;
}
.sc-sol-row-main p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.5;
  color: #475569;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.sc-sol-row-cta {
  flex-shrink: 0;
  font-size: 12.5px;
  font-weight: 700;
  color: #1e2d35;
  white-space: nowrap;
}
.sc-sol-row:hover .sc-sol-row-cta {
  color: #d96b27;
}
@media (max-width: 820px) {
  .sc-sol-featured-grid {
    grid-template-columns: 1fr;
  }
  .sc-sol-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
