const test = require('node:test')
const assert = require('node:assert/strict')
const mongoose = require('mongoose')
const Mistake = require('../src/models/Mistake')
const { getContent } = require('../src/content')
const mistakes = require('../src/services/mistakes.service')

const { realms } = getContent()
const lesson = realms[0].lessons[0]
const [c1, c2, c3] = lesson.challenges

function correctAnswer(challenge) {
  switch (challenge.type) {
    case 'multiple_choice':
      return challenge.answer
    case 'order_lines':
      return challenge.lines.map((_, i) => i)
    case 'bug_hunt':
      return challenge.bugLine
    default:
      return challenge.answers[0]
  }
}

function wrongAnswer(challenge) {
  switch (challenge.type) {
    case 'multiple_choice':
      return (challenge.answer + 1) % challenge.options.length
    case 'order_lines':
      return [...challenge.lines.keys()].reverse()
    case 'bug_hunt':
      return (challenge.bugLine + 1) % challenge.lines.length
    default:
      return 'definitely wrong'
  }
}

function makeUser() {
  return {
    _id: new mongoose.Types.ObjectId(),
    id: 'u1',
    name: 'Aria',
    email: 'aria@example.com',
    createdAt: new Date('2026-11-01'),
    xp: 0,
    streak: { current: 0, longest: 0, lastActiveDay: null },
    activeDays: [],
    async save() {}
  }
}

// ---- a tiny in-memory stand-in for the Mistake collection ----
let docs
function matches(doc, filter) {
  return Object.entries(filter).every(([key, want]) => {
    const have = doc[key]
    if (want && typeof want === 'object' && !(want instanceof mongoose.Types.ObjectId)) {
      if ('$lte' in want) return have <= want.$lte
      if ('$ne' in want) return have !== want.$ne
    }
    if (want instanceof mongoose.Types.ObjectId) return String(have) === String(want)
    return have === want
  })
}
function makeDoc(fields) {
  return {
    misses: 0,
    correctStreak: 0,
    masteredAt: null,
    ...fields,
    async save() {}
  }
}

test.beforeEach(() => {
  docs = []
  Mistake.findOneAndUpdate = async (filter, update) => {
    let doc = docs.find((d) => matches(d, filter))
    if (!doc) {
      doc = makeDoc(filter)
      docs.push(doc)
    }
    for (const [k, v] of Object.entries(update.$inc ?? {})) doc[k] += v
    Object.assign(doc, update.$set)
    return doc
  }
  Mistake.findOne = async (filter) => docs.find((d) => matches(d, filter)) ?? null
  Mistake.find = (filter) => ({ lean: async () => docs.filter((d) => matches(d, filter)) })
  Mistake.countDocuments = async (filter) => docs.filter((d) => matches(d, filter)).length
})

const miss = (user, challenge, day) =>
  mistakes.recordMistake({ userId: user._id, lessonId: lesson.id, challengeId: challenge.id, day })
const review = (user, challenge, answer, day) =>
  mistakes.submitReview({ user, lessonId: lesson.id, challengeId: challenge.id, answer, day })

// ---- the pure rules ----

test('applyReview: a correct review moves the mistake to tomorrow, the second one masters it', () => {
  const first = mistakes.applyReview({ misses: 1, correctStreak: 0 }, true, '2026-11-21')
  assert.deepEqual(first, { correctStreak: 1, misses: 1, nextReviewDay: '2026-11-22', mastered: false, xp: mistakes.REVIEW_XP })
  const second = mistakes.applyReview({ misses: 1, correctStreak: 1 }, true, '2026-11-22')
  assert.equal(second.mastered, true)
  assert.equal(second.xp, mistakes.REVIEW_XP + mistakes.MASTERY_BONUS_XP)
})

test('applyReview: a wrong review resets the streak and keeps the mistake due today', () => {
  const result = mistakes.applyReview({ misses: 2, correctStreak: 1 }, false, '2026-11-21')
  assert.deepEqual(result, { correctStreak: 0, misses: 3, nextReviewDay: '2026-11-21', mastered: false, xp: 0 })
})

test('isDue: only open mistakes whose day has come', () => {
  assert.equal(mistakes.isDue({ masteredAt: null, nextReviewDay: '2026-11-21' }, '2026-11-21'), true)
  assert.equal(mistakes.isDue({ masteredAt: null, nextReviewDay: '2026-11-22' }, '2026-11-21'), false)
  assert.equal(mistakes.isDue({ masteredAt: new Date(), nextReviewDay: '2026-11-01' }, '2026-11-21'), false)
})

test('sortForReview: most missed first, then the longest waiting', () => {
  const sorted = mistakes.sortForReview([
    { id: 'a', misses: 1, nextReviewDay: '2026-11-20' },
    { id: 'b', misses: 3, nextReviewDay: '2026-11-21' },
    { id: 'c', misses: 1, nextReviewDay: '2026-11-18' }
  ])
  assert.deepEqual(sorted.map((m) => m.id), ['b', 'c', 'a'])
})

