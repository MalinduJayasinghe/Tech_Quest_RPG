const router = require('express').Router()

router.get('/health', (req, res) => res.json({ status: 'ok' }))
router.use('/auth', require('./auth.routes'))
router.use('/quests', require('./quest.routes'))
router.use('/learn', require('./learn.routes'))
router.use('/achievements', require('./achievements.routes'))
router.use('/review', require('./review.routes'))

module.exports = router
