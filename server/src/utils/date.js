const DAY_RE = /^\d{4}-\d{2}-\d{2}$/

function toUtcDate(day) {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

function isDayString(value) {
  if (typeof value !== 'string' || !DAY_RE.test(value)) return false
  return toUtcDate(value).toISOString().slice(0, 10) === value
}

function utcDay(now = new Date()) {
  return now.toISOString().slice(0, 10)
}

function addDays(day, n) {
  const date = toUtcDate(day)
  date.setUTCDate(date.getUTCDate() + n)
  return date.toISOString().slice(0, 10)
}

function dayDiff(a, b) {
  return Math.round((toUtcDate(a) - toUtcDate(b)) / 86400000)
}

function dayOfWeek(day) {
  return toUtcDate(day).getUTCDay()
}

function resolveDay(headerValue, now = new Date()) {
  const serverDay = utcDay(now)
  if (isDayString(headerValue) && Math.abs(dayDiff(headerValue, serverDay)) <= 1) {
    return headerValue
  }
  return serverDay
}

module.exports = { isDayString, utcDay, addDays, dayDiff, dayOfWeek, resolveDay }
