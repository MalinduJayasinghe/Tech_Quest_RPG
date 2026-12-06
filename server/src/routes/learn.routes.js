const router = require('express').Router()
const { requireAuth, loadUser } = require('../middleware/auth')
const learn = require('../controllers/learn.controller')

router.use(requireAuth)
router.get('/map', learn.map)
router.get('/lessons/:lessonId', learn.lesson)
router.post('/lessons/:lessonId/challenges/:challengeId/answer', loadUser, learn.answer)

module.exports = router