// ---- the whole flow ----

test('a recorded mistake appears in the summary and the review session without its answer', async () => {
  const user = makeUser()
  await miss(user, c1, '2026-11-21')
  assert.deepEqual(await mistakes.getSummary(user._id, '2026-11-21'), { due: 1, open: 1, mastered: 0 })

  const items = await mistakes.getSession(user._id, '2026-11-21')
  assert.equal(items.length, 1)
  assert.equal(items[0].lessonId, lesson.id)
  assert.equal(items[0].lessonTitle, lesson.title)
  assert.equal(items[0].challenge.id, c1.id)
  assert.equal('answer' in items[0].challenge, false)
  assert.equal('answers' in items[0].challenge, false)
  assert.equal('explanation' in items[0].challenge, false)
})

test('missing the same challenge again counts it twice', async () => {
  const user = makeUser()
  await miss(user, c1, '2026-11-21')
  await miss(user, c1, '2026-11-21')
  assert.equal(docs.length, 1)
  assert.equal(docs[0].misses, 2)
})

test('a mistake is mastered by answering correctly on two different days', async () => {
  const user = makeUser()
  await miss(user, c1, '2026-11-21')

  const first = await review(user, c1, correctAnswer(c1), '2026-11-21')
  assert.equal(first.correct, true)
  assert.equal(first.mastered, false)
  assert.equal(first.xpGained, mistakes.REVIEW_XP)
  assert.equal(user.xp, mistakes.REVIEW_XP)

  // it is resting until tomorrow, so it cannot be farmed again today
  await assert.rejects(() => review(user, c1, correctAnswer(c1), '2026-11-21'), (err) => err.status === 400)
  assert.equal((await mistakes.getSession(user._id, '2026-11-21')).length, 0)

  const second = await review(user, c1, correctAnswer(c1), '2026-11-22')
  assert.equal(second.mastered, true)
  assert.equal(second.xpGained, mistakes.REVIEW_XP + mistakes.MASTERY_BONUS_XP)
  assert.deepEqual(await mistakes.getSummary(user._id, '2026-11-22'), { due: 0, open: 0, mastered: 1 })

  // a mastered mistake leaves the pile for good
  await assert.rejects(() => review(user, c1, correctAnswer(c1), '2026-11-23'), (err) => err.status === 404)
})

test('a wrong review earns nothing, resets progress and shows the explanation', async () => {
  const user = makeUser()
  await miss(user, c1, '2026-11-21')
  await review(user, c1, correctAnswer(c1), '2026-11-21') // streak 1
  const wrong = await review(user, c1, wrongAnswer(c1), '2026-11-22')
  assert.equal(wrong.correct, false)
  assert.equal(wrong.xpGained, 0)
  assert.equal(wrong.explanation, c1.explanation)
  assert.equal(wrong.correctStreak, 0)
  assert.equal(docs[0].nextReviewDay, '2026-11-22') // due again straight away
  assert.equal(docs[0].misses, 2)
})

test('a mastered mistake comes back when the player misses that challenge again', async () => {
  const user = makeUser()
  await miss(user, c1, '2026-11-21')
  await review(user, c1, correctAnswer(c1), '2026-11-21')
  await review(user, c1, correctAnswer(c1), '2026-11-22')
  assert.equal((await mistakes.getSummary(user._id, '2026-11-23')).mastered, 1)

  await miss(user, c1, '2026-11-23')
  assert.deepEqual(await mistakes.getSummary(user._id, '2026-11-23'), { due: 1, open: 1, mastered: 0 })
})

test('the session is limited to five and puts the most missed first', async () => {
  const user = makeUser()
  const targets = lesson.challenges.slice(0, 6)
  for (const c of targets) await miss(user, c, '2026-11-21')
  await miss(user, c3, '2026-11-21') // c3 now has 2 misses
  const items = await mistakes.getSession(user._id, '2026-11-21')
  assert.equal(items.length, mistakes.SESSION_SIZE)
  assert.equal(items[0].challenge.id, c3.id)
})

test('a challenge that is not in the pile cannot be reviewed', async () => {
  const user = makeUser()
  await assert.rejects(() => review(user, c2, correctAnswer(c2), '2026-11-21'), (err) => err.status === 404)
  await assert.rejects(
    () => mistakes.submitReview({ user, lessonId: 'nope', challengeId: 'c1', answer: 1, day: '2026-11-21' }),
    (err) => err.status === 404
  )
  await assert.rejects(
    () => mistakes.submitReview({ user, lessonId: lesson.id, challengeId: c1.id, answer: undefined, day: '2026-11-21' }),
    (err) => err.status === 400
  )
})
