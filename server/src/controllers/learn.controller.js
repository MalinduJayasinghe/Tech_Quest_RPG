const learn = require('../services/learn.service')

async function map(req, res) {
  res.json({ realms: await learn.buildMap(req.auth.userId) })
}

async function lesson(req, res) {
  res.json(await learn.getLesson(req.auth.userId, req.params.lessonId))
}

async function answer(req, res) {
  const result = await learn.submitAnswer({
    user: req.user,
    lessonId: req.params.lessonId,
    challengeId: req.params.challengeId,
    answer: (req.body ?? {}).answer,
    day: req.day
  })
  res.json(result)
}

module.exports = { map, lesson, answer }
