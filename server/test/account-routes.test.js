process.env.JWT_SECRET = 'test-secret'
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/unused'

const test = require('node:test')
const assert = require('node:assert/strict')
const express = require('express')
const app = require('../src/app')

let server
let base

test.before(async () => {
  server = await new Promise((resolve) => {
    const s = express().use(app).listen(0, '127.0.0.1', () => resolve(s))
  })
  base = `http://127.0.0.1:${server.address().port}/api`
})

test.after(() => new Promise((resolve) => server.close(resolve)))

const call = (method, path, body) =>
  fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  })

test('changing the name and deleting the account need a signed-in player', async () => {
  assert.equal((await call('PATCH', '/auth/me', { name: 'New name' })).status, 401)
  assert.equal((await call('DELETE', '/auth/me', { password: 'whatever1' })).status, 401)
})

test('forgot-password checks the email before doing anything', async () => {
  const res = await call('POST', '/auth/forgot-password', { email: 'not-an-email' })
  assert.equal(res.status, 400)
  assert.ok((await res.json()).details.email)
  assert.equal((await call('POST', '/auth/forgot-password', {})).status, 400)
})

test('reset-password checks the email, the new password and the code format', async () => {
  const missing = await call('POST', '/auth/reset-password', {})
  assert.equal(missing.status, 400)

  const short = await call('POST', '/auth/reset-password', { email: 'a@b.co', code: '123456', password: 'short' })
  assert.equal(short.status, 400)
  assert.ok((await short.json()).details.password)

  const badCode = await call('POST', '/auth/reset-password', { email: 'a@b.co', code: 'abcdef', password: 'long-enough-1' })
  assert.equal(badCode.status, 400)
  assert.ok((await badCode.json()).details.code)
})
