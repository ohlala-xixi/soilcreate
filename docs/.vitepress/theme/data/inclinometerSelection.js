export const selectorRoute = (locale) => `${locale === 'es' ? '/es' : ''}/products/inclinometer-selector`
export const productRoute = (id, locale) => `${locale === 'es' ? '/es' : ''}/products/deformation-monitoring/${id}`

export const selectionGroups = ['site', 'instrument', 'delivery']

export const choices = {
  project: ['excavation', 'slope', 'dam', 'tunnel', 'rail', 'bridge', 'other'],
  geometry: ['grooved', 'smooth', 'borehole', 'horizontal', 'ring'],
  duration: ['underYear', 'oneToFive', 'overFive'],
  data: ['manual', 'automated', 'profile3d', 'integration', 'offline'],
  reuse: ['portable', 'recover', 'reconfigure', 'permanent'],
  rod: ['carbon', 'metal', 'any'],
  specs: ['resolution', 'accuracy', 'repeatability', 'range', 'sampling'],
  water: ['dry', 'submerged', 'highPressure'],
  crew: ['solo', 'pair', 'flexibleCrew'],
  arrival: ['week', 'month', 'planned']
}

export const models = {
  sliding: { id: 'sliding-inclinometer', code: 'SCIS Series' },
  ipi: { id: 'in-place-inclinometer', code: 'SCIS-IPI-03' },
  flexible: { id: 'flexible-inclinometer', code: 'SCIS-FI-02' }
}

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
    profile3d: ['flexible'],
    integration: ['ipi', 'flexible'],
    offline: ['ipi', 'flexible']
  },
  reuse: { portable: ['sliding'], reconfigure: ['flexible'], permanent: ['ipi', 'flexible'] },
  rod: { carbon: ['ipi'] }
}

export function selectInclinometer(answers) {
  let options = Object.keys(models)
  const reasons = []
  const checks = new Set()
  for (const [field, rules] of Object.entries(supported)) {
    const value = answers[field]
    if (Object.hasOwn(rules, value)) {
      const matches = rules[value]
      options = options.filter((option) => matches.includes(option))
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

  const hasBasis = Boolean(answers.geometry || answers.data || answers.reuse === 'portable'
    || answers.reuse === 'reconfigure' || answers.reuse === 'permanent' || answers.rod === 'carbon')
  const needsReview = !options.length || checks.has('confirmPermanent')
  return {
    options: needsReview || !hasBasis ? [] : options,
    reasons,
    checks: [...checks],
    state: needsReview ? 'conflict' : !hasBasis ? 'start' : options.length === 1 ? 'match' : 'compare'
  }
}
