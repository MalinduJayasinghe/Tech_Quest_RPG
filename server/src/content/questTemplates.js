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
 */
const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6]
const WEEKDAYS = [1, 2, 3, 4, 5]
const MON_WED_FRI = [1, 3, 5]
const TUE_THU_SAT = [2, 4, 6]
const TUE_THU = [2, 4]
const WEEKEND = [0, 6]

const TEMPLATES = [
  // Easy: small daily rituals
  {
    id: 'scout-the-docs',
    title: 'Scout the Docs',
    notes: 'Read one page of the official Java documentation or a tutorial and note one new thing.',
    difficulty: 'easy',
    minLevel: 1,
    schedules: [EVERY_DAY, WEEKDAYS]
  },
  {
    id: 'rubber-duck-council',
    title: 'Rubber Duck Council',
    notes: 'Explain one Java idea out loud as if you were teaching a rubber duck.',
    difficulty: 'easy',
    minLevel: 1,
    schedules: [EVERY_DAY, WEEKDAYS]
  },
  {
    id: 'reread-the-scrolls',
    title: 'Reread the Scrolls',
    notes: 'Spend five minutes looking back over the last lesson you completed.',
    difficulty: 'easy',
    minLevel: 1,
    schedules: [EVERY_DAY, MON_WED_FRI]
  },
  {
    id: 'campfire-rest',
    title: 'Rest at the Campfire',
    notes: 'Stand up, stretch and rest your eyes for five minutes away from every screen.',
    difficulty: 'easy',
    minLevel: 1,
    schedules: [EVERY_DAY, WEEKDAYS]
  },
  {
    id: 'spell-flashcards',
    title: 'Spell Flashcards',
    notes: 'Write three Java keywords on paper and say in your own words what each one does.',
    difficulty: 'easy',
    minLevel: 1,
    schedules: [WEEKDAYS, MON_WED_FRI]
  },

  // Medium: focused practice
  {
    id: 'forge-a-mini-program',
    title: 'Forge a Mini Program',
    notes: 'Write a tiny Java program from memory. No copying, and no peeking at old code.',
    difficulty: 'medium',
    minLevel: 1,
    schedules: [WEEKDAYS, MON_WED_FRI, TUE_THU_SAT]
  },
  {
    id: 'slay-five-challenges',
    title: 'Slay Five Challenges',
    notes: 'Solve five challenges in the Learn tab. Replaying earlier lessons counts too.',
    difficulty: 'medium',
    minLevel: 1,
    schedules: [WEEKDAYS, MON_WED_FRI]
  },
  {
    id: 'trace-the-runes',
    title: 'Trace the Runes',
    notes: 'Pick a short piece of code and write down its output by hand before you run it.',
    difficulty: 'medium',
    minLevel: 1,
    schedules: [MON_WED_FRI, TUE_THU_SAT]
  },
  {
    id: 'bug-hunt-patrol',
    title: 'Bug Hunt Patrol',
    notes: 'Break a small program on purpose, then find the bug using only the error message.',
    difficulty: 'medium',
    minLevel: 1,
    schedules: [MON_WED_FRI, TUE_THU_SAT]
  },
  {
    id: 'name-things-well',
    title: 'Name Things Well',
    notes: 'Improve the names of three variables or methods in your own code so they explain themselves.',
    difficulty: 'medium',
    minLevel: 2,
    schedules: [TUE_THU_SAT, WEEKDAYS]
  },
  {
    id: 'face-past-failures',
    title: 'Face Your Past Failures',
    notes: 'Open Mistake Review on the Home tab and clear every question waiting for you.',
    difficulty: 'medium',
    minLevel: 1,
    schedules: [MON_WED_FRI, TUE_THU_SAT, WEEKDAYS]
  },

  // Hard: bigger commitments
  {
    id: 'build-a-feature',
    title: 'Build a Feature',
    notes: 'Add one new feature to a project of your own and test that it works.',
    difficulty: 'hard',
    minLevel: 3,
    schedules: [TUE_THU, WEEKEND, MON_WED_FRI]
  },
  {
    id: 'teach-a-fellow-adventurer',
    title: 'Teach a Fellow Adventurer',
    notes: 'Explain a Java topic to a friend, or write a short post about it, without notes.',
    difficulty: 'hard',
    minLevel: 3,
    schedules: [TUE_THU, WEEKEND]
  },
  {
    id: 'solo-expedition',
    title: 'Solo Expedition',
    notes: 'Solve a small coding problem from scratch with no hints and no AI help.',
    difficulty: 'hard',
    minLevel: 3,
    schedules: [TUE_THU, MON_WED_FRI, WEEKEND]
  },
  {
    id: 'refactor-the-castle',
    title: 'Refactor the Castle',
    notes: 'Take an old piece of your code and make it cleaner without changing what it does.',
    difficulty: 'hard',
    minLevel: 4,
    schedules: [TUE_THU, WEEKEND]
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
