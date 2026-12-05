const test = require('node:test')
const assert = require('node:assert/strict')
const rpg = require('../src/services/rpg.service')
const { starsFor } = require('../src/services/learn.service')
const { addDays } = require('../src/utils/date')

test('level thresholds follow 50 * (n-1)^2', () => {
  assert.equal(rpg.xpForLevel(1), 0)
  assert.equal(rpg.xpForLevel(2), 50)
  assert.equal(rpg.xpForLevel(3), 200)
  assert.equal(rpg.levelFromXp(0), 1)
  assert.equal(rpg.levelFromXp(49), 1)
  assert.equal(rpg.levelFromXp(50), 2)
  assert.equal(rpg.levelFromXp(199), 2)
  assert.equal(rpg.levelFromXp(200), 3)
})

test('levelInfo reports progress inside the current level', () => {
  const info = rpg.levelInfo(120)
  assert.equal(info.level, 2)
  assert.equal(info.xpIntoLevel, 70)
  assert.equal(info.xpForNextLevel, 150)
  assert.equal(info.title, 'Syntax Squire')
})

test('titles stop at the last one for very high levels', () => {
  assert.equal(rpg.titleForLevel(99), 'Java Legend')
})

test('streak starts at 1 and grows on consecutive days', () => {
  let s = { current: 0, longest: 0, lastActiveDay: null }
  s = rpg.applyActivity(s, '2026-11-01')
  assert.deepEqual(s, { current: 1, longest: 1, lastActiveDay: '2026-11-01' })
  s = rpg.applyActivity(s, '2026-11-02')
  assert.equal(s.current, 2)
  s = rpg.applyActivity(s, '2026-11-03')
  assert.deepEqual(s, { current: 3, longest: 3, lastActiveDay: '2026-11-03' })
})

test('streak is unchanged when active twice on the same day', () => {
  const s = { current: 4, longest: 6, lastActiveDay: '2026-11-10' }
  assert.deepEqual(rpg.applyActivity(s, '2026-11-10'), s)
})

test('streak resets after a missed day but keeps the longest', () => {
  const s = { current: 5, longest: 5, lastActiveDay: '2026-11-10' }
  assert.deepEqual(rpg.applyActivity(s, '2026-11-12'), { current: 1, longest: 5, lastActiveDay: '2026-11-12' })
})

test('streak ignores a day earlier than the last active day (clock skew)', () => {
  const s = { current: 2, longest: 2, lastActiveDay: '2026-11-10' }
  assert.deepEqual(rpg.applyActivity(s, '2026-11-09'), s)
})

test('streak crosses month and year boundaries', () => {
  const s = { current: 1, longest: 1, lastActiveDay: '2026-12-31' }
  assert.equal(rpg.applyActivity(s, '2027-01-01').current, 2)
})

test('liveStreak survives until the end of the next day, then drops to 0', () => {
  const s = { current: 7, longest: 7, lastActiveDay: '2026-11-10' }
  assert.equal(rpg.liveStreak(s, '2026-11-10'), 7)
  assert.equal(rpg.liveStreak(s, '2026-11-11'), 7)
  assert.equal(rpg.liveStreak(s, '2026-11-12'), 0)
  assert.equal(rpg.liveStreak({ current: 0, longest: 0, lastActiveDay: null }, '2026-11-12'), 0)
})

test('activeDays are unique and sorted', () => {
  let days = []
  days = rpg.recordActiveDay(days, '2026-11-02')
  days = rpg.recordActiveDay(days, '2026-11-01')
  days = rpg.recordActiveDay(days, '2026-11-02')
  assert.deepEqual(days, ['2026-11-01', '2026-11-02'])
})

test('activeDays keep only the most recent 60 days', () => {
  let days = []
  for (let i = 0; i < 90; i++) days = rpg.recordActiveDay(days, addDays('2026-01-01', i))
  assert.equal(days.length, 60)
  assert.equal(days[59], addDays('2026-01-01', 89))
  assert.equal(days[0], addDays('2026-01-01', 30))
})

test('weekStrip returns seven days ending today', () => {
  const strip = rpg.weekStrip(['2026-11-20', '2026-11-18'], '2026-11-21')
  assert.equal(strip.length, 7)
  assert.equal(strip[0].day, '2026-11-15')
  assert.equal(strip[6].day, '2026-11-21')
  assert.deepEqual(strip.filter((d) => d.active).map((d) => d.day), ['2026-11-18', '2026-11-20'])
})

test('lesson stars depend on mistakes', () => {
  assert.equal(starsFor([{ attempts: 1 }, { attempts: 1 }]), 3)
  assert.equal(starsFor([{ attempts: 2 }, { attempts: 2 }]), 2)
  assert.equal(starsFor([{ attempts: 4 }, { attempts: 1 }]), 1)
})
