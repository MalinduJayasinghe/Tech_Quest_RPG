/**
 * Rules for the password reset code, as small pure functions.
 * The code is 6 digits, valid for 15 minutes, with a handful of tries and a resend cooldown.
 */
const crypto = require('node:crypto')

const CODE_TTL_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 5
const RESEND_COOLDOWN_MS = 60 * 1000
const CODE_RE = /^\d{6}$/

/** A random 6-digit code from a secure random source (leading zeros are kept). */
function generateCode(randomInt = crypto.randomInt) {
  return String(randomInt(0, 1_000_000)).padStart(6, '0')
}

/** Only this hash is stored. It is tied to the user, so a leaked hash cannot be reused elsewhere. */
function hashCode(secret, userId, code) {
  return crypto.createHmac('sha256', secret).update(`${userId}:${code}`).digest('hex')
}

function hashesMatch(a, b) {
  const x = Buffer.from(a ?? '', 'utf8')
  const y = Buffer.from(b ?? '', 'utf8')
  return x.length === y.length && crypto.timingSafeEqual(x, y)
}

function isExpired(expiresAt, now) {
  return !expiresAt || new Date(expiresAt).getTime() <= now
}

/** A new code may be sent when none was sent in the last minute. */
function canSendNewCode(requestedAt, now) {
  return !requestedAt || now - new Date(requestedAt).getTime() >= RESEND_COOLDOWN_MS
}

module.exports = {
  CODE_TTL_MS,
  MAX_ATTEMPTS,
  RESEND_COOLDOWN_MS,
  CODE_RE,
  generateCode,
  hashCode,
  hashesMatch,
  isExpired,
  canSendNewCode
}
