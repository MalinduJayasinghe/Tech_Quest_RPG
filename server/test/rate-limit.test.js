process.env.JWT_SECRET = 'test-secret'
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/unused'
process.env.AUTH_RATE_LIMIT_MAX = '3'

const test = require('node:test')
const assert = require('node:assert/strict')
const express = require('express')
const { createRateLimiter } = require('../src/middleware/rateLimit')
const app = require('../src/app')

function fakeReq(ip = '1.1.1.1') {
  return { ip }
}
function fakeRes() {
  return {
    headers: {},
    statusCode: 200,
    body: null,
    set(k, v) {
      this.headers[k] = v
      return this
    },
    status(code) {
      this.statusCode = code
      return this
    },
    json(body) {
      this.body = body
      return this
    }
  }
}

test('allows up to max requests, then answers 429 with Retry-After', () => {
  let time = 0
  const limiter = createRateLimiter({ windowMs: 1000, max: 2, now: () => time })
  let passed = 0
  const next = () => passed++
  limiter(fakeReq(), fakeRes(), next)
  limiter(fakeReq(), fakeRes(), next)
  const blocked = fakeRes()
  limiter(fakeReq(), blocked, next)
  assert.equal(passed, 2)
  assert.equal(blocked.statusCode, 429)
  assert.ok(Number(blocked.headers['Retry-After']) >= 1)
})

test('the window resets and each IP is counted separately', () => {
  let time = 0
  const limiter = createRateLimiter({ windowMs: 1000, max: 1, now: () => time })
  let passed = 0
  const next = () => passed++
  limiter(fakeReq('a'), fakeRes(), next)
  limiter(fakeReq('b'), fakeRes(), next) // another client is unaffected
  assert.equal(passed, 2)
  const blocked = fakeRes()
  limiter(fakeReq('a'), blocked, next)
  assert.equal(blocked.statusCode, 429)
  time = 1500 // window over
  limiter(fakeReq('a'), fakeRes(), next)
  assert.equal(passed, 3)
})

test('the login route is rate limited', async () => {
  const server = await new Promise((resolve) => {
    const s = express().use(app).listen(0, '127.0.0.1', () => resolve(s))
  })
  const url = `http://127.0.0.1:${server.address().port}/api/auth/login`
  try {
    const statuses = []
    for (let i = 0; i < 4; i++) {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })
      statuses.push(res.status)
    }
    assert.deepEqual(statuses, [400, 400, 400, 429])
  } finally {
    await new Promise((resolve) => server.close(resolve))
  }
})
