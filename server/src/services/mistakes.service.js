/**
 * Mistake memory.
 *
 * Every first-time wrong answer in a lesson is remembered. Later the player is asked those
 * challenges again, spaced out over different days, to prove the lesson really sank in:
 *   - a correct review moves the challenge to tomorrow,
 *   - a second correct review (on another day) masters it and removes it from the pile,
 *   - a wrong review sends it back to the start.
 * The rules are pure functions (isDue, sortForReview, applyReview) so they are easy to test.
 */
const Mistake = require('../models/Mistake')
const { getContent } = require('../content')
const { gradeChallenge, toPublicChallenge } = require('../challenges')
const { badRequest, notFound } = require('../utils/httpError')
const { addDays } = require('../utils/date')
const { recordActivity, levelUpBetween, serializePlayer } = require('./player.service')

const MASTERY_STREAK = 2 // correct reviews in a row needed to master a mistake
const REVIEW_XP = 5 // for every correct review
const MASTERY_BONUS_XP = 15 // extra for mastering a mistake
const SESSION_SIZE = 5

/** Is this mistake waiting for a review on `day`? */
function isDue(mistake, day) {
  return !mistake.masteredAt && mistake.nextReviewDay <= day
}

/** The ones missed most often come first, then the ones that have waited longest. */
function sortForReview(mistakes) {
  return [...mistakes].sort((a, b) => b.misses - a.misses || a.nextReviewDay.localeCompare(b.nextReviewDay))
}

/** What a review changes. Pure: it only describes the new state. */
function applyReview(mistake, correct, day) {
  if (!correct) {
    return { correctStreak: 0, misses: mistake.misses + 1, nextReviewDay: day, mastered: false, xp: 0 }
  }
  const correctStreak = mistake.correctStreak + 1
  const mastered = correctStreak >= MASTERY_STREAK
  return {
    correctStreak,
    misses: mistake.misses,
    nextReviewDay: addDays(day, 1),
    mastered,
    xp: REVIEW_XP + (mastered ? MASTERY_BONUS_XP : 0)
  }
}

/** Remembers a wrong answer (or reopens a mistake that had been mastered). */
async function recordMistake({ userId, lessonId, challengeId, day }) {
  await Mistake.findOneAndUpdate(
    { user: userId, lessonId, challengeId },
    {
      $inc: { misses: 1 },
      $set: { correctStreak: 0, nextReviewDay: day, lastMissedAt: new Date(), masteredAt: null }
    },
    { upsert: true }
  )
}

async function getSummary(userId, day) {
  const [open, due, mastered] = await Promise.all([
    Mistake.countDocuments({ user: userId, masteredAt: null }),
    Mistake.countDocuments({ user: userId, masteredAt: null, nextReviewDay: { $lte: day } }),
    Mistake.countDocuments({ user: userId, masteredAt: { $ne: null } })
  ])
  return { due, open, mastered }
}

/** The next batch of challenges to review, without answers. */
async function getSession(userId, day, limit = SESSION_SIZE) {
  const due = await Mistake.find({ user: userId, masteredAt: null, nextReviewDay: { $lte: day } }).lean()
  const items = []
  for (const mistake of sortForReview(due)) {
    const lesson = getContent().lessons.get(mistake.lessonId)
    const challenge = lesson?.challenges.find((c) => c.id === mistake.challengeId)
    if (!challenge) continue // the lesson was changed or removed
    items.push({
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      challenge: toPublicChallenge(challenge),
      misses: mistake.misses,
      correctStreak: mistake.correctStreak
    })
    if (items.length >= limit) break
  }
  return items
}

async function submitReview({ user, lessonId, challengeId, answer, day }) {
  if (typeof lessonId !== 'string' || typeof challengeId !== 'string') throw badRequest('lessonId and challengeId are required')
  if (answer === undefined) throw badRequest('An answer is required')

  const lesson = getContent().lessons.get(lessonId)
  const challenge = lesson?.challenges.find((c) => c.id === challengeId)
  if (!challenge) throw notFound('Challenge not found')

  const mistake = await Mistake.findOne({ user: user._id, lessonId, challengeId, masteredAt: null })
  if (!mistake) throw notFound('That challenge is not in your review pile')
  if (!isDue(mistake, day)) throw badRequest('This one is resting. Come back tomorrow to review it again.')

  const correct = gradeChallenge(challenge, answer)
  const result = applyReview(mistake, correct, day)

  mistake.correctStreak = result.correctStreak
  mistake.misses = result.misses
  mistake.nextReviewDay = result.nextReviewDay
  if (result.mastered) mistake.masteredAt = new Date()
  await mistake.save()

  let levelUp = null
  if (result.xp > 0) {
    const xpBefore = user.xp
    recordActivity(user, day, result.xp)
    levelUp = levelUpBetween(xpBefore, user.xp)
    await user.save()
  }

  return {
    correct,
    explanation: challenge.explanation,
    xpGained: result.xp,
    mastered: result.mastered,
    correctStreak: result.correctStreak,
    levelUp,
    player: serializePlayer(user, day)
  }
}

module.exports = {
  MASTERY_STREAK,
  REVIEW_XP,
  MASTERY_BONUS_XP,
  SESSION_SIZE,
  isDue,
  sortForReview,
  applyReview,
  recordMistake,
  getSummary,
  getSession,
  submitReview
}
