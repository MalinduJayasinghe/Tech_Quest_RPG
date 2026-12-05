const express = require('express')
const cors = require('cors')
const dayContext = require('./middleware/day')
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler')

const { config } = require('./config/env')

const app = express()

app.disable('x-powered-by')
if (config.trustProxy) app.set('trust proxy', config.trustProxy)

app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' })
  next()
})
app.use(cors(config.corsOrigins.length ? { origin: config.corsOrigins } : undefined))
app.use(express.json({ limit: '50kb' }))
app.use(dayContext)
app.use('/api', require('./routes'))
app.use(notFoundHandler)
app.use(errorHandler)

module.exports = app
