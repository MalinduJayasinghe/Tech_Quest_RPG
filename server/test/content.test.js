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

test('lessons are written as readable pages: headings, short blocks, examples and a recap', () => {
  for (const lesson of lessons.values()) {
    const kinds = lesson.sections.map((s) => s.type)
    assert.ok(lesson.sections.length >= 12, `${lesson.id} has only ${lesson.sections.length} sections`)
    assert.ok(kinds.filter((k) => k === 'heading').length >= 3, `${lesson.id} needs at least three headings`)
    assert.ok(kinds.includes('code'), `${lesson.id} needs a code example`)
    assert.equal(kinds.at(-1), 'list', `${lesson.id} should end with a recap list`)
    assert.equal(lesson.sections.at(-2).body, 'Quick recap', `${lesson.id} should end with a "Quick recap" heading`)
  }
})

test('code examples show what the program prints', () => {
  for (const lesson of lessons.values()) {
    const withOutput = lesson.sections.filter((s) => s.type === 'code' && s.output !== undefined)
    assert.ok(withOutput.length >= 2, `${lesson.id} shows output for only ${withOutput.length} example(s)`)
  }
})

test('no text block is a wall of text', () => {
  for (const lesson of lessons.values()) {
    for (const s of lesson.sections.filter((x) => x.type === 'text' || x.type === 'tip' || x.type === 'warning')) {
      const paragraphs = s.body.split(/\n{2,}/)
      assert.ok(paragraphs.every((p) => p.length <= 420), `${lesson.id}: a paragraph is too long`)
    }
  }
})

test('the lesson page sent to the app keeps headings, lists and outputs', () => {
  const lesson = realms[0].lessons[0]
  const page = toPublicLesson(lesson)
  assert.ok(page.sections.some((s) => s.type === 'heading'))
  assert.ok(page.sections.some((s) => s.type === 'list' && Array.isArray(s.items)))
  assert.ok(page.sections.some((s) => s.type === 'code' && typeof s.output === 'string'))
})
