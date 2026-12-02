import { inclinometerModelCodes as codes } from './inclinometerSpecifications.js'

export const selectorRoute = (locale) => `${locale === 'es' ? '/es' : ''}/products/inclinometer-selector`
export const productRoute = (id, locale) => `${locale === 'es' ? '/es' : ''}/products/deformation-monitoring/${id}`

export const selectionGroups = ['site', 'instrument', 'delivery']

export const choices = {
  project: ['excavation', 'slope', 'dam', 'tunnel', 'rail', 'bridge', 'other'],
  geometry: ['grooved', 'smooth', 'borehole', 'horizontal', 'ring'],
  duration: ['underYear', 'oneToFive', 'overFive'],
  data: ['manual', 'automated', 'layered', 'profile3d', 'integration', 'offline'],
  reuse: ['portable', 'recover', 'reconfigure', 'permanent'],
  rod: ['carbon', 'metal', 'any'],
  specs: ['resolution', 'accuracy', 'repeatability', 'range', 'sampling'],
  grade: ['baseline', 'routine'],
  resolutionTarget: ['standardResolution', 'fineResolution'],
  temperature: ['temperatureRequired'],
  environment: ['standardEnvironment', 'hydroEnvironment'],
  water: ['dry', 'submerged', 'highPressure'],
  crew: ['solo', 'pair', 'flexibleCrew'],
  arrival: ['week', 'month', 'planned']
}

export const models = {
  sliding: { id: 'sliding-inclinometer' },
  ipi: { id: 'in-place-inclinometer' },
  flexible: { id: 'flexible-inclinometer' }
}

export const verticalGeometries = ['grooved', 'smooth', 'borehole']
const supported = {
  geometry: {
    grooved: ['sliding', 'ipi', 'flexible'],
    smooth: ['flexible'],
    horizontal: ['flexible'],
    ring: ['flexible']
  },
  data: {
    manual: ['sliding'],
    automated: ['ipi', 'flexible'],
    layered: ['ipi'],
    profile3d: ['flexible'],
    integration: ['ipi', 'flexible'],
    offline: ['ipi', 'flexible']
  },
  reuse: { portable: ['sliding'], reconfigure: ['flexible'], permanent: ['ipi', 'flexible'] },
  rod: { carbon: ['ipi'] }
}

