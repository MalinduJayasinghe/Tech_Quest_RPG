const { addDays, dayOfWeek } = require('../utils/date')

const DIFFICULTIES = ['easy', 'medium', 'hard']
const XP_BY_DIFFICULTY = { easy: 10, medium: 20, hard: 35 }
const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6]

function isDue(quest, day) {
  return quest.repeatDays.includes(dayOfWeek(day))
}


function questStreak(quest, today) {
  const done = new Set(quest.completions)
  let streak = 0
  for (let i = 0; i < 366; i++) {
    const day = addDays(today, -i)
    if (!isDue(quest, day)) continue
    if (done.has(day)) streak++
    else if (i > 0) break
  }
  return streak
}

function recentDays(quest, today) {
  const done = new Set(quest.completions)
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(today, i - 6)
    return { day, due: isDue(quest, day), done: done.has(day) }
  })
}

module.exports = { DIFFICULTIES, XP_BY_DIFFICULTY, ALL_DAYS, isDue, questStreak, recentDays }
