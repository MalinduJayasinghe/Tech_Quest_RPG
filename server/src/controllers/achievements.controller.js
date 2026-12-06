const { buildAchievements } = require('../services/achievements.service')

async function list(req, res) {
  const achievements = await buildAchievements(req.user)
  res.json({ achievements, unlocked: achievements.filter((a) => a.unlocked).length })
}

module.exports = { list }
