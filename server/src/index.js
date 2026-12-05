const { config, assertEnv } = require('./config/env')
const { connectDb } = require('./config/db')
const { getContent } = require('./content')
const app = require('./app')

async function main() {
  assertEnv()
  const { realms, lessons } = getContent() // fails fast if any lesson file is invalid
  console.log(`Loaded ${realms.length} realm(s) and ${lessons.size} lesson(s)`)
  await connectDb()
  app.listen(config.port, '0.0.0.0', () => {
    console.log(`Tech Quest RPG API listening on port ${config.port}`)
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
