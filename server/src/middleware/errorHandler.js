const { HttpError } = require('../utils/httpError')
const { config } = require('../config/env')

function notFoundHandler(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
}

function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message, details: err.details })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' })
  }
  if (err.name === 'ValidationError') {
    const details = Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v.message]))
    return res.status(400).json({ message: 'Please fix the highlighted fields', details })
  }
  if (err.name === 'CastError') {
    return res.status(404).json({ message: 'Not found' })
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'That value is already in use' })
  }
  console.error(err)
  res.status(500).json({ message: config.nodeEnv === 'production' ? 'Something went wrong' : err.message })
}

module.exports = { notFoundHandler, errorHandler }
