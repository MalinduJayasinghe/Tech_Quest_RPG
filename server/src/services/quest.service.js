const Quest = require('../models/Quest')
const { getContent } = require('../content')
const { badRequest } = require('../utils/httpError')
const { XP_BY_DIFFICULTY, isDue, questStreak, recentDays } = require('./questRules')
const { MAX_ACTIVE_QUESTS, ROLLS_PER_DAY } = require('./questGenerator')
const { recordActivity } = require('./player.service')

// "Active" also matches quests saved before the status field existed.
const ACTIVE = { $nin: ['abandoned', 'completed'] }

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
    status: quest.status ?? 'active',
    dueToday: isDue(quest, today),
    completedToday: quest.completions.includes(today),
    streak: questStreak(quest, today),
    totalCompletions: quest.completions.length,
    recent: recentDays(quest, today),
    createdAt: quest.createdAt
  }
}

/** The numbers the app needs to show the Roll button correctly. */
async function questMeta(userId, day) {
  const [activeCount, rollsToday] = await Promise.all([
    Quest.countDocuments({ user: userId, status: ACTIVE }),
    Quest.countDocuments({ user: userId, rolledOn: day })
  ])
  return {
    maxActive: MAX_ACTIVE_QUESTS,
    activeCount,
    rollsPerDay: ROLLS_PER_DAY,
    rollsLeftToday: Math.max(0, ROLLS_PER_DAY - rollsToday)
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

/**
 * Finishing a lesson completes the quests tied to it. A quest rolled for one lesson is a
 * one-off, so it is retired afterwards and the player can roll something new.
 */
async function completeLinkedQuests(user, lessonId, day) {
  const quests = await Quest.find({ user: user._id, lessonId, status: ACTIVE })
  const done = []
  for (const quest of quests) {
    if (!isDue(quest, day) || quest.completions.includes(day)) continue
    await checkIn(user, quest, day)
    if (quest.templateId?.startsWith('lesson:')) {
      quest.status = 'completed'
      await quest.save()
    }
    done.push(serializeQuest(quest, day))
  }
  return done
}

module.exports = { ACTIVE, serializeQuest, questMeta, checkIn, completeLinkedQuests }
