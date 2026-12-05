const test = require('node:test')
const assert = require('node:assert/strict')
const { evaluateAchievements, DEFINITIONS } = require('../src/services/achievements.service')

const empty = {
  solvedChallenges: 0,
  lessonsCompleted: 0,
  threeStarLessons: 0,
  totalLessons: 6,
  questsCreated: 0,
  questCheckIns: 0,
  longestStreak: 0,
  level: 1
}
const find = (list, id) => list.find((a) => a.id === id)

test('a brand-new player has no achievements unlocked', () => {
  const list = evaluateAchievements(empty)
  assert.equal(list.length, DEFINITIONS.length)
  assert.ok(list.every((a) => !a.unlocked))
  assert.equal(find(list, 'rising-hero').current, 1)
})

test('achievements unlock exactly at their target', () => {
  const list = evaluateAchievements({ ...empty, solvedChallenges: 9, longestStreak: 7 })
  assert.equal(find(list, 'first-blood').unlocked, true)
  assert.equal(find(list, 'bug-squasher').unlocked, false)
  assert.equal(find(list, 'bug-squasher').current, 9)
  assert.equal(find(list, 'on-fire').unlocked, true)
})

test('progress never exceeds the target', () => {
  const badge = find(evaluateAchievements({ ...empty, solvedChallenges: 500 }), 'bug-squasher')
  assert.equal(badge.current, badge.target)
})

test('graduate follows the number of lessons that exist', () => {
  assert.equal(find(evaluateAchievements({ ...empty, lessonsCompleted: 5 }), 'graduate').unlocked, false)
  assert.equal(find(evaluateAchievements({ ...empty, lessonsCompleted: 6 }), 'graduate').unlocked, true)
  const grown = find(evaluateAchievements({ ...empty, lessonsCompleted: 6, totalLessons: 8 }), 'graduate')
  assert.equal(grown.unlocked, false)
  assert.equal(grown.target, 8)
})

test('achievement ids are unique', () => {
  assert.equal(new Set(DEFINITIONS.map((d) => d.id)).size, DEFINITIONS.length)
})
