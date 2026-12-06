const router = require('express').Router()
const { requireAuth, loadUser } = require('../middleware/auth')
const auth = require('../controllers/auth.controller')
const { createRateLimiter } = require('../middleware/rateLimit')
const { config } = require('../config/env')

const authLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: config.authRateLimitMax })

router.post('/register', authLimiter, auth.register)
router.post('/login', authLimiter, auth.login)
router.get('/me', requireAuth, loadUser, auth.me)

module.exports = router
