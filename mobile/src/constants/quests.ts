import type { Difficulty } from '@/types'

export const DIFFICULTIES: { value: Difficulty; label: string; xp: number }[] = [
  { value: 'easy', label: 'Easy', xp: 10 },
  { value: 'medium', label: 'Medium', xp: 20 },
  { value: 'hard', label: 'Hard', xp: 35 }
]
