const test = require('node:test')
const assert = require('node:assert/strict')
const { evaluateAchievements, DEFINITIONS } = require('../src/services/achievements.service')
const { getContent } = require('../src/content')

const empty = {
  solvedChallenges: 0,
  lessonsCompleted: 0,
  threeStarLessons: 0,
  totalLessons: 6,
  realmTotals: { 'java-basics': 3, 'java-intermediate': 2, 'java-advanced': 1 },
  realmCompleted: { 'java-basics': 0, 'java-intermediate': 0, 'java-advanced': 0 },
  questsAccepted: 0,
  mistakesMastered: 0,
  questCheckIns: 0,
  longestStreak: 0,
  level: 1
}
const find = (list, id) => list.find((a) => a.id === id)

test('a brand-new player has no achievements unlocked', () => {
  const list = evaluateAchievements(empty)
  assert.equal(list.length, DEFINITIONS.length)
  assert.ok(list.every((a) => !a.unlocked))
  assert.equal(find(list, 'rising-hero').current, 1) // everyone starts at level 1
})

test('achievements unlock exactly at their target', () => {
  const list = evaluateAchievements({ ...empty, solvedChallenges: 9, longestStreak: 7 })
  assert.equal(find(list, 'first-blood').unlocked, true)
  assert.equal(find(list, 'bug-squasher').unlocked, false)
  assert.equal(find(list, 'bug-squasher').current, 9)
  assert.equal(find(list, 'on-fire').unlocked, true)
  assert.equal(find(list, 'unstoppable').unlocked, false)
})

test('progress never exceeds the target', () => {
  const badge = find(evaluateAchievements({ ...empty, solvedChallenges: 500 }), 'bug-squasher')
  assert.equal(badge.current, badge.target)
})

test('the bigger challenge badges build on each other', () => {
  const list = evaluateAchievements({ ...empty, solvedChallenges: 60 })
  assert.equal(find(list, 'code-slayer').unlocked, true)
  assert.equal(find(list, 'centurion').unlocked, false)
  assert.equal(find(list, 'centurion').current, 60)
})

test('star badges count lessons finished with three stars', () => {
  const list = evaluateAchievements({ ...empty, threeStarLessons: 5 })
  assert.equal(find(list, 'flawless').unlocked, true)
  assert.equal(find(list, 'stargazer').unlocked, true)
  assert.equal(find(list, 'constellation').unlocked, false)
})

test('Java Graduate follows the number of lessons that exist', () => {
  assert.equal(find(evaluateAchievements({ ...empty, lessonsCompleted: 5 }), 'java-graduate').unlocked, false)
  assert.equal(find(evaluateAchievements({ ...empty, lessonsCompleted: 6 }), 'java-graduate').unlocked, true)
  const grown = find(evaluateAchievements({ ...empty, lessonsCompleted: 6, totalLessons: 8 }), 'java-graduate')
  assert.equal(grown.unlocked, false)
  assert.equal(grown.target, 8)
})

test('the old Graduate badge is now called Java Graduate', () => {
  const list = evaluateAchievements(empty)
  assert.equal(find(list, 'graduate'), undefined)
  assert.equal(find(list, 'java-graduate').title, 'Java Graduate')
})

test('each realm badge unlocks when that realm is finished', () => {
  const list = evaluateAchievements({
    ...empty,
    realmCompleted: { 'java-basics': 3, 'java-intermediate': 1, 'java-advanced': 0 }
  })
  assert.equal(find(list, 'village-hero').unlocked, true)
  assert.equal(find(list, 'road-warden').unlocked, false)
  assert.equal(find(list, 'road-warden').current, 1)
  assert.equal(find(list, 'road-warden').target, 2)
  assert.equal(find(list, 'archmage').unlocked, false)
})

test('a realm badge is hidden when its realm does not exist', () => {
  const list = evaluateAchievements({ ...empty, realmTotals: { 'java-basics': 3 }, realmCompleted: { 'java-basics': 3 } })
  assert.ok(find(list, 'village-hero'))
  assert.equal(find(list, 'road-warden'), undefined)
  assert.equal(find(list, 'archmage'), undefined)
})

test('every realm badge points at a realm that exists in the lesson content', () => {
  const realmIds = getContent().realms.map((r) => r.id)
  for (const def of DEFINITIONS.filter((d) => d.realm)) {
    assert.ok(realmIds.includes(def.realm), `${def.id} -> ${def.realm}`)
  }
})

test('mistake badges follow the number of mistakes mastered', () => {
  const list = evaluateAchievements({ ...empty, mistakesMastered: 10 })
  assert.equal(find(list, 'second-wind').unlocked, true)
  assert.equal(find(list, 'bounce-back').unlocked, true)
  assert.equal(find(list, 'phoenix-rising').unlocked, false)
  assert.equal(find(list, 'phoenix-rising').current, 10)
})

test('quests are accepted from the generator, so the badge is Quest Taker', () => {
  const list = evaluateAchievements({ ...empty, questsAccepted: 3 })
  assert.equal(find(list, 'quest-giver'), undefined)
  assert.equal(find(list, 'quest-taker').unlocked, true)
})

test('achievement ids are unique', () => {
  assert.equal(new Set(DEFINITIONS.map((d) => d.id)).size, DEFINITIONS.length)
})
