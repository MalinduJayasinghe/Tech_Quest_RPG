/**
 * Quest templates for the quest generator.
 *
 * Players do not write their own quests. Each roll picks one template at random, chooses one
 * of its schedules, and creates the quest. Add a template here and it joins the pool: no other
 * code needs to change.
 *
 *   id          unique and stable (a quest remembers the template it came from)
 *   title       up to 80 characters
 *   notes       up to 300 characters
 *   difficulty  easy | medium | hard (decides the XP)
 *   minLevel    the lowest player level that can roll it
 *   schedules   the repeat-day patterns it can get (0 = Sunday ... 6 = Saturday)
 *   requiresReviewChallenge  only offer while a past challenge is ready in Mistake Review
 */
const WEEKDAYS = [1, 2, 3, 4, 5]
const MON_WED_FRI = [1, 3, 5]
const TUE_THU_SAT = [2, 4, 6]
const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6]

const TEMPLATES = [
  {
    id: 'solve-five-challenges',
    title: 'Solve Five Challenges',
    notes: 'Solve five challenges in the Learn tab. Replaying earlier lessons counts too.',
    difficulty: 'medium',
    minLevel: 1,
    schedules: [WEEKDAYS, MON_WED_FRI, TUE_THU_SAT]
  },
  {
    id: 'face-past-failures',
    title: 'Retry a Past Challenge',
    notes: 'Solve one previously missed challenge in Mistake Review.',
    difficulty: 'medium',
    minLevel: 1,
    schedules: [MON_WED_FRI, TUE_THU_SAT, WEEKDAYS],
    requiresReviewChallenge: true
  }
]

/** Quests tied to a lesson are made from this recipe instead of a fixed template. */
const LESSON_QUEST = {
  difficulty: 'medium',
  schedule: EVERY_DAY,
  notes: 'Finish every challenge of this lesson to complete the quest.',
  titleFor: (lessonTitle) => `Conquer: ${lessonTitle}`.slice(0, 80)
}

module.exports = { TEMPLATES, LESSON_QUEST, EVERY_DAY }
