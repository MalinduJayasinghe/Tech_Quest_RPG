const test = require('node:test')
const assert = require('node:assert/strict')
const { TEMPLATES, LESSON_QUEST } = require('../src/content/questTemplates')
const { pickQuest, rollBlockedReason, MAX_ACTIVE_QUESTS, ROLLS_PER_DAY } = require('../src/services/questGenerator')
const { DIFFICULTIES } = require('../src/services/questRules')

// A fake random source that replays a fixed list of numbers between 0 and 1.
const sequence = (...values) => {
  let i = 0
  return () => values[i++ % values.length]
}

test('templates are well formed and have unique ids', () => {
  assert.equal(new Set(TEMPLATES.map((t) => t.id)).size, TEMPLATES.length)
  for (const t of TEMPLATES) {
    assert.ok(t.title.length >= 2 && t.title.length <= 80, `${t.id} title length`)
    assert.ok(t.notes.length <= 300, `${t.id} notes length`)
    assert.ok(DIFFICULTIES.includes(t.difficulty), `${t.id} difficulty`)
    assert.ok(Number.isInteger(t.minLevel) && t.minLevel >= 1, `${t.id} minLevel`)
    assert.ok(t.schedules.length > 0, `${t.id} has a schedule`)
    for (const days of t.schedules) {
      assert.ok(days.length > 0 && days.every((d) => Number.isInteger(d) && d >= 0 && d <= 6), `${t.id} days`)
    }
  }
})

test('all fixed templates are in-app challenge activities', () => {
  assert.deepEqual(TEMPLATES.map((t) => t.id).sort(), ['face-past-failures', 'solve-five-challenges'])
  assert.ok(TEMPLATES.every((t) => DIFFICULTIES.includes(t.difficulty)))
  assert.match(TEMPLATES.find((t) => t.id === 'solve-five-challenges').notes, /five challenges in the Learn tab/)
  assert.match(TEMPLATES.find((t) => t.id === 'face-past-failures').notes, /previously missed challenge in Mistake Review/)
})

test('a level 1 player never rolls a quest above their level', () => {
  for (let i = 0; i < 200; i++) {
    const quest = pickQuest({ level: 1 })
    const template = TEMPLATES.find((t) => t.id === quest.templateId)
    assert.ok(template.minLevel <= 1, quest.templateId)
  }
})

test('the rolled quest has everything the quest model needs', () => {
  const quest = pickQuest({ level: 5, rng: sequence(0.4, 0.6) })
  const template = TEMPLATES.find((t) => t.id === quest.templateId)
  assert.equal(quest.title, template.title)
  assert.equal(quest.difficulty, template.difficulty)
  assert.equal(quest.lessonId, null)
  assert.ok(template.schedules.some((days) => JSON.stringify(days) === JSON.stringify(quest.repeatDays)))
})

test('the same seed always gives the same quest', () => {
  const a = pickQuest({ level: 3, rng: sequence(0.31, 0.77) })
  const b = pickQuest({ level: 3, rng: sequence(0.31, 0.77) })
  assert.deepEqual(a, b)
})

test('a quest already on the board is never rolled twice', () => {
  const all = new Set(TEMPLATES.map((t) => t.id))
  all.delete('solve-five-challenges')
  const quest = pickQuest({ level: 5, activeTemplateIds: all })
  assert.equal(quest.templateId, 'solve-five-challenges')
})

test('nothing is rolled when every template is already on the board', () => {
  const all = new Set(TEMPLATES.map((t) => t.id))
  assert.equal(pickQuest({ level: 5, activeTemplateIds: all }), null)
})

test('a past-challenge quest is only offered when a review challenge is ready', () => {
  const active = new Set(['solve-five-challenges'])
  assert.equal(pickQuest({ level: 5, activeTemplateIds: active }), null)
  assert.equal(
    pickQuest({ level: 5, activeTemplateIds: active, availableReviewCount: 1 }).templateId,
    'face-past-failures'
  )
})

test('a lesson quest links to the lesson and is a one-off for every day', () => {
  const all = new Set(TEMPLATES.map((t) => t.id))
  const quest = pickQuest({
    level: 5,
    activeTemplateIds: all,
    availableLessons: [{ id: 'java-basics-loops', title: 'Training Grounds: Loops' }]
  })
  assert.equal(quest.templateId, 'lesson:java-basics-loops')
  assert.equal(quest.lessonId, 'java-basics-loops')
  assert.equal(quest.title, 'Conquer: Training Grounds: Loops')
  assert.deepEqual(quest.repeatDays, LESSON_QUEST.schedule)
})

test('a lesson that already has a quest is not offered again', () => {
  const all = new Set(TEMPLATES.map((t) => t.id))
  const quest = pickQuest({
    level: 5,
    activeTemplateIds: all,
    activeLessonIds: new Set(['java-basics-loops']),
    availableLessons: [{ id: 'java-basics-loops', title: 'Loops' }]
  })
  assert.equal(quest, null)
})

test('lesson quests are drawn more often than a single template', () => {
  let lessonRolls = 0
  const runs = 3000
  let seed = 7
  const rng = () => {
    seed = (seed * 16807) % 2147483647 // small deterministic generator
    return seed / 2147483647
  }
  for (let i = 0; i < runs; i++) {
    const q = pickQuest({
      level: 1,
      availableLessons: [{ id: 'l1', title: 'One' }],
      availableReviewCount: 1,
      rng
    })
    if (q.lessonId) lessonRolls++
  }
  const templatesAtLevel1 = TEMPLATES.filter((t) => t.minLevel <= 1).length
  const expected = runs * (3 / (3 + templatesAtLevel1))
  assert.ok(Math.abs(lessonRolls - expected) < runs * 0.05, `${lessonRolls} vs ~${Math.round(expected)}`)
})

test('rolling is blocked when the board is full or the daily rolls are used', () => {
  assert.equal(rollBlockedReason({ activeCount: 0, rollsToday: 0 }), null)
  assert.equal(rollBlockedReason({ activeCount: MAX_ACTIVE_QUESTS - 1, rollsToday: ROLLS_PER_DAY - 1 }), null)
  assert.match(rollBlockedReason({ activeCount: MAX_ACTIVE_QUESTS, rollsToday: 0 }), /board is full/)
  assert.match(rollBlockedReason({ activeCount: 0, rollsToday: ROLLS_PER_DAY }), /rolls for today/)
})
