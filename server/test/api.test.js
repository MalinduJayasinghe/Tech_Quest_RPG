process.env.JWT_SECRET = 'test-secret'
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/unused'

const test = require('node:test')
const assert = require('node:assert/strict')
const jwt = require('jsonwebtoken')
const app = require('../src/app')

let server
let base

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve)
  })
  base = `http://127.0.0.1:${server.address().port}/api`
})

test.after(() => new Promise((resolve) => server.close(resolve)))

async function call(path, options = {}) {
  const res = await fetch(base + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers ?? {}) }
  })
  return { status: res.status, body: await res.json() }
}

test('GET /health responds ok', async () => {
  const { status, body } = await call('/health')
  assert.equal(status, 200)
  assert.equal(body.status, 'ok')
})

test('unknown routes return JSON 404', async () => {
  const { status, body } = await call('/nope')
  assert.equal(status, 404)
  assert.match(body.message, /Route not found/)
})

test('protected routes require a token', async () => {
  for (const path of ['/quests', '/learn/map', '/auth/me', '/achievements', '/review/summary', '/review/session']) {
    const { status } = await call(path)
    assert.equal(status, 401, path)
  }
})

test('a forged token is rejected', async () => {
  const forged = jwt.sign({ sub: 'abc' }, 'wrong-secret')
  const { status } = await call('/quests', { headers: { Authorization: `Bearer ${forged}` } })
  assert.equal(status, 401)
})

test('an expired token is rejected', async () => {
  const expired = jwt.sign({ sub: 'abc' }, 'test-secret', { expiresIn: -10 })
  const { status, body } = await call('/learn/map', { headers: { Authorization: `Bearer ${expired}` } })
  assert.equal(status, 401)
  assert.match(body.message, /expired/i)
})

test('register validates every field and reports them together', async () => {
  const { status, body } = await call('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name: 'A', email: 'not-an-email', password: 'short' })
  })
  assert.equal(status, 400)
  assert.ok(body.details.name && body.details.email && body.details.password)
})

test('login requires both fields', async () => {
  const { status, body } = await call('/auth/login', { method: 'POST', body: JSON.stringify({}) })
  assert.equal(status, 400)
  assert.ok(body.details.email && body.details.password)
})

test('malformed JSON returns 400', async () => {
  const res = await fetch(base + '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{oops'
  })
  assert.equal(res.status, 400)
})
