const { addDays, dayDiff } = require('../utils/date')

const XP_PER_LEVEL_UNIT = 50 // total XP for level n is 50 * (n - 1)^2
const MAX_ACTIVE_DAYS = 60

const TITLES = [
  'Novice Coder',
  'Syntax Squire',
  'Variable Ranger',
  'Loop Knight',
  'Method Mage',
  'Debug Paladin',
  'Compiler Sage',
  'Stack Warden',
  'Heap Archmage',
  'Java Legend'
]

function xpForLevel(level) {
  return XP_PER_LEVEL_UNIT * (level - 1) ** 2
}

function levelFromXp(xp) {
  return Math.floor(Math.sqrt(Math.max(0, xp) / XP_PER_LEVEL_UNIT)) + 1
}

function titleForLevel(level) {
  return TITLES[Math.min(level, TITLES.length) - 1]
}

function levelInfo(xp) {
  const level = levelFromXp(xp)
  const floor = xpForLevel(level)
  const next = xpForLevel(level + 1)
  return {
    level,
    title: titleForLevel(level),
    xp,
    xpIntoLevel: xp - floor,
    xpForNextLevel: next - floor
  }
}

function applyActivity(streak, day) {
  const last = streak.lastActiveDay
  if (last && last >= day) return { ...streak } // same day (or clock skew): nothing changes
  const current = last && addDays(last, 1) === day ? streak.current + 1 : 1
  return { current, longest: Math.max(streak.longest, current), lastActiveDay: day }
}

function liveStreak(streak, today) {
  if (!streak.lastActiveDay) return 0
  return dayDiff(today, streak.lastActiveDay) <= 1 ? streak.current : 0
}

function recordActiveDay(activeDays, day) {
  if (activeDays.includes(day)) return activeDays
  return [...activeDays, day].sort().slice(-MAX_ACTIVE_DAYS)
}

function weekStrip(activeDays, today) {
  const set = new Set(activeDays)
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(today, i - 6)
    return { day, active: set.has(day) }
  })
}

module.exports = {
  TITLES,
  xpForLevel,
  levelFromXp,
  titleForLevel,
  levelInfo,
  applyActivity,
  liveStreak,
  recordActiveDay,
  weekStrip
}
