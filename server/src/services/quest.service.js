const Quest = require('../models/Quest')
const { getContent } = require('../content')
const { badRequest } = require('../utils/httpError')
const { XP_BY_DIFFICULTY, isDue, questStreak, recentDays } = require('./questRules')
const { recordActivity } = require('./player.service')

function serializeQuest(quest, today) {
  const lesson = quest.lessonId ? getContent().lessons.get(quest.lessonId) : null
  return {
    id: quest.id,
    title: quest.title,
    notes: quest.notes,
    difficulty: quest.difficulty,
    xp: XP_BY_DIFFICULTY[quest.difficulty],
    repeatDays: quest.repeatDays,
    lessonId: quest.lessonId,
    lessonTitle: lesson ? lesson.title : null,
    dueToday: isDue(quest, today),
    completedToday: quest.completions.includes(today),
    streak: questStreak(quest, today),
    totalCompletions: quest.completions.length,
    recent: recentDays(quest, today),
    createdAt: quest.createdAt
  }
}

async function checkIn(user, quest, day) {
  if (quest.completions.includes(day)) return 0
  if (!isDue(quest, day)) throw badRequest('This quest is not scheduled for today')
  quest.completions.push(day)
  await quest.save()
  const xp = XP_BY_DIFFICULTY[quest.difficulty]
  recordActivity(user, day, xp)
  return xp
}

async function completeLinkedQuests(user, lessonId, day) {
  const quests = await Quest.find({ user: user._id, lessonId })
  const done = []
  for (const quest of quests) {
    if (!isDue(quest, day) || quest.completions.includes(day)) continue
    await checkIn(user, quest, day)
    done.push(serializeQuest(quest, day))
  }
  return done
}

module.exports = { serializeQuest, checkIn, completeLinkedQuests }
