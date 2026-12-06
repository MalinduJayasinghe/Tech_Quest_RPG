const router = require('express').Router()
const { requireAuth, loadUser } = require('../middleware/auth')
const achievements = require('../controllers/achievements.controller')

router.get('/', requireAuth, loadUser, achievements.list)

module.exports = router
