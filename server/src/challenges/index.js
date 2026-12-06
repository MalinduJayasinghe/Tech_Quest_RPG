const multipleChoice = require('./multipleChoice')
const { fillBlank, predictOutput } = require('./textAnswer')
const orderLines = require('./orderLines')
const bugHunt = require('./bugHunt')

const types = {
  multiple_choice: multipleChoice,
  fill_blank: fillBlank,
  predict_output: predictOutput,
  order_lines: orderLines,
  bug_hunt: bugHunt
}

const ID_RE = /^[a-z0-9_-]+$/i
const DEFAULT_XP = 10

function validateChallenge(c, where) {
  const errors = []
  if (!c || typeof c !== 'object') return [`${where}: challenge must be an object`]
  const label = `${where} (${c.id ?? 'no id'})`

  if (typeof c.id !== 'string' || !ID_RE.test(c.id)) errors.push(`${label}: id must match ${ID_RE}`)
  if (typeof c.prompt !== 'string' || !c.prompt.trim()) errors.push(`${label}: prompt is required`)
  if (typeof c.explanation !== 'string' || !c.explanation.trim()) errors.push(`${label}: explanation is required`)
  if (c.hint !== undefined && typeof c.hint !== 'string') errors.push(`${label}: hint must be a string`)
  if (c.code !== undefined && typeof c.code !== 'string') errors.push(`${label}: code must be a string`)
  if (c.xp !== undefined && !(Number.isInteger(c.xp) && c.xp > 0 && c.xp <= 50)) {
    errors.push(`${label}: xp must be an integer between 1 and 50`)
  }

  const type = types[c.type]
  if (!type) {
    errors.push(`${label}: unknown type "${c.type}" (known: ${Object.keys(types).join(', ')})`)
  } else {
    errors.push(...type.validate(c).map((message) => `${label}: ${message}`))
  }
  return errors
}

/** What the mobile app may see before answering: no answers, no explanation. */
function toPublicChallenge(c) {
  return {
    id: c.id,
    type: c.type,
    prompt: c.prompt,
    code: c.code ?? null,
    hint: c.hint ?? null,
    xp: c.xp ?? DEFAULT_XP,
    ...types[c.type].toPublic(c)
  }
}

function gradeChallenge(c, answer) {
  return types[c.type].grade(c, answer)
}

module.exports = { validateChallenge, toPublicChallenge, gradeChallenge, challengeTypes: Object.keys(types), DEFAULT_XP }
