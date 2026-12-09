const test = require('node:test')
const assert = require('node:assert/strict')
const { loadContent, toPublicLesson } = require('../src/content')
const { realms, lessons, errors } = loadContent()

test('all lesson content is valid', () => {
  assert.deepEqual(errors, [])
})

test('there is at least one realm with lessons', () => {
  assert.ok(realms.length >= 1)
  assert.ok(realms.every((r) => r.lessons.length > 0))
})

test('lesson ids are unique and url-safe', () => {
  const ids = [...lessons.keys()]
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(ids.every((id) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)))
})

test('lessons are numbered 1..n inside each realm', () => {
  for (const realm of realms) {
    assert.deepEqual(realm.lessons.map((l) => l.order), realm.lessons.map((_, i) => i + 1))
  }
})

test('the public lesson hides every answer', () => {
  for (const lesson of lessons.values()) {
    const publicLesson = toPublicLesson(lesson)
    for (const challenge of publicLesson.challenges) {
      assert.ok(!('answer' in challenge) && !('answers' in challenge) && !('explanation' in challenge))
    }
  }
})

test('every challenge has a unique id within its lesson', () => {
  for (const lesson of lessons.values()) {
    const ids = lesson.challenges.map((c) => c.id)
    assert.equal(new Set(ids).size, ids.length, lesson.id)
  }
})

test('the course is split into Basics, Intermediate and Advanced realms, in that order', () => {
  assert.deepEqual(realms.map((r) => r.id), ['java-basics', 'java-intermediate', 'java-advanced'])
})

test('every lesson has at least five challenges and more than one challenge type', () => {
  for (const lesson of lessons.values()) {
    assert.ok(lesson.challenges.length >= 5, `${lesson.id} has ${lesson.challenges.length} challenges`)
    assert.ok(new Set(lesson.challenges.map((c) => c.type)).size >= 2, `${lesson.id} uses one challenge type only`)
  }
})

test('lesson titles are unique so the map is easy to read', () => {
  const titles = [...lessons.values()].map((l) => l.title)
  assert.equal(new Set(titles).size, titles.length)
})
