const router = require('express').Router()
const { requireAuth, loadUser } = require('../middleware/auth')
const review = require('../controllers/review.controller')

router.use(requireAuth)
router.get('/summary', review.summary)
router.get('/session', review.session)
router.post('/answer', loadUser, review.answer)

module.exports = router
