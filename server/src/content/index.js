const fs = require('fs')
const path = require('path')
const { validateChallenge, toPublicChallenge } = require('../challenges')

const REALMS_DIR = path.join(__dirname, 'realms')
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const SECTION_TYPES = ['text', 'heading', 'list', 'code', 'tip', 'warning']
const DEFAULT_LESSON_BONUS_XP = 25

function validateRealm(realm, folder) {
  const errors = []
  if (!realm || typeof realm !== 'object') return [`${folder}/realm.js must export an object`]
  if (!SLUG_RE.test(folder)) errors.push(`${folder}: folder name must be a lowercase-hyphen slug`)
  for (const key of ['title', 'tagline', 'icon']) {
    if (typeof realm[key] !== 'string' || !realm[key].trim()) errors.push(`${folder}/realm.js: ${key} is required`)
  }
  if (typeof realm.order !== 'number') errors.push(`${folder}/realm.js: order must be a number`)
  return errors
}

function validateLesson(lesson, where) {
  const errors = []
  if (!lesson || typeof lesson !== 'object') return [`${where}: lesson must export an object`]
  for (const key of ['title', 'summary']) {
    if (typeof lesson[key] !== 'string' || !lesson[key].trim()) errors.push(`${where}: ${key} is required`)
  }
  if (lesson.xpBonus !== undefined && !(Number.isInteger(lesson.xpBonus) && lesson.xpBonus >= 0)) {
    errors.push(`${where}: xpBonus must be a non-negative integer`)
  }

  if (!Array.isArray(lesson.sections) || lesson.sections.length === 0) {
    errors.push(`${where}: sections must be a non-empty array`)
  } else {
    lesson.sections.forEach((s, i) => {
      if (!s || !SECTION_TYPES.includes(s.type)) {
        errors.push(`${where}: sections[${i}].type must be one of ${SECTION_TYPES.join(', ')}`)
      } else if (s.type === 'list') {
        const ok = Array.isArray(s.items) && s.items.length > 0 && s.items.length <= 12 && s.items.every((x) => typeof x === 'string' && x.trim())
        if (!ok) errors.push(`${where}: sections[${i}].items must be 1-12 non-empty strings`)
      } else if (typeof s.body !== 'string' || !s.body.trim()) {
        errors.push(`${where}: sections[${i}].body is required`)
      }
      if (s && s.output !== undefined && (s.type !== 'code' || typeof s.output !== 'string' || !s.output.trim())) {
        errors.push(`${where}: sections[${i}].output is only for code sections and must be text`)
      }
    })
  }

  if (!Array.isArray(lesson.challenges) || lesson.challenges.length === 0) {
    errors.push(`${where}: challenges must be a non-empty array`)
  } else {
    const seen = new Set()
    lesson.challenges.forEach((c, i) => {
      errors.push(...validateChallenge(c, `${where} challenges[${i}]`))
      if (c && seen.has(c.id)) errors.push(`${where}: duplicate challenge id "${c.id}"`)
      if (c) seen.add(c.id)
    })
  }
  return errors
}

function loadContent() {
  const errors = []
  const realms = []
  const lessons = new Map()

  const folders = fs
    .readdirSync(REALMS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  for (const folder of folders) {
    const dir = path.join(REALMS_DIR, folder)
    const realmFile = path.join(dir, 'realm.js')
    if (!fs.existsSync(realmFile)) {
      errors.push(`${folder}: missing realm.js`)
      continue
    }

    const realm = require(realmFile)
    const realmErrors = validateRealm(realm, folder)
    errors.push(...realmErrors)
    if (realmErrors.length) continue

    const files = fs
      .readdirSync(dir)
      .filter((file) => file.endsWith('.js') && file !== 'realm.js')
      .sort()

    const realmLessons = []
    files.forEach((file, index) => {
      const where = `${folder}/${file}`
      const lesson = require(path.join(dir, file))
      const slug = file.replace(/\.js$/, '').replace(/^\d+-/, '')
      const id = lesson?.id ?? `${folder}-${slug}`
      const lessonErrors = validateLesson(lesson, where)
      if (!SLUG_RE.test(id)) lessonErrors.push(`${where}: lesson id "${id}" must be a lowercase-hyphen slug`)
      if (lessons.has(id)) lessonErrors.push(`${where}: duplicate lesson id "${id}"`)
      errors.push(...lessonErrors)
      if (lessonErrors.length) return

      const full = {
        id,
        realmId: folder,
        order: index + 1,
        title: lesson.title,
        summary: lesson.summary,
        xpBonus: lesson.xpBonus ?? DEFAULT_LESSON_BONUS_XP,
        sections: lesson.sections,
        challenges: lesson.challenges
      }
      lessons.set(id, full)
      realmLessons.push(full)
    })

    realms.push({
      id: folder,
      title: realm.title,
      tagline: realm.tagline,
      icon: realm.icon,
      order: realm.order,
      lessons: realmLessons
    })
  }

  realms.sort((a, b) => a.order - b.order)
  return { realms, lessons, errors }
}

let cached = null

function getContent() {
  if (!cached) {
    const result = loadContent()
    if (result.errors.length) {
      throw new Error(`Invalid lesson content:\n - ${result.errors.join('\n - ')}`)
    }
    cached = result
  }
  return cached
}

function toPublicLesson(lesson) {
  return {
    id: lesson.id,
    realmId: lesson.realmId,
    order: lesson.order,
    title: lesson.title,
    summary: lesson.summary,
    xpBonus: lesson.xpBonus,
    sections: lesson.sections,
    challenges: lesson.challenges.map(toPublicChallenge)
  }
}

module.exports = { loadContent, getContent, toPublicLesson, DEFAULT_LESSON_BONUS_XP }
