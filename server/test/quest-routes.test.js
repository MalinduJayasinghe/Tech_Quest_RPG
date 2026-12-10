const test = require('node:test')
const assert = require('node:assert/strict')
const questRoutes = require('../src/routes/quest.routes')

const routes = questRoutes.stack
  .filter((layer) => layer.route)
  .map((layer) => `${Object.keys(layer.route.methods)[0].toUpperCase()} ${layer.route.path}`)
  .sort()

test('players can list, roll, complete and abandon quests, but never write their own', () => {
  assert.deepEqual(routes, ['GET /', 'POST /:id/abandon', 'POST /:id/complete', 'POST /roll'])
})
