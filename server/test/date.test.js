const test = require('node:test')
const assert = require('node:assert/strict')
const { isDayString, addDays, dayDiff, resolveDay } = require('../src/utils/date')

test('isDayString accepts real dates only', () => {
  assert.equal(isDayString('2026-11-21'), true)
  assert.equal(isDayString('2026-02-30'), false)
  assert.equal(isDayString('21-11-2026'), false)
  assert.equal(isDayString(undefined), false)
})

test('addDays and dayDiff work across month ends', () => {
  assert.equal(addDays('2026-11-30', 1), '2026-12-01')
  assert.equal(addDays('2026-03-01', -1), '2026-02-28')
  assert.equal(dayDiff('2026-11-21', '2026-11-18'), 3)
})

test('resolveDay trusts a client day within one day of the server day', () => {
  const now = new Date('2026-11-21T23:30:00Z')
  assert.equal(resolveDay('2026-11-22', now), '2026-11-22')
  assert.equal(resolveDay('2026-11-20', now), '2026-11-20')
})

test('resolveDay ignores missing, malformed or far-off client days', () => {
  const now = new Date('2026-11-21T10:00:00Z')
  assert.equal(resolveDay(undefined, now), '2026-11-21')
  assert.equal(resolveDay('nonsense', now), '2026-11-21')
  assert.equal(resolveDay('2027-01-01', now), '2026-11-21')
})
