const { resolveDay } = require('../utils/date')

module.exports = function dayContext(req, res, next) {
  req.day = resolveDay(req.get('x-local-date'))
  next()
}
