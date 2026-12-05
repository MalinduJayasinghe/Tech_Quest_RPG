
const { loadContent } = require('../src/content')
const { challengeTypes } = require('../src/challenges')

const { realms, errors } = loadContent()

if (errors.length) {
  console.error(`\nFound ${errors.length} problem(s):\n`)
  errors.forEach((e) => console.error(`  x ${e}`))
  process.exit(1)
}

let lessonCount = 0
let challengeCount = 0
for (const realm of realms) {
  console.log(`${realm.icon}  ${realm.title}`)
  for (const lesson of realm.lessons) {
    lessonCount++
    challengeCount += lesson.challenges.length
    console.log(`   ${lesson.order}. ${lesson.title} - ${lesson.challenges.length} challenges (${lesson.id})`)
  }
}
console.log(`\nOK: ${realms.length} realm(s), ${lessonCount} lessons, ${challengeCount} challenges.`)
console.log(`Challenge types available: ${challengeTypes.join(', ')}`)
