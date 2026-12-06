module.exports = {
  validate(c) {
    const errors = []
    if (!Array.isArray(c.options) || c.options.length < 2 || c.options.length > 5) {
      errors.push('options must be an array of 2-5 strings')
    } else if (!c.options.every((o) => typeof o === 'string' && o.length > 0)) {
      errors.push('every option must be a non-empty string')
    }
    if (!Number.isInteger(c.answer) || c.answer < 0 || c.answer >= (c.options?.length ?? 0)) {
      errors.push('answer must be the index of one of the options')
    }
    return errors
  },

  toPublic(c) {
    return { options: c.options }
  },

  grade(c, answer) {
    return Number.isInteger(answer) && answer === c.answer
  }
}
