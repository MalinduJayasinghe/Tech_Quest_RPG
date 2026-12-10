const test = require('node:test')
const assert = require('node:assert/strict')
const mongoose = require('mongoose')
const Progress = require('../src/models/Progress')
const Quest = require('../src/models/Quest')
const Mistake = require('../src/models/Mistake')
const { getContent } = require('../src/content')
const learn = require('../src/services/learn.service')

// Lessons follow the realm order (Basics first), not the order the folders are read in.
const { realms } = getContent()
const lesson1 = realms[0].lessons[0]
const lesson2 = realms[0].lessons[1]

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
    saved: 0,
    async save() {
      this.saved++
    }
  }
}

let store
let quests
let mistakeCalls

test.beforeEach(() => {
  store = new Map()
  quests = []
  Progress.findOne = async ({ lessonId }) => store.get(lessonId) ?? null
  Progress.find = () => ({ lean: async () => [...store.values()].map((p) => p.toObject()) })
  Progress.exists = async ({ lessonId, completed }) => (store.get(lessonId)?.completed === completed ? { _id: 1 } : null)
  Progress.prototype.save = async function save() {
    store.set(this.lessonId, this)
    return this
  }
  Quest.find = async () => quests
  mistakeCalls = []
  Mistake.findOneAndUpdate = async (filter, update) => {
    mistakeCalls.push({ filter, update })
  }
  Quest.prototype.save = async function save() {
    return this
  }
})

const submit = (user, lesson, challenge, answer, day = '2026-11-21') =>
  learn.submitAnswer({ user, lessonId: lesson.id, challengeId: challenge.id, answer, day })

test('a first wrong answer is remembered in the review pile, a correct one is not', async () => {
  const user = makeUser()
  const c = lesson1.challenges[0]
  await submit(user, lesson1, c, wrongAnswer(c), '2026-11-21')
  assert.equal(mistakeCalls.length, 1)
  assert.equal(mistakeCalls[0].filter.lessonId, lesson1.id)
  assert.equal(mistakeCalls[0].filter.challengeId, c.id)
  assert.equal(mistakeCalls[0].update.$set.nextReviewDay, '2026-11-21')

  await submit(user, lesson1, c, correctAnswer(c))
  assert.equal(mistakeCalls.length, 1) // solving it adds nothing
  await submit(user, lesson1, c, wrongAnswer(c))
  assert.equal(mistakeCalls.length, 1) // replaying a solved challenge is practice, not a new mistake
})

test('a wrong answer earns nothing and hides the explanation', async () => {
  const user = makeUser()
  const c = lesson1.challenges[0]
  const result = await submit(user, lesson1, c, wrongAnswer(c))
  assert.equal(result.correct, false)
  assert.equal(result.xpGained, 0)
  assert.equal(result.explanation, null)
  assert.equal(user.xp, 0)
  assert.equal(user.streak.current, 0)
})

test('a correct answer earns XP once, shows the explanation and starts the streak', async () => {
  const user = makeUser()
  const c = lesson1.challenges[0]
  const first = await submit(user, lesson1, c, correctAnswer(c))
  assert.equal(first.correct, true)
  assert.equal(first.xpGained, 10)
  assert.equal(first.explanation, c.explanation)
  assert.equal(user.xp, 10)
  assert.equal(user.streak.current, 1)
  assert.deepEqual(first.player.week.at(-1), { day: '2026-11-21', active: true })

  const replay = await submit(user, lesson1, c, correctAnswer(c))
  assert.equal(replay.correct, true)
  assert.equal(replay.xpGained, 0)
  assert.equal(user.xp, 10)
})

test('finishing every challenge completes the lesson, grants the bonus and a level up', async () => {
  const user = makeUser()
  let last
  let levelUps = 0
  for (const c of lesson1.challenges) {
    last = await submit(user, lesson1, c, correctAnswer(c))
    if (last.levelUp) levelUps++
  }
  const expected = lesson1.challenges.length * 10 + lesson1.xpBonus
  assert.equal(last.lessonCompleted, true)
  assert.equal(last.bonusXp, lesson1.xpBonus)
  assert.equal(last.stars, 3)
  assert.equal(user.xp, expected)
  assert.equal(levelUps, 1)
  assert.equal(last.player.level, 2)
})

test('mistakes lower the star rating', async () => {
  const user = makeUser()
  let last
  for (const [i, c] of lesson1.challenges.entries()) {
    if (i < 3) await submit(user, lesson1, c, wrongAnswer(c)) // three mistakes
    last = await submit(user, lesson1, c, correctAnswer(c))
  }
  assert.equal(last.lessonCompleted, true)
  assert.equal(last.stars, 1)
})

