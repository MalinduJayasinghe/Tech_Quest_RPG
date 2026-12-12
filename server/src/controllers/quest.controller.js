const Quest = require('../models/Quest')
const { notFound, badRequest, conflict } = require('../utils/httpError')
const { levelFromXp } = require('../services/rpg.service')
const { pickQuest, rollBlockedReason } = require('../services/questGenerator')
const { ACTIVE, serializeQuest, questMeta, checkIn } = require('../services/quest.service')
const { buildMap } = require('../services/learn.service')
const { serializePlayer, levelUpBetween } = require('../services/player.service')
const Mistake = require('../models/Mistake')

async function findOwnedQuest(req) {
  const quest = await Quest.findOne({ _id: req.params.id, user: req.auth.userId })
  if (!quest) throw notFound('Quest not found')
  return quest
}

/** Active quests, plus a lesson quest that was finished today so the player sees it ticked off. */
async function list(req, res) {
  const quests = await Quest.find({
    user: req.auth.userId,
    $or: [{ status: ACTIVE }, { status: 'completed', completions: req.day }]
  }).sort({ createdAt: -1 })
  res.json({
    quests: quests.map((q) => serializeQuest(q, req.day)),
    meta: await questMeta(req.auth.userId, req.day)
  })
}

/** Rolls one random quest. The player picks nothing, so every quest comes from the templates. */
async function roll(req, res) {
  const userId = req.auth.userId
  const meta = await questMeta(userId, req.day)
  const blocked = rollBlockedReason({
    activeCount: meta.activeCount,
    rollsToday: meta.rollsPerDay - meta.rollsLeftToday
  })
  if (blocked) throw conflict(blocked)

  const [active, realms, availableReviewCount] = await Promise.all([
    Quest.find({ user: userId, status: ACTIVE }, 'templateId lessonId'),
    buildMap(userId),
    Mistake.countDocuments({ user: userId, masteredAt: null, nextReviewDay: { $lte: req.day } })
  ])
  const availableLessons = realms.flatMap((r) => r.lessons).filter((l) => l.status === 'available')

  const picked = pickQuest({
    level: levelFromXp(req.user.xp),
    activeTemplateIds: new Set(active.map((q) => q.templateId).filter(Boolean)),
    activeLessonIds: new Set(active.map((q) => q.lessonId).filter(Boolean)),
    availableLessons,
    availableReviewCount
  })
  if (!picked) throw conflict('No new quests are available right now. Finish one first, or level up to unlock more.')

  const quest = await Quest.create({ ...picked, user: userId, rolledOn: req.day })
  res.status(201).json({ quest: serializeQuest(quest, req.day), meta: await questMeta(userId, req.day) })
}

/** Gives a quest up. It leaves the board for good, and the roll it used is not refunded. */
async function abandon(req, res) {
  const quest = await findOwnedQuest(req)
  if (quest.status === 'abandoned' || quest.status === 'completed') throw badRequest('This quest is already finished')
  quest.status = 'abandoned'
  quest.abandonedAt = new Date()
  await quest.save()
  res.json({ id: quest.id, meta: await questMeta(req.auth.userId, req.day) })
}

async function complete(req, res) {
  const quest = await findOwnedQuest(req)
  if (quest.status === 'abandoned' || quest.status === 'completed') throw badRequest('This quest is no longer active')
  const xpBefore = req.user.xp
  const xpGained = await checkIn(req.user, quest, req.day)
  if (xpGained > 0) await req.user.save()
  res.json({
    quest: serializeQuest(quest, req.day),
    xpGained,
    levelUp: levelUpBetween(xpBefore, req.user.xp),
    player: serializePlayer(req.user, req.day)
  })
}

module.exports = { list, roll, abandon, complete }
