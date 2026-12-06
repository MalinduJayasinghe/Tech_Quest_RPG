const { levelFromXp, titleForLevel, levelInfo, applyActivity, liveStreak, recordActiveDay, weekStrip } = require('./rpg.service')

function recordActivity(user, day, xp = 0) {
  user.xp += xp
  user.streak = applyActivity(
    {
      current: user.streak.current,
      longest: user.streak.longest,
      lastActiveDay: user.streak.lastActiveDay
    },
    day
  )
  user.activeDays = recordActiveDay(user.activeDays, day)
}

function levelUpBetween(xpBefore, xpAfter) {
  const from = levelFromXp(xpBefore)
  const to = levelFromXp(xpAfter)
  return to > from ? { from, to, title: titleForLevel(to) } : null
}

function serializePlayer(user, today) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    ...levelInfo(user.xp),
    streak: {
      current: liveStreak(user.streak, today),
      longest: user.streak.longest,
      activeToday: user.streak.lastActiveDay === today
    },
    week: weekStrip(user.activeDays, today),
    joinedAt: user.createdAt
  }
}

module.exports = { recordActivity, levelUpBetween, serializePlayer }
