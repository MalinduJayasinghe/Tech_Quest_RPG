const bcrypt = require('bcryptjs')
const User = require('../models/User')
const { Validator } = require('../utils/validate')
const { HttpError, unauthorized } = require('../utils/httpError')
const { signToken } = require('../middleware/auth')
const { serializePlayer } = require('../services/player.service')
const account = require('../services/account.service')
const { config } = require('../config/env')

const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', config.bcryptRounds)

async function register(req, res) {
  const body = req.body ?? {}
  const v = new Validator()
  const name = v.string(body.name, 'name', { min: 2, max: 40, label: 'Name' })
  const email = v.email(body.email)
  const password = v.password(body.password)
  v.check()

  if (await User.exists({ email })) {
    throw new HttpError(409, 'An account with this email already exists', { email: 'This email is already registered' })
  }

  const passwordHash = await bcrypt.hash(password, config.bcryptRounds)
  const user = await User.create({ name, email, passwordHash })
  res.status(201).json({ token: signToken(user.id), player: serializePlayer(user, req.day) })
}

async function login(req, res) {
  const body = req.body ?? {}
  const v = new Validator()
  const email = v.email(body.email)
  const password = typeof body.password === 'string' ? body.password : ''
  if (!password) v.fail('password', 'Password is required')
  v.check()

  const user = await User.findOne({ email }).select('+passwordHash')
  const matches = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH)
  if (!user || !matches) throw unauthorized('Invalid email or password')

  res.json({ token: signToken(user.id), player: serializePlayer(user, req.day) })
}

function me(req, res) {
  res.json({ player: serializePlayer(req.user, req.day) })
}

/** Always answers the same way, so nobody can use it to find out which emails are registered. */
async function forgotPassword(req, res) {
  const v = new Validator()
  const email = v.email((req.body ?? {}).email)
  v.check()
  await account.requestPasswordReset({ email })
  res.json({ message: 'If that email is registered, a reset code is on its way.' })
}

async function resetPassword(req, res) {
  const body = req.body ?? {}
  const v = new Validator()
  const email = v.email(body.email)
  const password = v.password(body.password)
  v.check()
  await account.resetPassword({ email, code: body.code, password })
  res.json({ message: 'Your password has been updated. You can sign in now.' })
}

async function updateMe(req, res) {
  const user = await account.changeName(req.user, (req.body ?? {}).name)
  res.json({ player: serializePlayer(user, req.day) })
}

async function deleteMe(req, res) {
  await account.deleteAccount(req.user, (req.body ?? {}).password)
  res.json({ message: 'Your account has been deleted.' })
}

module.exports = { register, login, me, forgotPassword, resetPassword, updateMe, deleteMe }
