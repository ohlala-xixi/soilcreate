import test from 'node:test'
import assert from 'node:assert/strict'
import { choices, selectInclinometer } from '../docs/.vitepress/theme/data/inclinometerSelection.js'
import { selectionCopy } from '../docs/.vitepress/theme/data/inclinometerSelectionCopy.js'

test('respects layout, data and reuse requirements before suggesting an instrument', () => {
  assert.equal(selectInclinometer({ project: 'tunnel', duration: 'overFive' }).state, 'start')
  assert.deepEqual(selectInclinometer({ geometry: 'grooved', data: 'manual', reuse: 'portable' }).options, ['sliding'])
  assert.deepEqual(selectInclinometer({ geometry: 'grooved', data: 'automated', rod: 'carbon' }).options, ['ipi'])
  assert.deepEqual(selectInclinometer({ geometry: 'ring', data: 'profile3d', reuse: 'reconfigure' }).options, ['flexible'])
  assert.deepEqual(selectInclinometer({ geometry: 'horizontal', data: 'automated' }).options, ['flexible'])
  assert.deepEqual(selectInclinometer({ geometry: 'grooved', data: 'automated' }).options, ['ipi', 'flexible'])
})

test('incompatible requirements cannot produce a standard recommendation', () => {
  for (const input of [
    { geometry: 'horizontal', rod: 'carbon' },
    { geometry: 'smooth', data: 'manual' },
    { data: 'manual', reuse: 'permanent' },
    { data: 'offline', reuse: 'portable' }
  ]) {
    const result = selectInclinometer(input)
    assert.equal(result.state, 'conflict')
    assert.deepEqual(result.options, [])
  }
})

test('selection prompts for engineering and delivery checks without certifying them', () => {
  const result = selectInclinometer({
    geometry: 'borehole', data: 'offline', reuse: 'recover', rod: 'metal',
    specs: 'resolution', water: 'highPressure', duration: 'overFive',
    arrivalDate: '2026-12-20', crew: 'solo'
  })
  assert.deepEqual(result.options, ['flexible'])
  for (const key of ['confirmGeometry','confirmOffline','confirmRecovery','confirmRod','confirmSpec',
    'confirmWater','confirmService','confirmArrival','confirmCrew']) assert.ok(result.checks.includes(key), key)
  for (const copy of Object.values(selectionCopy)) {
    for (const [key, values] of Object.entries(choices)) {
      assert.ok(copy.labels[key])
      assert.ok(values.every(value => copy.values[value]), key)
    }
    assert.ok(result.checks.every(key => copy.review[key]))
  }
})

test('uses vertical depth, survey grade and cable limits from the final guide', () => {
  const vertical = { geometry: 'grooved', data: 'automated' }
  assert.deepEqual(selectInclinometer({ ...vertical, depth: '150 m' }).options, ['ipi', 'flexible'])
  for (const depth of ['150,1 m', '500 ft']) {
    const deep = selectInclinometer({ ...vertical, depth })
    assert.deepEqual(deep.variants.ipi.map(model => model.code), ['SCIS-IPI-03'])
    assert.ok(deep.reasons.includes('deepVertical'))
  }
  assert.equal(selectInclinometer({ ...vertical, depth: '160 m', data: 'profile3d' }).state, 'conflict')
  assert.equal(selectInclinometer({ ...vertical, depth: '160 m', reuse: 'recover' }).state, 'conflict')
  assert.ok(selectInclinometer({ ...vertical, depth: '150–170 m' }).checks.includes('confirmDepthFormat'))
  assert.deepEqual(selectInclinometer({ ...vertical, depth: '150 m', data: 'layered' }).options, ['ipi'])

  const manual = { geometry: 'grooved', data: 'manual', casing: '2.75 in' }
  assert.deepEqual(selectInclinometer(manual).variants.sliding.map(model => model.code), ['SCIS-SI-01-A', 'SCIS-SI-01-B'])
  assert.deepEqual(selectInclinometer({ ...manual, grade: 'baseline' }).variants.sliding.map(model => model.code), ['SCIS-SI-01-A'])
  assert.deepEqual(selectInclinometer({ ...manual, grade: 'routine' }).variants.sliding.map(model => model.code), ['SCIS-SI-01-B'])
  assert.deepEqual(selectInclinometer({ ...manual, grade: 'routine', resolutionTarget: 'fineResolution' }).variants.sliding.map(model => model.code), ['SCIS-SI-01-A'])
  assert.ok(selectInclinometer({ ...manual, depth: '51 m' }).checks.includes('confirmLongCable'))
  assert.ok(selectInclinometer({ ...manual, depth: '180 m' }).checks.includes('confirmCustomCable'))
  assert.equal(selectInclinometer({ ...manual, depth: '181 m' }).state, 'conflict')
  assert.equal(selectInclinometer({ ...manual, casing: '60 mm' }).state, 'conflict')
})

test('distinguishes hydro variants and optional configurations', () => {
  const horizontal = { geometry: 'horizontal', data: 'automated', depth: '200 m' }
  const hydro = selectInclinometer({
    ...horizontal, project: 'dam', temperature: 'temperatureRequired', resolutionTarget: 'fineResolution'
  })
  assert.deepEqual(hydro.variants.flexible.map(model => model.code), ['SCIS-FI-02-H'])
  assert.ok(hydro.checks.includes('confirmHydroConfig'))
  assert.ok(hydro.checks.includes('confirmCustomResolution'))
  assert.ok(hydro.checks.includes('confirmTemperatureOption'))
  assert.deepEqual(selectInclinometer(horizontal).variants.flexible.map(model => model.code), ['SCIS-FI-02'])
  assert.deepEqual(selectInclinometer({
    ...horizontal, project: 'dam', environment: 'standardEnvironment'
  }).variants.flexible.map(model => model.code), ['SCIS-FI-02'])
  const ipi = selectInclinometer({ geometry: 'grooved', data: 'automated', duration: 'overFive', depth: '120 m' })
  assert.deepEqual(ipi.options, ['ipi'])
  assert.ok(ipi.checks.includes('confirmElectrolyteOption'))
  for (const copy of Object.values(selectionCopy)) {
    for (const { variants, reasons, checks } of [hydro, ipi]) {
      assert.ok(Object.values(variants).flat().every(({ key }) => copy.variantNames[key]))
      assert.ok(reasons.every(key => copy.values[key]))
      assert.ok(checks.every(key => copy.review[key]))
    }
  }
})