test('the lesson bonus is only paid once', async () => {
  const user = makeUser()
  for (const c of lesson1.challenges) await submit(user, lesson1, c, correctAnswer(c))
  const xpAfter = user.xp
  const replay = await submit(user, lesson1, lesson1.challenges[0], correctAnswer(lesson1.challenges[0]))
  assert.equal(replay.lessonCompleted, false)
  assert.equal(replay.bonusXp, 0)
  assert.equal(user.xp, xpAfter)
})

test('the next lesson stays locked until the previous one is completed', async () => {
  const user = makeUser()
  const c = lesson2.challenges[0]
  await assert.rejects(() => submit(user, lesson2, c, correctAnswer(c)), (err) => err.status === 403)

  for (const lc of lesson1.challenges) await submit(user, lesson1, lc, correctAnswer(lc))
  const ok = await submit(user, lesson2, c, correctAnswer(c))
  assert.equal(ok.correct, true)
})

test('the lesson map reflects progress', async () => {
  const user = makeUser()
  let map = await learn.buildMap(user._id)
  assert.deepEqual(map[0].lessons.slice(0, 2).map((l) => l.status), ['available', 'locked'])

  for (const c of lesson1.challenges) await submit(user, lesson1, c, correctAnswer(c))
  map = await learn.buildMap(user._id)
  assert.deepEqual(map[0].lessons.slice(0, 2).map((l) => l.status), ['completed', 'available'])
  assert.equal(map[0].lessons[0].stars, 3)
})

async function finishRealm(user, realm) {
  for (const lesson of realm.lessons) {
    for (const c of lesson.challenges) await submit(user, lesson, c, correctAnswer(c))
  }
}

test('a later realm stays locked until every lesson of the realm before it is finished', async () => {
  const user = makeUser()
  const [basics, intermediate] = realms
  const entry = intermediate.lessons[0]
  const c = entry.challenges[0]
  await assert.rejects(() => submit(user, entry, c, correctAnswer(c)), (err) => err.status === 403)

  let map = await learn.buildMap(user._id)
  assert.equal(map[1].lessons[0].status, 'locked')

  // finishing all but the last Basics lesson is not enough
  for (const lesson of basics.lessons.slice(0, -1)) {
    for (const lc of lesson.challenges) await submit(user, lesson, lc, correctAnswer(lc))
  }
  await assert.rejects(() => submit(user, entry, c, correctAnswer(c)), (err) => err.status === 403)

  const last = basics.lessons.at(-1)
  for (const lc of last.challenges) await submit(user, last, lc, correctAnswer(lc))
  map = await learn.buildMap(user._id)
  assert.equal(map[1].lessons[0].status, 'available')
  assert.equal(map[1].lessons[1].status, 'locked')
  assert.equal((await submit(user, entry, c, correctAnswer(c))).correct, true)
})

test('the whole course can be completed in order', async () => {
  const user = makeUser()
  for (const realm of realms) await finishRealm(user, realm)
  const map = await learn.buildMap(user._id)
  assert.ok(map.every((realm) => realm.lessons.every((l) => l.status === 'completed')))
})

test('completing a lesson checks in quests linked to it', async () => {
  const user = makeUser()
  quests.push(
    new Quest({ user: user._id, title: 'Hello World daily', difficulty: 'hard', repeatDays: [0, 1, 2, 3, 4, 5, 6], lessonId: lesson1.id })
  )
  let last
  for (const c of lesson1.challenges) last = await submit(user, lesson1, c, correctAnswer(c))

  assert.equal(last.completedQuests.length, 1)
  assert.equal(last.completedQuests[0].completedToday, true)
  assert.equal(user.xp, lesson1.challenges.length * 10 + lesson1.xpBonus + 35)
})

test('a linked quest that is not scheduled today is left alone', async () => {
  const user = makeUser()
  quests.push(new Quest({ user: user._id, title: 'Mondays only', repeatDays: [1], lessonId: lesson1.id }))
  let last
  for (const c of lesson1.challenges) last = await submit(user, lesson1, c, correctAnswer(c))
  assert.equal(last.completedQuests.length, 0)
})

test('unknown lessons and challenges return 404', async () => {
  const user = makeUser()
  await assert.rejects(() => learn.submitAnswer({ user, lessonId: 'nope', challengeId: 'c1', answer: 1, day: '2026-11-21' }), (e) => e.status === 404)
  await assert.rejects(() => submit(user, lesson1, { id: 'zzz' }, 1), (e) => e.status === 404)
})

test('a missing answer is a bad request', async () => {
  const user = makeUser()
  await assert.rejects(() => submit(user, lesson1, lesson1.challenges[0], undefined), (e) => e.status === 400)
})
