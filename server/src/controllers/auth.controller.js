const bcrypt = require('bcryptjs')
const User = require('../models/User')
const { Validator } = require('../utils/validate')
const { HttpError, unauthorized } = require('../utils/httpError')
const { signToken } = require('../middleware/auth')
const { serializePlayer } = require('../services/player.service')

const BCRYPT_ROUNDS = 10
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', BCRYPT_ROUNDS)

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

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS)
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

module.exports = { register, login, me }
