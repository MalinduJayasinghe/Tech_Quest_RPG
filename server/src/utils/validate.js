const { badRequest } = require('./httpError')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

class Validator {
  constructor() {
    this.errors = {}
  }

  fail(field, message) {
    if (!this.errors[field]) this.errors[field] = message
  }

  string(value, field, { min = 1, max = 200, required = true, label = field } = {}) {
    if (value === undefined || value === null || value === '') {
      if (required) this.fail(field, `${label} is required`)
      return ''
    }
    if (typeof value !== 'string') {
      this.fail(field, `${label} must be text`)
      return ''
    }
    const trimmed = value.trim()
    if (trimmed.length < min) this.fail(field, `${label} must be at least ${min} characters`)
    if (trimmed.length > max) this.fail(field, `${label} must be at most ${max} characters`)
    return trimmed
  }

  email(value) {
    const email = this.string(value, 'email', { max: 120, label: 'Email' }).toLowerCase()
    if (email && !EMAIL_RE.test(email)) this.fail('email', 'Enter a valid email address')
    return email
  }

  password(value, field = 'password') {
    if (typeof value !== 'string' || value.length === 0) {
      this.fail(field, 'Password is required')
      return ''
    }
    if (value.length < 8) this.fail(field, 'Password must be at least 8 characters')
    if (Buffer.byteLength(value) > 72) this.fail(field, 'Password is too long (72 bytes max)')
    return value
  }

  oneOf(value, field, allowed, fallback) {
    if (value === undefined || value === null) return fallback
    if (!allowed.includes(value)) {
      this.fail(field, `${field} must be one of: ${allowed.join(', ')}`)
      return fallback
    }
    return value
  }

  weekdays(value, field, fallback) {
    if (value === undefined || value === null) return fallback
    const valid =
      Array.isArray(value) && value.length > 0 && value.every((d) => Number.isInteger(d) && d >= 0 && d <= 6)
    if (!valid) {
      this.fail(field, 'Pick at least one day of the week')
      return fallback
    }
    return [...new Set(value)].sort((a, b) => a - b)
  }

  check() {
    if (Object.keys(this.errors).length) {
      throw badRequest('Please fix the highlighted fields', this.errors)
    }
  }
}

module.exports = { Validator }
