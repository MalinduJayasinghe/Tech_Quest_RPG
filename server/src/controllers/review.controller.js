const mistakes = require('../services/mistakes.service')

async function summary(req, res) {
  res.json(await mistakes.getSummary(req.auth.userId, req.day))
}

async function session(req, res) {
  res.json({ items: await mistakes.getSession(req.auth.userId, req.day) })
}

async function answer(req, res) {
  const { lessonId, challengeId, answer: given } = req.body ?? {}
  res.json(await mistakes.submitReview({ user: req.user, lessonId, challengeId, answer: given, day: req.day }))
}

module.exports = { summary, session, answer }
