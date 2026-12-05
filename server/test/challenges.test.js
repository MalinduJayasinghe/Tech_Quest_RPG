const test = require('node:test')
const assert = require('node:assert/strict')
const { validateChallenge, toPublicChallenge, gradeChallenge, challengeTypes } = require('../src/challenges')
const { normalize } = require('../src/challenges/textAnswer')

const base = { id: 'c1', prompt: 'Q?', explanation: 'Because.' }

test('registry exposes the five built-in types', () => {
  assert.deepEqual(challengeTypes.sort(), ['bug_hunt', 'fill_blank', 'multiple_choice', 'order_lines', 'predict_output'])
})

test('multiple_choice grades by index', () => {
  const c = { ...base, type: 'multiple_choice', options: ['a', 'b', 'c'], answer: 1 }
  assert.deepEqual(validateChallenge(c, 'x'), [])
  assert.equal(gradeChallenge(c, 1), true)
  assert.equal(gradeChallenge(c, 0), false)
  assert.equal(gradeChallenge(c, '1'), false)
  assert.equal(gradeChallenge(c, null), false)
})

test('multiple_choice rejects an out-of-range answer', () => {
  const c = { ...base, type: 'multiple_choice', options: ['a', 'b'], answer: 5 }
  assert.ok(validateChallenge(c, 'x').length > 0)
})

test('fill_blank ignores spacing but stays case-sensitive', () => {
  const c = { ...base, type: 'fill_blank', code: 'int x = ___;', answers: ['System.out.println'] }
  assert.deepEqual(validateChallenge(c, 'x'), [])
  assert.equal(gradeChallenge(c, '  System.out.println '), true)
  assert.equal(gradeChallenge(c, 'system.out.println'), false)
})

test('fill_blank needs a ___ placeholder in code', () => {
  const c = { ...base, type: 'fill_blank', code: 'int x = 1;', answers: ['1'] }
  assert.ok(validateChallenge(c, 'x').some((e) => e.includes('___')))
})

test('fill_blank accepts any of several answers', () => {
  const c = { ...base, type: 'fill_blank', code: '___("x");', answers: ['print', 'println'] }
  assert.equal(gradeChallenge(c, 'print'), true)
  assert.equal(gradeChallenge(c, 'println'), true)
  assert.equal(gradeChallenge(c, 'printf'), false)
})

test('predict_output compares multi-line output line by line', () => {
  const c = { ...base, type: 'predict_output', code: 'x', answers: ['1\n2\n3'] }
  assert.equal(gradeChallenge(c, '1\n2\n3'), true)
  assert.equal(gradeChallenge(c, ' 1 \r\n2\n3\n\n'), true)
  assert.equal(gradeChallenge(c, '1 2 3'), false)
  assert.equal(gradeChallenge(c, '1\n2'), false)
  assert.equal(toPublicChallenge(c).multiline, true)
})

test('text answers reject non-strings and very long input', () => {
  const c = { ...base, type: 'predict_output', code: 'x', answers: ['5'] }
  assert.equal(gradeChallenge(c, 5), false)
  assert.equal(gradeChallenge(c, '5'.repeat(600)), false)
})

test('normalize trims lines and collapses spaces', () => {
  assert.equal(normalize('  a   b \n\n c  \n'), 'a b\n\nc')
})

test('order_lines grades by the order of the chosen ids', () => {
  const c = { ...base, type: 'order_lines', lines: ['a', 'b', 'c'] }
  assert.deepEqual(validateChallenge(c, 'x'), [])
  assert.equal(gradeChallenge(c, [0, 1, 2]), true)
  assert.equal(gradeChallenge(c, [2, 1, 0]), false)
  assert.equal(gradeChallenge(c, [0, 1]), false)
  assert.equal(gradeChallenge(c, [0, 0, 1]), false)
  assert.equal(gradeChallenge(c, [0, 1, 9]), false)
})

test('order_lines treats identical lines as interchangeable', () => {
  const c = { ...base, type: 'order_lines', lines: ['{', 'x', '}', '}'] }
  assert.equal(gradeChallenge(c, [0, 1, 2, 3]), true)
  assert.equal(gradeChallenge(c, [0, 1, 3, 2]), true)
})

test('order_lines never serves the solved order', () => {
  const c = { ...base, type: 'order_lines', lines: ['a', 'b', 'c', 'd'] }
  for (let i = 0; i < 100; i++) {
    const texts = toPublicChallenge(c).lines.map((l) => l.text)
    assert.notDeepEqual(texts, c.lines)
  }
})

test('public challenges never contain answers or explanations', () => {
  const samples = [
    { ...base, type: 'multiple_choice', options: ['a', 'b'], answer: 0 },
    { ...base, type: 'fill_blank', code: '___', answers: ['secret'] },
    { ...base, type: 'predict_output', code: 'x', answers: ['secret'] },
    { ...base, type: 'order_lines', lines: ['a', 'b'] }
  ]
  for (const c of samples) {
    const json = JSON.stringify(toPublicChallenge(c))
    assert.ok(!json.includes('secret'), `${c.type} leaked its answer`)
    assert.ok(!('answer' in toPublicChallenge(c)) && !('answers' in toPublicChallenge(c)))
    assert.ok(!json.includes('Because.'), `${c.type} leaked its explanation`)
  }
})

test('validateChallenge reports unknown types and missing fields', () => {
  assert.ok(validateChallenge({ id: 'c1', type: 'nope', prompt: 'x', explanation: 'y' }, 'x').some((e) => e.includes('unknown type')))
  assert.ok(validateChallenge({ id: 'bad id', type: 'multiple_choice' }, 'x').length >= 3)
})

test('bug_hunt grades by the index of the tapped line', () => {
  const c = { ...base, type: 'bug_hunt', lines: ['a', 'b', 'c', 'd'], bugLine: 2 }
  assert.deepEqual(validateChallenge(c, 'x'), [])
  assert.equal(gradeChallenge(c, 2), true)
  assert.equal(gradeChallenge(c, 1), false)
  assert.equal(gradeChallenge(c, '2'), false)
  assert.equal(gradeChallenge(c, null), false)
})

test('bug_hunt never reveals the bug line to the player', () => {
  const c = { ...base, type: 'bug_hunt', lines: ['a', 'b', 'c'], bugLine: 1 }
  const pub = toPublicChallenge(c)
  assert.deepEqual(pub.lines, ['a', 'b', 'c'])
  assert.equal('bugLine' in pub, false)
})

test('bug_hunt rejects a bugLine outside the code and too-short snippets', () => {
  assert.ok(validateChallenge({ ...base, type: 'bug_hunt', lines: ['a', 'b', 'c'], bugLine: 3 }, 'x').length > 0)
  assert.ok(validateChallenge({ ...base, type: 'bug_hunt', lines: ['a', 'b'], bugLine: 0 }, 'x').length > 0)
})
