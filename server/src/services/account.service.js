/**
 * Account management: forgot password, change name, delete account.
 * The functions take what they need as arguments (the mail sender, the clock), so tests can
 * run them without sending email or waiting.
 */
const bcrypt = require('bcryptjs')
const User = require('../models/User')
const Quest = require('../models/Quest')
const Progress = require('../models/Progress')
const Mistake = require('../models/Mistake')
const { config } = require('../config/env')
const { Validator } = require('../utils/validate')
const { badRequest } = require('../utils/httpError')
const reset = require('../utils/resetCode')
const mailer = require('./mailer')

const INVALID_CODE = 'That code is not valid or has expired. Request a new one.'

function clearResetState(user) {
  user.resetCodeHash = null
  user.resetCodeExpiresAt = null
  user.resetAttempts = 0
}

/**
 * Emails a reset code. It never reveals whether the email is registered: the caller always
 * answers the same way. The email is sent in the background so the response time does not
 * give the answer away either. Returns { mail }: a promise that settles when the email has been
 * handled. Callers should not wait for it (tests do).
 */
async function requestPasswordReset({ email, now = Date.now(), send = mailer.sendMail, randomInt }) {
  const user = await User.findOne({ email }).select('+resetRequestedAt')
  if (!user || !reset.canSendNewCode(user.resetRequestedAt, now)) return { mail: Promise.resolve() }

  const code = reset.generateCode(randomInt)
  user.resetCodeHash = reset.hashCode(config.jwtSecret, user.id, code)
  user.resetCodeExpiresAt = new Date(now + reset.CODE_TTL_MS)
  user.resetAttempts = 0
  user.resetRequestedAt = new Date(now)
  await user.save()

  const mail = send({
    to: user.email,
    subject: 'Your Tech Quest RPG reset code',
    text:
      `Hi ${user.name},\n\n` +
      `Your password reset code is ${code}\n` +
      `It works for ${reset.CODE_TTL_MS / 60000} minutes. If you did not ask for it, you can ignore this email.\n\n` +
      '- Tech Quest RPG'
  }).catch((err) => console.error('[mail] Could not send the reset code:', err.message))
  return { mail }
}

/** Checks the emailed code and sets the new password. */
async function resetPassword({ email, code, password, now = Date.now() }) {
  const invalid = () => badRequest(INVALID_CODE, { code: INVALID_CODE })
  if (typeof code !== 'string' || !reset.CODE_RE.test(code.trim())) throw invalid()

  const user = await User.findOne({ email }).select('+resetCodeHash +resetCodeExpiresAt +resetAttempts')
  if (!user || !user.resetCodeHash) throw invalid()

  if (reset.isExpired(user.resetCodeExpiresAt, now) || user.resetAttempts >= reset.MAX_ATTEMPTS) {
    clearResetState(user)
    await user.save()
    throw invalid()
  }

  const expected = reset.hashCode(config.jwtSecret, user.id, code.trim())
  if (!reset.hashesMatch(user.resetCodeHash, expected)) {
    user.resetAttempts += 1
    if (user.resetAttempts >= reset.MAX_ATTEMPTS) clearResetState(user) // too many guesses: the code dies
    await user.save()
    throw invalid()
  }

  user.passwordHash = await bcrypt.hash(password, config.bcryptRounds)
  clearResetState(user)
  user.resetRequestedAt = null
  await user.save()
}

async function changeName(user, rawName) {
  const v = new Validator()
  const name = v.string(rawName, 'name', { min: 2, max: 40, label: 'Name' })
  v.check()
  user.name = name
  await user.save()
  return user
}

/** Deletes the account and everything that belongs to it. The password confirms it is really them. */
async function deleteAccount(user, password) {
  if (typeof password !== 'string' || !password) {
    throw badRequest('Enter your password to confirm', { password: 'Password is required' })
  }
  const withHash = await User.findById(user._id).select('+passwordHash')
  const matches = withHash ? await bcrypt.compare(password, withHash.passwordHash) : false
  // 400, not 401: a 401 would make the app think the session expired and sign the player out.
  if (!matches) throw badRequest('Incorrect password', { password: 'Incorrect password' })

  await Promise.all([
    Quest.deleteMany({ user: user._id }),
    Progress.deleteMany({ user: user._id }),
    Mistake.deleteMany({ user: user._id })
  ])
  await User.deleteOne({ _id: user._id })
}

module.exports = { requestPasswordReset, resetPassword, changeName, deleteAccount }
