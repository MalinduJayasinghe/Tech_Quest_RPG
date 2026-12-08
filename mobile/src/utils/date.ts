export function localDay(date: Date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export function weekdayLetter(day: string): string {
  const [y, m, d] = day.split('-').map(Number)
  return LETTERS[new Date(y, m - 1, d).getDay()]
}

export const WEEKDAYS = [
  { value: 0, letter: 'S', label: 'Sun' },
  { value: 1, letter: 'M', label: 'Mon' },
  { value: 2, letter: 'T', label: 'Tue' },
  { value: 3, letter: 'W', label: 'Wed' },
  { value: 4, letter: 'T', label: 'Thu' },
  { value: 5, letter: 'F', label: 'Fri' },
  { value: 6, letter: 'S', label: 'Sat' }
] as const

export function formatTime(hour: number, minute: number): string {
  const suffix = hour >= 12 ? 'PM' : 'AM'
  const h = hour % 12 === 0 ? 12 : hour % 12
  return `${h}:${String(minute).padStart(2, '0')} ${suffix}`
}
