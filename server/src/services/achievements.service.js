/**
 * Achievements (badges).
 *
 * Nothing is stored: every badge is derived from data that already exists (progress,
 * quests, streak, XP), so badges can be added or tuned without a database migration.
 * `evaluateAchievements` is a pure function of a stats object, which keeps it easy to test.
 *
 * A definition counts one stat towards a fixed `target`. Two special forms exist:
 *  - `targetFrom`: the target comes from the stats (for example the number of lessons that exist)
 *  - `realm`: the badge is earned by finishing every lesson of one realm
 */
const Progress = require('../models/Progress')
const Quest = require('../models/Quest')
const Mistake = require('../models/Mistake')
const { getContent } = require('../content')
const { levelFromXp } = require('./rpg.service')

const DEFINITIONS = [
  // Learning
  { id: 'first-blood', icon: '🗡️', title: 'First Blood', description: 'Solve your first challenge', stat: 'solvedChallenges', target: 1 },
  { id: 'bug-squasher', icon: '🐛', title: 'Bug Squasher', description: 'Solve 10 challenges', stat: 'solvedChallenges', target: 10 },
  { id: 'code-slayer', icon: '🐉', title: 'Code Slayer', description: 'Solve 50 challenges', stat: 'solvedChallenges', target: 50 },
  { id: 'centurion', icon: '💯', title: 'Centurion', description: 'Solve 100 challenges', stat: 'solvedChallenges', target: 100 },
  { id: 'scholar', icon: '📜', title: 'Scholar', description: 'Complete 3 lessons', stat: 'lessonsCompleted', target: 3 },
  { id: 'flawless', icon: '⭐', title: 'Flawless', description: 'Earn 3 stars on a lesson', stat: 'threeStarLessons', target: 1 },
  { id: 'stargazer', icon: '🌟', title: 'Stargazer', description: 'Earn 3 stars on 5 lessons', stat: 'threeStarLessons', target: 5 },
  { id: 'constellation', icon: '🌌', title: 'Constellation', description: 'Earn 3 stars on 10 lessons', stat: 'threeStarLessons', target: 10 },

  // Realms
  { id: 'village-hero', icon: '🏡', title: 'Village Hero', description: 'Finish every Java Basics lesson', realm: 'java-basics' },
  { id: 'road-warden', icon: '🧭', title: 'Road Warden', description: 'Finish every Java Intermediate lesson', realm: 'java-intermediate' },
  { id: 'archmage', icon: '🧙', title: 'Archmage', description: 'Finish every Java Advanced lesson', realm: 'java-advanced' },
  { id: 'java-graduate', icon: '🎓', title: 'Java Graduate', description: 'Complete every Java lesson', stat: 'lessonsCompleted', targetFrom: 'totalLessons' },

  // Habits
  { id: 'quest-taker', icon: '⚔️', title: 'Quest Taker', description: 'Accept 3 quests', stat: 'questsAccepted', target: 3 },
  { id: 'habit-forger', icon: '🔨', title: 'Habit Forger', description: 'Check in on quests 10 times', stat: 'questCheckIns', target: 10 },
  { id: 'quest-veteran', icon: '🏅', title: 'Quest Veteran', description: 'Check in on quests 50 times', stat: 'questCheckIns', target: 50 },
  { id: 'on-fire', icon: '🔥', title: 'On Fire', description: 'Reach a 7-day streak', stat: 'longestStreak', target: 7 },
  { id: 'unstoppable', icon: '⚡', title: 'Unstoppable', description: 'Reach a 30-day streak', stat: 'longestStreak', target: 30 },

  // Mistakes
  { id: 'second-wind', icon: '💨', title: 'Second Wind', description: 'Master your first mistake', stat: 'mistakesMastered', target: 1 },
  { id: 'bounce-back', icon: '🦘', title: 'Bounce Back', description: 'Master 10 mistakes', stat: 'mistakesMastered', target: 10 },
  { id: 'phoenix-rising', icon: '🦅', title: 'Phoenix Rising', description: 'Master 25 mistakes', stat: 'mistakesMastered', target: 25 },

  // Levels
  { id: 'rising-hero', icon: '🛡️', title: 'Rising Hero', description: 'Reach level 5', stat: 'level', target: 5 },
  { id: 'veteran', icon: '🎖️', title: 'Veteran', description: 'Reach level 7', stat: 'level', target: 7 }
]

/** Works out { current, target } for one definition, or null when it does not apply. */
function measure(def, stats) {
  if (def.realm) {
    const total = stats.realmTotals?.[def.realm]
    if (!total) return null // that realm does not exist (any more), so the badge is hidden
    return { current: Math.min(stats.realmCompleted?.[def.realm] ?? 0, total), target: total }
  }
  const target = Math.max(1, def.targetFrom ? stats[def.targetFrom] : def.target)
  return { current: Math.min(stats[def.stat] ?? 0, target), target }
}

/** stats -> every achievement with its progress. Pure. */
function evaluateAchievements(stats) {
  return DEFINITIONS.flatMap((def) => {
    const progress = measure(def, stats)
    if (!progress) return []
    return [
      {
        id: def.id,
        icon: def.icon,
        title: def.title,
        description: def.description,
        current: progress.current,
        target: progress.target,
        unlocked: progress.current >= progress.target
      }
    ]
  })
}

/** Collects the numbers the achievements need for one player. */
async function collectStats(user) {
  const [progress, quests, mistakesMastered] = await Promise.all([
    Progress.find({ user: user._id }).lean(),
    Quest.find({ user: user._id }, 'completions').lean(), // includes abandoned and finished quests
    Mistake.countDocuments({ user: user._id, masteredAt: { $ne: null } })
  ])
  const { realms, lessons } = getContent()

  // Ignore progress for lessons that were removed from the content.
  const known = progress.filter((p) => lessons.has(p.lessonId))
  const completedIds = new Set(known.filter((p) => p.completed).map((p) => p.lessonId))

  const realmTotals = {}
  const realmCompleted = {}
  for (const realm of realms) {
    realmTotals[realm.id] = realm.lessons.length
    realmCompleted[realm.id] = realm.lessons.filter((l) => completedIds.has(l.id)).length
  }

  return {
    solvedChallenges: known.reduce((sum, p) => sum + p.answers.filter((a) => a.correct).length, 0),
    lessonsCompleted: completedIds.size,
    threeStarLessons: known.filter((p) => p.completed && p.stars === 3).length,
    totalLessons: lessons.size,
    realmTotals,
    realmCompleted,
    questsAccepted: quests.length,
    mistakesMastered,
    questCheckIns: quests.reduce((sum, q) => sum + q.completions.length, 0),
    longestStreak: user.streak.longest,
    level: levelFromXp(user.xp)
  }
}

async function buildAchievements(user) {
  return evaluateAchievements(await collectStats(user))
}

module.exports = { DEFINITIONS, evaluateAchievements, collectStats, buildAchievements }
