const router = require('express').Router()
const { requireAuth, loadUser } = require('../middleware/auth')
const quests = require('../controllers/quest.controller')

router.use(requireAuth)
router.get('/', quests.list)
router.post('/', quests.create)
router.get('/:id', quests.getOne)
router.put('/:id', quests.update)
router.delete('/:id', quests.remove)
router.post('/:id/complete', loadUser, quests.complete)

module.exports = router
