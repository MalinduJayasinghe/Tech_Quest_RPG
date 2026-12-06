function normalize(text, caseSensitive = true) {
  const lines = String(text)
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trim().replace(/\s+/g, ' '))
  while (lines.length && lines[0] === '') lines.shift()
  while (lines.length && lines[lines.length - 1] === '') lines.pop()
  const joined = lines.join('\n')
  return caseSensitive ? joined : joined.toLowerCase()
}

function createTextType({ requirePlaceholder }) {
  return {
    validate(c) {
      const errors = []
      if (!Array.isArray(c.answers) || c.answers.length === 0 || !c.answers.every((a) => typeof a === 'string' && a.trim())) {
        errors.push('answers must be a non-empty array of non-empty strings')
      }
      if (requirePlaceholder && !(typeof c.code === 'string' && c.code.includes('___'))) {
        errors.push('fill_blank needs a `code` field containing the ___ blank')
      }
      return errors
    },

    toPublic(c) {
      return {
        placeholder: c.placeholder ?? (requirePlaceholder ? 'Fill the blank' : 'Type the output'),
        multiline: !requirePlaceholder && c.answers.some((a) => a.includes('\n'))
      }
    },

    grade(c, answer) {
      if (typeof answer !== 'string' || answer.length > 500) return false
      const caseSensitive = c.caseSensitive !== false
      const given = normalize(answer, caseSensitive)
      return c.answers.some((a) => normalize(a, caseSensitive) === given)
    }
  }
}

module.exports = {
  fillBlank: createTextType({ requirePlaceholder: true }),
  predictOutput: createTextType({ requirePlaceholder: false }),
  normalize
}
