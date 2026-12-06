const Quest = require('../models/Quest')
const { getContent } = require('../content')
const { Validator } = require('../utils/validate')
const { notFound } = require('../utils/httpError')
const { DIFFICULTIES, ALL_DAYS } = require('../services/questRules')
const { serializeQuest, checkIn } = require('../services/quest.service')
const { serializePlayer, levelUpBetween } = require('../services/player.service')

function readQuestInput(body = {}) {
  const v = new Validator()
  const input = {
    title: v.string(body.title, 'title', { min: 2, max: 80, label: 'Title' }),
    notes: v.string(body.notes, 'notes', { min: 0, max: 300, required: false, label: 'Notes' }),
    difficulty: v.oneOf(body.difficulty, 'difficulty', DIFFICULTIES, 'easy'),
    repeatDays: v.weekdays(body.repeatDays, 'repeatDays', ALL_DAYS),
    lessonId: null
  }
  if (body.lessonId !== undefined && body.lessonId !== null && body.lessonId !== '') {
    if (typeof body.lessonId === 'string' && getContent().lessons.has(body.lessonId)) {
      input.lessonId = body.lessonId
    } else {
      v.fail('lessonId', 'Pick a lesson from the list')
    }
  }
  v.check()
  return input
}

async function findOwnedQuest(req) {
  const quest = await Quest.findOne({ _id: req.params.id, user: req.auth.userId })
  if (!quest) throw notFound('Quest not found')
  return quest
}

async function list(req, res) {
  const quests = await Quest.find({ user: req.auth.userId }).sort({ createdAt: -1 })
  res.json({ quests: quests.map((q) => serializeQuest(q, req.day)) })
}

async function getOne(req, res) {
  res.json({ quest: serializeQuest(await findOwnedQuest(req), req.day) })
}

async function create(req, res) {
  const input = readQuestInput(req.body)
  const quest = await Quest.create({ ...input, user: req.auth.userId })
  res.status(201).json({ quest: serializeQuest(quest, req.day) })
}

async function update(req, res) {
  const input = readQuestInput(req.body)
  const quest = await findOwnedQuest(req)
  quest.set(input)
  await quest.save()
  res.json({ quest: serializeQuest(quest, req.day) })
}

async function remove(req, res) {
  const quest = await findOwnedQuest(req)
  await quest.deleteOne()
  res.json({ id: quest.id })
}

async function complete(req, res) {
  const quest = await findOwnedQuest(req)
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

module.exports = { list, getOne, create, update, remove, complete }
