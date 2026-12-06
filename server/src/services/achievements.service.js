const Progress = require('../models/Progress')
const Quest = require('../models/Quest')
const { getContent } = require('../content')
const { levelFromXp } = require('./rpg.service')

const DEFINITIONS = [
  { id: 'first-blood', icon: '🗡️', title: 'First Blood', description: 'Solve your first challenge', stat: 'solvedChallenges', target: 1 },
  { id: 'bug-squasher', icon: '🐛', title: 'Bug Squasher', description: 'Solve 10 challenges', stat: 'solvedChallenges', target: 10 },
  { id: 'scholar', icon: '📜', title: 'Scholar', description: 'Complete 3 lessons', stat: 'lessonsCompleted', target: 3 },
  { id: 'flawless', icon: '⭐', title: 'Flawless', description: 'Earn 3 stars on a lesson', stat: 'threeStarLessons', target: 1 },
  { id: 'quest-giver', icon: '⚔️', title: 'Quest Giver', description: 'Create 3 quests', stat: 'questsCreated', target: 3 },
  { id: 'habit-forger', icon: '🔨', title: 'Habit Forger', description: 'Check in on quests 10 times', stat: 'questCheckIns', target: 10 },
  { id: 'on-fire', icon: '🔥', title: 'On Fire', description: 'Reach a 7-day streak', stat: 'longestStreak', target: 7 },
  { id: 'rising-hero', icon: '🛡️', title: 'Rising Hero', description: 'Reach level 5', stat: 'level', target: 5 },
  { id: 'graduate', icon: '🎓', title: 'Graduate', description: 'Complete every lesson', stat: 'lessonsCompleted', targetFrom: 'totalLessons' }
]

function evaluateAchievements(stats) {
  return DEFINITIONS.map((def) => {
    const target = Math.max(1, def.targetFrom ? stats[def.targetFrom] : def.target)
    const current = Math.min(stats[def.stat] ?? 0, target)
    return {
      id: def.id,
      icon: def.icon,
      title: def.title,
      description: def.description,
      current,
      target,
      unlocked: current >= target
    }
  })
}

async function collectStats(user) {
  const [progress, quests] = await Promise.all([
    Progress.find({ user: user._id }).lean(),
    Quest.find({ user: user._id }, 'completions').lean()
  ])
  return {
    solvedChallenges: progress.reduce((sum, p) => sum + p.answers.filter((a) => a.correct).length, 0),
    lessonsCompleted: progress.filter((p) => p.completed).length,
    threeStarLessons: progress.filter((p) => p.completed && p.stars === 3).length,
    totalLessons: getContent().lessons.size,
    questsCreated: quests.length,
    questCheckIns: quests.reduce((sum, q) => sum + q.completions.length, 0),
    longestStreak: user.streak.longest,
    level: levelFromXp(user.xp)
  }
}

async function buildAchievements(user) {
  return evaluateAchievements(await collectStats(user))
}

module.exports = { DEFINITIONS, evaluateAchievements, collectStats, buildAchievements }
