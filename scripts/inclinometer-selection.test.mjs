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
  assert.deepEqual(result.options, ['ipi', 'flexible'])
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
