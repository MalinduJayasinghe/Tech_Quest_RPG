import type { Answer, Challenge } from '@/types'

export interface ChallengeProps<C extends Challenge = Challenge> {
  challenge: C
  locked: boolean
  onChange: (answer: Answer | null) => void
  lastWrong: Answer | null
}
