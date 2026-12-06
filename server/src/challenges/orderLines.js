function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

module.exports = {
  validate(c) {
    const errors = []
    if (!Array.isArray(c.lines) || c.lines.length < 2 || c.lines.length > 8) {
      errors.push('lines must be an array of 2-8 strings')
    } else if (!c.lines.every((l) => typeof l === 'string' && l.trim().length > 0)) {
      errors.push('every line must be a non-empty string')
    }
    return errors
  },

  toPublic(c) {
    const indexed = c.lines.map((text, id) => ({ id, text }))
    let shuffled = shuffle(indexed)
    // Never hand out the solved order (only possible to avoid if lines differ).
    const distinct = new Set(c.lines).size > 1
    let guard = 0
    while (distinct && shuffled.every((l, i) => l.text === c.lines[i]) && guard++ < 20) {
      shuffled = shuffle(indexed)
    }
    return { lines: shuffled }
  },

  grade(c, answer) {
    if (!Array.isArray(answer) || answer.length !== c.lines.length) return false
    if (!answer.every((id) => Number.isInteger(id) && id >= 0 && id < c.lines.length)) return false
    if (new Set(answer).size !== answer.length) return false
    return answer.every((id, position) => c.lines[id] === c.lines[position])
  }
}
