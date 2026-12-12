/**
 * The quest generator.
 *
 * Players cannot write their own quests (that would let them farm XP with pointless ones).
 * Instead each "roll" draws one quest at random from the templates, within these limits.
 * Everything here is a pure function, so the randomness can be tested with a fake `rng`.
 */
const { TEMPLATES, LESSON_QUEST } = require('../content/questTemplates')

const MAX_ACTIVE_QUESTS = 5
const ROLLS_PER_DAY = 3
const LESSON_QUEST_WEIGHT = 3 // lesson quests are drawn more often than a single template

/** Why a roll is not allowed right now, or null when it is. */
function rollBlockedReason({ activeCount, rollsToday }) {
  if (activeCount >= MAX_ACTIVE_QUESTS) {
    return 'Your quest board is full. Finish or abandon a quest to roll a new one.'
  }
  if (rollsToday >= ROLLS_PER_DAY) return 'You have used all your rolls for today. Come back tomorrow.'
  return null
}

function chooseOne(items, rng) {
  return items[Math.min(items.length - 1, Math.floor(rng() * items.length))]
}

function chooseWeighted(candidates, rng) {
  const total = candidates.reduce((sum, c) => sum + c.weight, 0)
  let roll = rng() * total
  for (const candidate of candidates) {
    roll -= candidate.weight
    if (roll < 0) return candidate
  }
  return candidates[candidates.length - 1]
}

/**
 * Draws one quest.
 *  level              the player's level (hard quests need a higher level)
 *  activeTemplateIds  Set of template ids already on the board (no duplicates)
 *  activeLessonIds    Set of lesson ids that already have a quest
 *  availableLessons   [{ id, title }] lessons the player can open right now
 *  availableReviewCount number of past challenges ready to retry
 * Returns the quest fields, or null when nothing can be drawn.
 */
function pickQuest({
  level,
  activeTemplateIds = new Set(),
  activeLessonIds = new Set(),
  availableLessons = [],
  availableReviewCount = 0,
  rng = Math.random
}) {
  const candidates = TEMPLATES.filter(
    (t) =>
      t.minLevel <= level &&
      !activeTemplateIds.has(t.id) &&
      (!t.requiresReviewChallenge || availableReviewCount > 0)
  ).map((template) => ({
    kind: 'template',
    template,
    weight: 1
  }))
  for (const lesson of availableLessons) {
    if (!activeLessonIds.has(lesson.id)) candidates.push({ kind: 'lesson', lesson, weight: LESSON_QUEST_WEIGHT })
  }
  if (candidates.length === 0) return null

  const chosen = chooseWeighted(candidates, rng)
  if (chosen.kind === 'lesson') {
    return {
      templateId: `lesson:${chosen.lesson.id}`,
      title: LESSON_QUEST.titleFor(chosen.lesson.title),
      notes: LESSON_QUEST.notes,
      difficulty: LESSON_QUEST.difficulty,
      repeatDays: [...LESSON_QUEST.schedule],
      lessonId: chosen.lesson.id
    }
  }

  const { template } = chosen
  return {
    templateId: template.id,
    title: template.title,
    notes: template.notes,
    difficulty: template.difficulty,
    repeatDays: [...chooseOne(template.schedules, rng)],
    lessonId: null
  }
}

module.exports = { MAX_ACTIVE_QUESTS, ROLLS_PER_DAY, rollBlockedReason, pickQuest }
