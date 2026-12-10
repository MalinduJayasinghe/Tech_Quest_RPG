const router = require('express').Router()
const { requireAuth, loadUser } = require('../middleware/auth')
const quests = require('../controllers/quest.controller')

// There is no create/update route on purpose: quests come from the generator.
router.use(requireAuth)
router.get('/', quests.list)
router.post('/roll', loadUser, quests.roll)
router.post('/:id/abandon', quests.abandon)
router.post('/:id/complete', loadUser, quests.complete)

module.exports = router
