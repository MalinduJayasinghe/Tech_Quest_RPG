process.env.JWT_SECRET = 'test-secret'
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/unused'

const test = require('node:test')
const assert = require('node:assert/strict')
const bcrypt = require('bcryptjs')
const mongoose = require('mongoose')
const User = require('../src/models/User')
const Quest = require('../src/models/Quest')
const Progress = require('../src/models/Progress')
const Mistake = require('../src/models/Mistake')
const reset = require('../src/utils/resetCode')
const account = require('../src/services/account.service')

// ---- the pure rules ----

test('codes are always six digits, including leading zeros', () => {
  assert.equal(reset.generateCode(() => 42), '000042')
  assert.equal(reset.generateCode(() => 999999), '999999')
  for (let i = 0; i < 200; i++) assert.match(reset.generateCode(), reset.CODE_RE)
})

test('the stored hash depends on the code and on the user', () => {
  const a = reset.hashCode('secret', 'u1', '123456')
  assert.equal(a, reset.hashCode('secret', 'u1', '123456'))
  assert.notEqual(a, reset.hashCode('secret', 'u1', '123457'))
  assert.notEqual(a, reset.hashCode('secret', 'u2', '123456'))
  assert.notEqual(a, reset.hashCode('other', 'u1', '123456'))
  assert.equal(reset.hashesMatch(a, a), true)
  assert.equal(reset.hashesMatch(a, 'short'), false)
  assert.equal(reset.hashesMatch(a, null), false)
})

test('a new code can be sent once a minute, and a code expires after fifteen', () => {
  const now = Date.parse('2026-12-10T10:00:00Z')
  assert.equal(reset.canSendNewCode(null, now), true)
  assert.equal(reset.canSendNewCode(new Date(now - 30_000), now), false)
  assert.equal(reset.canSendNewCode(new Date(now - 61_000), now), true)
  assert.equal(reset.isExpired(new Date(now + 1000), now), false)
  assert.equal(reset.isExpired(new Date(now), now), true)
  assert.equal(reset.isExpired(null, now), true)
})

// ---- a stand-in for the database ----

let player
let sent
let deleted

function makePlayer(extra = {}) {
  return {
    _id: new mongoose.Types.ObjectId(),
    id: 'u1',
    name: 'Aria',
    email: 'aria@example.com',
    passwordHash: bcrypt.hashSync('old-password', 4),
    resetCodeHash: null,
    resetCodeExpiresAt: null,
    resetAttempts: 0,
    resetRequestedAt: null,
    saved: 0,
    async save() {
      this.saved++
    },
    ...extra
  }
}

test.beforeEach(() => {
  player = makePlayer()
  sent = []
  deleted = []
  User.findOne = ({ email }) => ({ select: async () => (email === player.email ? player : null) })
  User.findById = () => ({ select: async () => player })
  User.deleteOne = async (filter) => deleted.push(['users', filter])
  Quest.deleteMany = async (filter) => deleted.push(['quests', filter])
  Progress.deleteMany = async (filter) => deleted.push(['progress', filter])
  Mistake.deleteMany = async (filter) => deleted.push(['mistakes', filter])
})

const send = async (mail) => {
  sent.push(mail)
  return { delivered: true }
}
const NOW = Date.parse('2026-12-10T10:00:00Z')
const codeFromEmail = () => /code is (\d{6})/.exec(sent.at(-1).text)[1]
const request = async (now = NOW, email = player.email) => (await account.requestPasswordReset({ email, now, send })).mail

// ---- forgot password ----

test('an unknown email gets the same quiet answer and no email is sent', async () => {
  await request(NOW, 'nobody@example.com')
  assert.equal(sent.length, 0)
})

test('a reset code is emailed, and only its hash is stored', async () => {
  await request()
  assert.equal(sent.length, 1)
  assert.equal(sent[0].to, 'aria@example.com')
  const code = codeFromEmail()
  assert.match(code, /^\d{6}$/)
  assert.ok(player.resetCodeHash)
  assert.notEqual(player.resetCodeHash, code)
  assert.equal(player.resetCodeExpiresAt.getTime(), NOW + 15 * 60 * 1000)
})

test('asking again within a minute does not send a second email', async () => {
  await request(NOW)
  await request(NOW + 30_000)
  assert.equal(sent.length, 1)
  await request(NOW + 61_000)
  assert.equal(sent.length, 2)
})

