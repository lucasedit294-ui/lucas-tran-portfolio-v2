import test from 'node:test'
import assert from 'node:assert/strict'
import { computeSaigonSkyState, getSaigonTimeInfo } from './saigonTime'

test('classifies dawn, day, sunset, and night phases accurately for Saigon', () => {
  assert.equal(computeSaigonSkyState(5, 29).phase, 'night')
  assert.equal(computeSaigonSkyState(5, 30).phase, 'dawn')
  assert.equal(computeSaigonSkyState(6, 45).phase, 'dawn')
  assert.equal(computeSaigonSkyState(7, 0).phase, 'day')
  assert.equal(computeSaigonSkyState(12, 0).phase, 'day')
  assert.equal(computeSaigonSkyState(16, 59).phase, 'day')
  assert.equal(computeSaigonSkyState(17, 0).phase, 'sunset')
  assert.equal(computeSaigonSkyState(18, 29).phase, 'sunset')
  assert.equal(computeSaigonSkyState(18, 30).phase, 'night')
  assert.equal(computeSaigonSkyState(23, 15).phase, 'night')
  assert.equal(computeSaigonSkyState(2, 0).phase, 'night')
})

test('computes sunProgress and moonProgress along valid [0, 1] arcs', () => {
  const noon = computeSaigonSkyState(12, 0)
  assert.equal(noon.isNight, false)
  assert.equal(noon.sunProgress, 0.5)

  const midnight = computeSaigonSkyState(0, 0)
  assert.equal(midnight.isNight, true)
  assert.equal(midnight.moonProgress, 0.5)

  const eveningStart = computeSaigonSkyState(18, 30)
  assert.equal(eveningStart.isNight, true)
  assert.equal(eveningStart.moonProgress, 0)
})

test('getSaigonTimeInfo converts UTC timestamps to Asia/Ho_Chi_Minh (GMT+7)', () => {
  // 2026-06-15T15:00:00Z -> 22:00:00 in Saigon (night)
  const nightUtc = new Date('2026-06-15T15:00:00Z')
  const nightInfo = getSaigonTimeInfo(nightUtc)
  assert.equal(nightInfo.hours, 22)
  assert.equal(nightInfo.clockShort, '22:00')
  assert.equal(nightInfo.phase, 'night')
  assert.equal(nightInfo.isNight, true)

  // 2026-06-15T04:30:00Z -> 11:30:00 in Saigon (day)
  const dayUtc = new Date('2026-06-15T04:30:00Z')
  const dayInfo = getSaigonTimeInfo(dayUtc)
  assert.equal(dayInfo.hours, 11)
  assert.equal(dayInfo.clockShort, '11:30')
  assert.equal(dayInfo.phase, 'day')
  assert.equal(dayInfo.isNight, false)
})