function readLength(value, units, defaultUnit) {
  const match = value?.trim().match(/^(\d+(?:[.,]\d+)?)\s*([a-z]+|['"′″])?$/i)
  if (!match) return undefined
  const unit = match[2]?.toLowerCase() || defaultUnit
  const length = Number(match[1].replace(',', '.')) * units[unit]
  return Number.isFinite(length) && length > 0 ? length : undefined
}

export function selectInclinometer(answers) {
  let options = Object.keys(models)
  const reasons = []
  const checks = new Set()
  for (const [field, rules] of Object.entries(supported)) {
    const value = answers[field]
    if (Object.hasOwn(rules, value)) {
      options = options.filter((option) => rules[value].includes(option))
      reasons.push(value)
    }
  }

  if (!answers.geometry || answers.geometry === 'borehole') checks.add('confirmGeometry')
  if (!answers.data) checks.add('confirmData')
  if (answers.data === 'integration') checks.add('confirmIntegration')
  if (answers.data === 'offline') checks.add('confirmOffline')
  if (answers.duration === 'underYear') checks.add('confirmShortTerm')
  if (answers.duration === 'overFive' || answers.duration === 'oneToFive') checks.add('confirmService')
  if (['recover', 'reconfigure'].includes(answers.reuse)) checks.add('confirmRecovery')
  if (answers.reuse === 'permanent' && answers.data === 'manual') checks.add('confirmPermanent')
  if (answers.rod === 'metal') checks.add('confirmRod')
  if (answers.specs || answers.details?.trim()) checks.add('confirmSpec')
  if (['submerged', 'highPressure'].includes(answers.water)) checks.add('confirmWater')
  if (['solo', 'pair'].includes(answers.crew)) checks.add('confirmCrew')
  if (answers.arrival || answers.arrivalDate) checks.add('confirmArrival')

  const vertical = verticalGeometries.includes(answers.geometry)
  const manual = answers.data === 'manual' || answers.reuse === 'portable'
  const automated = Boolean(answers.data && answers.data !== 'manual')
  const depth = readLength(answers.depth, { m: 1, ft: 0.3048, "'": 0.3048, '′': 0.3048 }, 'm')
  if ((vertical || manual) && answers.depth?.trim() && depth === undefined) checks.add('confirmDepthFormat')

  if (manual && options.includes('sliding')) {
    checks.add('confirmSlidingCasing')
    const casing = readLength(answers.casing, { mm: 1, in: 25.4, '"': 25.4, '″': 25.4 }, 'mm')
    if (casing !== undefined && Math.abs(casing - 70) > 0.2) {
      options = []
      checks.add('confirmIncompatibleCasing')
    }
    if (depth > 180) {
      options = []
      checks.add('confirmManualDepthLimit')
    } else if (depth > 100) {
      checks.add('confirmCustomCable')
    } else if (depth > 50) {
      checks.add('confirmLongCable')
    }
  }

  if (vertical && automated && depth > 150) {
    if (options.includes('ipi') && answers.reuse !== 'recover') {
      options = ['ipi']
      reasons.push('deepVertical')
    } else if (options.length) {
      options = []
      checks.add('confirmDeepLayout')
    }
  } else if (vertical && automated && options.includes('flexible') && options.includes('ipi')) {
    if (answers.reuse === 'recover') {
      options = ['flexible']
      reasons.push('recover')
    } else if (answers.duration === 'overFive') {
      options = ['ipi']
      reasons.push('overFive')
    }
  }

  if (answers.temperature === 'temperatureRequired') {
    if (manual) {
      options = []
      checks.add('confirmManualTemperature')
    } else if (options.some(model => model !== 'sliding')) {
      checks.add('confirmTemperatureOption')
      options = options.filter(model => model !== 'sliding')
    }
  }

  const variants = {}
  if (options.includes('sliding')) {
    if (answers.grade === 'baseline' || answers.resolutionTarget === 'fineResolution') {
      variants.sliding = ['slidingA']
    } else if (answers.grade === 'routine') {
      variants.sliding = ['slidingB']
    } else {
      variants.sliding = ['slidingA', 'slidingB']
    }
    if (answers.grade === 'baseline' || variants.sliding.includes('slidingB') && answers.grade === 'routine') {
      reasons.push(answers.grade)
    }
    if (answers.resolutionTarget === 'fineResolution') reasons.push('fineResolution')
  }
  if (options.includes('ipi')) {
    variants.ipi = ['ipiStandard']
    if (answers.duration === 'overFive' || answers.duration === 'oneToFive') checks.add('confirmElectrolyteOption')
  }
  if (options.includes('flexible')) {
    const hydro = answers.environment === 'hydroEnvironment' ||
      (answers.project === 'dam' && answers.environment !== 'standardEnvironment')
    variants.flexible = [hydro ? 'flexibleHydro' : 'flexibleStandard']
    if (hydro) checks.add('confirmHydroConfig')
    if (vertical && depth === undefined && automated) checks.add('confirmVerticalDepth')
  }
  if (answers.resolutionTarget === 'fineResolution' && (variants.ipi || variants.flexible)) {
    checks.add('confirmCustomResolution')
  }

  const hasBasis = Boolean(answers.geometry || answers.data || answers.reuse === 'portable'
    || answers.reuse === 'reconfigure' || answers.reuse === 'permanent' || answers.rod === 'carbon')
  const state = !options.length ? 'conflict' : !hasBasis ? 'start' : options.length === 1 ? 'match' : 'compare'
  const visibleOptions = ['match', 'compare'].includes(state) ? options : []
  return {
    options: visibleOptions,
    variants: Object.fromEntries(visibleOptions.map(model => [model, variants[model].map(key => ({ key, code: codes[key] }))])),
    reasons,
    checks: [...checks],
    state
  }
}