test('a failing mail server does not break the request', async () => {
  const original = console.error
  console.error = () => {}
  try {
    const { mail } = await account.requestPasswordReset({
      email: player.email,
      now: NOW,
      send: async () => {
        throw new Error('smtp down')
      }
    })
    await mail // resolves, the error is only logged
  } finally {
    console.error = original
  }
})

// ---- reset password ----

test('the right code sets the new password and cannot be used twice', async () => {
  await request()
  const code = codeFromEmail()
  await account.resetPassword({ email: player.email, code, password: 'brand-new-password', now: NOW + 1000 })
  assert.equal(await bcrypt.compare('brand-new-password', player.passwordHash), true)
  assert.equal(player.resetCodeHash, null)

  await assert.rejects(
    () => account.resetPassword({ email: player.email, code, password: 'another-password', now: NOW + 2000 }),
    (err) => err.status === 400
  )
})

test('a wrong code is refused and counted', async () => {
  await request()
  const wrong = codeFromEmail() === '000000' ? '000001' : '000000'
  await assert.rejects(
    () => account.resetPassword({ email: player.email, code: wrong, password: 'brand-new-password', now: NOW }),
    (err) => err.status === 400 && Boolean(err.details.code)
  )
  assert.equal(player.resetAttempts, 1)
  assert.equal(await bcrypt.compare('old-password', player.passwordHash), true)
})

test('after five wrong guesses even the right code no longer works', async () => {
  await request()
  const code = codeFromEmail()
  const wrong = code === '000000' ? '000001' : '000000'
  for (let i = 0; i < 5; i++) {
    await assert.rejects(() => account.resetPassword({ email: player.email, code: wrong, password: 'brand-new-password', now: NOW }))
  }
  await assert.rejects(
    () => account.resetPassword({ email: player.email, code, password: 'brand-new-password', now: NOW }),
    (err) => err.status === 400
  )
  assert.equal(await bcrypt.compare('old-password', player.passwordHash), true)
})

test('an expired code is refused', async () => {
  await request()
  const code = codeFromEmail()
  await assert.rejects(
    () => account.resetPassword({ email: player.email, code, password: 'brand-new-password', now: NOW + 16 * 60 * 1000 }),
    (err) => err.status === 400
  )
})

test('codes that are not six digits are refused without counting as a guess', async () => {
  await request()
  for (const bad of ['', '12345', '1234567', 'abcdef', null, 123456]) {
    await assert.rejects(
      () => account.resetPassword({ email: player.email, code: bad, password: 'brand-new-password', now: NOW }),
      (err) => err.status === 400
    )
  }
  assert.equal(player.resetAttempts, 0)
})

test('an email with no code on file cannot reset anything', async () => {
  await assert.rejects(
    () => account.resetPassword({ email: player.email, code: '123456', password: 'brand-new-password', now: NOW }),
    (err) => err.status === 400
  )
  await assert.rejects(
    () => account.resetPassword({ email: 'nobody@example.com', code: '123456', password: 'brand-new-password', now: NOW }),
    (err) => err.status === 400
  )
})

// ---- change name ----

test('the name is trimmed and saved', async () => {
  await account.changeName(player, '  Sir Aria  ')
  assert.equal(player.name, 'Sir Aria')
  assert.equal(player.saved, 1)
})

test('a name that is too short or too long is refused and nothing is saved', async () => {
  for (const bad of ['A', '   ', '', 'x'.repeat(41), null, 42]) {
    await assert.rejects(
      () => account.changeName(player, bad),
      (err) => err.status === 400 && Boolean(err.details.name)
    )
  }
  assert.equal(player.name, 'Aria')
  assert.equal(player.saved, 0)
})

// ---- delete account ----

test('a wrong password does not delete anything and is a 400, not a 401', async () => {
  await assert.rejects(
    () => account.deleteAccount(player, 'wrong-password'),
    (err) => err.status === 400 && err.details.password === 'Incorrect password'
  )
  await assert.rejects(() => account.deleteAccount(player, ''), (err) => err.status === 400)
  assert.equal(deleted.length, 0)
})

test('the right password deletes the account and everything it owns', async () => {
  await account.deleteAccount(player, 'old-password')
  assert.deepEqual(deleted.map(([what]) => what).sort(), ['mistakes', 'progress', 'quests', 'users'])
  const users = deleted.find(([what]) => what === 'users')[1]
  assert.deepEqual(users, { _id: player._id })
  for (const [what, filter] of deleted.filter(([what]) => what !== 'users')) {
    assert.deepEqual(filter, { user: player._id }, what)
  }
})
