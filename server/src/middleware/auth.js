const jwt = require('jsonwebtoken')
const { config } = require('../config/env')
const { unauthorized } = require('../utils/httpError')
const User = require('../models/User')

function requireAuth(req, res, next) {
  const [scheme, token] = (req.get('authorization') || '').split(' ')
  if (scheme !== 'Bearer' || !token) throw unauthorized()
  try {
    const payload = jwt.verify(token, config.jwtSecret)
    req.auth = { userId: payload.sub }
  } catch {
    throw unauthorized('Your session has expired. Please sign in again.')
  }
  next()
}

async function loadUser(req, res, next) {
  const user = await User.findById(req.auth.userId)
  if (!user) throw unauthorized('This account no longer exists')
  req.user = user
  next()
}

function signToken(userId) {
  return jwt.sign({ sub: String(userId) }, config.jwtSecret, { expiresIn: config.jwtExpiresIn })
}

module.exports = { requireAuth, loadUser, signToken }
