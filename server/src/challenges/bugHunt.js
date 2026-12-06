module.exports = {
  validate(c) {
    const errors = []
    if (!Array.isArray(c.lines) || c.lines.length < 3 || c.lines.length > 12) {
      errors.push('lines must be an array of 3-12 strings')
    } else if (!c.lines.every((l) => typeof l === 'string' && l.trim().length > 0)) {
      errors.push('every line must be a non-empty string')
    }
    if (!Number.isInteger(c.bugLine) || c.bugLine < 0 || c.bugLine >= (c.lines?.length ?? 0)) {
      errors.push('bugLine must be the index of one of the lines')
    }
    return errors
  },

  toPublic(c) {
    return { lines: c.lines }
  },

  grade(c, answer) {
    return Number.isInteger(answer) && answer === c.bugLine
  }
}
