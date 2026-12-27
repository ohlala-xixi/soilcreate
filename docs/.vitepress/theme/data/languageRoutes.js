export const englishToSpanishRoutes = [
  ['/', '/es/'],
  ['/about', '/es/about'],
  ['/products/', '/es/products/'],
  ['/products/inclinometer-selector', '/es/products/inclinometer-selector'],
  ['/downloads/', '/es/downloads/'],
  ['/media/', '/es/media/'],
  ['/cases', '/es/cases'],
  ['/cases/deep-foundation-pit', '/es/cases/deep-foundation-pit'],
  ['/cases/rail-transit', '/es/cases/rail-transit'],
  ['/cases/slope-landslide', '/es/cases/slope-landslide'],
  ['/cases/water-dam', '/es/cases/water-dam'],
  ['/cases/tunnel-convergence', '/es/cases/tunnel-convergence'],
  ['/cases/bridge-structure', '/es/cases/bridge-structure'],
  ['/solutions/', '/es/solutions/'],
  ['/solutions/deep-excavation-monitoring-huajiachi-station', '/es/solutions/deep-excavation-monitoring-huajiachi-station-es'],
  ['/solutions/deep-excavation-horizontal-displacement-monitoring-strut-force-settlement-groundwater', '/es/solutions/plan-de-monitoreo-de-excavaciones-profundas'],
  ['/solutions/flexible-inclinometer-vs-traditional-inclinometer', '/es/solutions/inclinometro-flexible-vs-inclinometro-tradicional'],
  ['/solutions/what-is-an-in-place-inclinometer-ipi-a-practical-guide-for-geotechnical-monitoring', '/es/solutions/que-es-un-inclinometro-fijo-ipi-guia-practica'],
  ['/solutions/tunnel-monitoring-system-how-to-track-convergence-and-rock-mass-stability-over-time', '/es/solutions/sistema-monitoreo-tuneles-convergencia-estabilidad-macizo-rocoso'],
  ['/solutions/bridge-health-monitoring-system-what-to-track-from-construction-to-operation', '/es/solutions/sistema-monitoreo-salud-estructural-puentes'],
  ['/solutions/slope-monitoring-system-how-deep-displacement-rainfall-and-groundwater-work-together', '/es/solutions/sistema-monitoreo-taludes-desplazamiento-lluvia-agua-subterranea'],
  ['/solutions/rs485-modbus-inclinometer-register-map-compatibility', '/es/solutions/integracion-inclinometro-rs485-modbus-mapa-registros'],
  ['/solutions/ipi-factory-site-acceptance-test-evidence', '/es/solutions/pruebas-aceptacion-ipi-fat-sat-antes-envio'],
  ['/solutions/inclinometer-monitoring-total-cost-ownership-worksheet', '/es/solutions/costos-monitoreo-inclinometro-comparar-cotizaciones'],
  ['/solutions/portable-inclinometer-a0-a180-checksum-field-guide', '/es/solutions/guia-practica-inclinometro-portatil-deslizante-a0-a180'],
  ['/contact', '/es/contact'],
  ['/privacy', '/es/privacy'],
  ['/terms', '/es/terms'],
  ['/products/deformation-monitoring/in-place-inclinometer', '/es/products/deformation-monitoring/in-place-inclinometer'],
  ['/products/deformation-monitoring/flexible-inclinometer', '/es/products/deformation-monitoring/flexible-inclinometer'],
  ['/products/deformation-monitoring/sliding-inclinometer', '/es/products/deformation-monitoring/sliding-inclinometer']
]

export const normalizeRoute = (route) => {
  if (!route) return '/'
  const pathname = route.split(/[?#]/, 1)[0].replace(/\.html$/, '')
  return pathname.replace(/\/+$/, '') || '/'
}

export const englishToSpanishRouteMap = new Map(englishToSpanishRoutes.map(([english, spanish]) => [normalizeRoute(english), spanish]))
export const spanishToEnglishRouteMap = new Map(englishToSpanishRoutes.map(([english, spanish]) => [normalizeRoute(spanish), english]))

export const getEnglishRoute = (route) => spanishToEnglishRouteMap.get(normalizeRoute(route))
export const getSpanishRoute = (route) => englishToSpanishRouteMap.get(normalizeRoute(route))
