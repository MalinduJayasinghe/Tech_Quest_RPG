const fs = require('fs')
const os = require('os')
const path = require('path')
const { spawnSync } = require('child_process')
const { loadContent } = require('../src/content')
const { normalize } = require('../src/challenges/textAnswer')

const probe = spawnSync('java', ['-version'], { encoding: 'utf8' })
if (probe.error) {
  console.error('Java was not found on PATH. Install a JDK (11 or newer) to use this check.')
  process.exit(2)
}


function toSource(code) {
  if (/\bclass\s+\w+/.test(code)) return code
  const body = code
      .split('\n')
      .map((line) => `        ${line}`)
      .join('\n')
  const imports = 'import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\n'
  return `${imports}public class Main {\n    public static void main(String[] args) throws Exception {\n${body}\n    }\n}\n`
}

const { realms, errors } = loadContent()
if (errors.length) {
  console.error('Fix content errors first (npm run validate:content).')
  process.exit(1)
}

const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tech-quest-rpg-java-'))
let checked = 0
let failed = 0

/** Runs a snippet and returns { ok, output } (or the compiler/runtime error). */
function runJava(code) {
  const file = path.join(workDir, 'Main.java')
  fs.writeFileSync(file, toSource(code))
  const run = spawnSync('java', [file], { encoding: 'utf8', timeout: 30000 })
  return run.status === 0 ? { ok: true, output: normalize(run.stdout) } : { ok: false, error: run.stderr }
}

for (const realm of realms) {
  for (const lesson of realm.lessons) {
    // 1) the output shown under a lesson's code example must be what Java really prints
    lesson.sections.forEach((section, i) => {
      if (section.type !== 'code' || section.output === undefined) return
      checked++
      const label = `${lesson.id} / section ${i}`
      const result = runJava(section.body)
      if (!result.ok) {
        failed++
        console.error(`x ${label}: example does not run\n${result.error}`)
      } else if (result.output !== normalize(section.output)) {
        failed++
        console.error(`x ${label}: real output is ${JSON.stringify(result.output)} but the lesson shows ${JSON.stringify(normalize(section.output))}`)
      } else {
        console.log(`ok ${label} -> ${JSON.stringify(result.output)}`)
      }
    })

    // 2) the accepted answers of predict_output challenges must match real output
    for (const challenge of lesson.challenges) {
      if (challenge.type !== 'predict_output') continue
      checked++
      const label = `${lesson.id} / ${challenge.id}`
      const result = runJava(challenge.code)
      if (!result.ok) {
        failed++
        console.error(`x ${label}: does not run\n${result.error}`)
        continue
      }
      const mismatched = challenge.answers.filter((a) => normalize(a) !== result.output)
      if (mismatched.length) {
        failed++
        console.error(`x ${label}: real output is ${JSON.stringify(result.output)} but answers are ${JSON.stringify(challenge.answers)}`)
      } else {
        console.log(`ok ${label} -> ${JSON.stringify(result.output)}`)
      }
    }
  }
}

fs.rmSync(workDir, { recursive: true, force: true })
console.log(`\nChecked ${checked} example(s) and predict_output challenge(s), ${failed} problem(s).`)
process.exit(failed ? 1 : 0)
