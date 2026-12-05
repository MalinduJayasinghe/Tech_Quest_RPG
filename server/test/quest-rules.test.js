const test = require('node:test')
const assert = require('node:assert/strict')
const { isDue, questStreak, recentDays, ALL_DAYS, XP_BY_DIFFICULTY } = require('../src/services/questRules')
const { dayOfWeek } = require('../src/utils/date')

const TODAY = '2026-12-05'

test('dayOfWeek maps dates to 0-6 (Sunday first)', () => {
  assert.equal(dayOfWeek('2026-11-21'), 6)
  assert.equal(dayOfWeek('2026-11-22'), 0)
})

test('isDue follows the chosen weekdays', () => {
  const weekdays = { repeatDays: [1, 2, 3, 4, 5], completions: [] }
  assert.equal(isDue(weekdays, '2026-11-20'), true)
  assert.equal(isDue(weekdays, '2026-11-21'), false)
})

test('daily quest streak counts consecutive completed days', () => {
  const quest = { repeatDays: ALL_DAYS, completions: ['2026-11-19', '2026-11-20', '2026-11-21'] }
  assert.equal(questStreak(quest, TODAY), 3)
})

test('streak is not broken by a day that is still in progress', () => {
  const quest = { repeatDays: ALL_DAYS, completions: ['2026-11-19', '2026-11-20'] }
  assert.equal(questStreak(quest, TODAY), 2)
})

test('streak breaks after a missed scheduled day', () => {
  const quest = { repeatDays: ALL_DAYS, completions: ['2026-11-17', '2026-11-18', '2026-11-20', '2026-11-21'] }
  assert.equal(questStreak(quest, TODAY), 2)
})

test('days the quest is not scheduled do not break the streak', () => {
  const quest = {
    repeatDays: [1, 2, 3, 4, 5],
    completions: ['2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19', '2026-11-20']
  }
  assert.equal(questStreak(quest, TODAY), 5)
})

test('recentDays lists seven days oldest first', () => {
  const quest = { repeatDays: [1, 2, 3, 4, 5], completions: ['2026-11-20'] }
  const days = recentDays(quest, TODAY)
  assert.equal(days.length, 7)
  assert.equal(days[6].day, TODAY)
  assert.deepEqual(days[5], { day: '2026-11-20', due: true, done: true })
  assert.deepEqual(days[6], { day: TODAY, due: false, done: false })
})

test('harder quests are worth more XP', () => {
  assert.ok(XP_BY_DIFFICULTY.easy < XP_BY_DIFFICULTY.medium)
  assert.ok(XP_BY_DIFFICULTY.medium < XP_BY_DIFFICULTY.hard)
})
