const Progress = require('../models/Progress')
const { getContent, toPublicLesson } = require('../content')
const { gradeChallenge, DEFAULT_XP } = require('../challenges')
const { notFound, forbidden, badRequest } = require('../utils/httpError')
const { recordActivity, levelUpBetween, serializePlayer } = require('./player.service')
const { completeLinkedQuests } = require('./quest.service')
const { recordMistake } = require('./mistakes.service')

function findLesson(lessonId) {
  const lesson = getContent().lessons.get(lessonId)
  if (!lesson) throw notFound('Lesson not found')
  return lesson
}

async function isCompleted(userId, lessonId) {
  return Boolean(await Progress.exists({ user: userId, lessonId, completed: true }))
}

/**
 * A lesson opens when the lesson before it is completed. The first lesson of a realm opens
 * when every lesson of the realm before it is completed (Basics -> Intermediate -> Advanced).
 */
async function assertUnlocked(userId, lesson) {
  const { realms } = getContent()
  const realmIndex = realms.findIndex((r) => r.id === lesson.realmId)
  const previous = realms[realmIndex].lessons[lesson.order - 2]
  if (previous) {
    if (!(await isCompleted(userId, previous.id))) throw forbidden('Finish the previous lesson to unlock this one')
    return
  }

  const previousRealm = realms[realmIndex - 1]
  if (!previousRealm) return
  const done = await Promise.all(previousRealm.lessons.map((l) => isCompleted(userId, l.id)))
  if (!done.every(Boolean)) throw forbidden(`Finish every lesson in ${previousRealm.title} to enter this realm`)
}

async function buildMap(userId) {
  const progress = await Progress.find({ user: userId }).lean()
  const byLesson = new Map(progress.map((p) => [p.lessonId, p]))

  let realmOpen = true // the first realm is always open
  return getContent().realms.map((realm) => {
    let previousDone = realmOpen
    const lessons = realm.lessons.map((lesson) => {
      const p = byLesson.get(lesson.id)
      const completed = Boolean(p?.completed)
      const status = completed ? 'completed' : previousDone ? 'available' : 'locked'
      previousDone = completed
      return {
        id: lesson.id,
        order: lesson.order,
        title: lesson.title,
        summary: lesson.summary,
        xpBonus: lesson.xpBonus,
        challengeCount: lesson.challenges.length,
        solvedCount: p ? p.answers.filter((a) => a.correct).length : 0,
        stars: p?.stars ?? 0,
        status
      }
    })
    realmOpen = lessons.every((l) => l.status === 'completed') // opens the next realm
    return { id: realm.id, title: realm.title, tagline: realm.tagline, icon: realm.icon, lessons }
  })
}

async function getLesson(userId, lessonId) {
  const lesson = findLesson(lessonId)
  await assertUnlocked(userId, lesson)
  const p = await Progress.findOne({ user: userId, lessonId }).lean()
  return {
    lesson: toPublicLesson(lesson),
    progress: {
      completed: Boolean(p?.completed),
      stars: p?.stars ?? 0,
      solved: p ? p.answers.filter((a) => a.correct).map((a) => a.challengeId) : []
    }
  }
}

function starsFor(answers) {
  const mistakes = answers.reduce((sum, a) => sum + Math.max(0, a.attempts - 1), 0)
  if (mistakes === 0) return 3
  return mistakes <= 2 ? 2 : 1
}

async function submitAnswer({ user, lessonId, challengeId, answer, day }) {
  if (answer === undefined) throw badRequest('An answer is required')
  const lesson = findLesson(lessonId)
  const challenge = lesson.challenges.find((c) => c.id === challengeId)
  if (!challenge) throw notFound('Challenge not found')
  await assertUnlocked(user._id, lesson)

  const progress =
    (await Progress.findOne({ user: user._id, lessonId })) ||
    new Progress({ user: user._id, lessonId, answers: [] })

  let entry = progress.answers.find((a) => a.challengeId === challengeId)
  if (!entry) {
    progress.answers.push({ challengeId, correct: false, attempts: 0 })
    entry = progress.answers[progress.answers.length - 1]
  }

  const correct = gradeChallenge(challenge, answer)
  const alreadySolved = entry.correct

  // A first-time wrong answer goes into the player's review pile (see mistakes.service).
  if (!correct && !alreadySolved) await recordMistake({ userId: user._id, lessonId, challengeId, day })
  let xpGained = 0
  let bonusXp = 0
  let lessonCompleted = false

  if (!alreadySolved) {
    entry.attempts += 1
    if (correct) {
      entry.correct = true
      xpGained = challenge.xp ?? DEFAULT_XP
      const allSolved = lesson.challenges.every((c) => progress.answers.some((a) => a.challengeId === c.id && a.correct))
      if (allSolved && !progress.completed) {
        progress.completed = true
        progress.completedAt = new Date()
        progress.stars = starsFor(progress.answers)
        bonusXp = lesson.xpBonus
        lessonCompleted = true
      }
    }
  }
  await progress.save()

  let levelUp = null
  let completedQuests = []
  if (xpGained + bonusXp > 0) {
    const xpBefore = user.xp
    recordActivity(user, day, xpGained + bonusXp)
    if (lessonCompleted) completedQuests = await completeLinkedQuests(user, lessonId, day)
    levelUp = levelUpBetween(xpBefore, user.xp)
    await user.save()
  }

  return {
    correct,
    explanation: correct ? challenge.explanation : null,
    xpGained,
    bonusXp,
    lessonCompleted,
    stars: lessonCompleted ? progress.stars : null,
    levelUp,
    completedQuests,
    player: serializePlayer(user, day)
  }
}

module.exports = { buildMap, getLesson, submitAnswer, starsFor }
