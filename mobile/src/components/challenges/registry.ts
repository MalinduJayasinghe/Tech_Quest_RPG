import type { ComponentType } from 'react'
import type { Challenge } from '@/types'
import { BugHunt } from './BugHunt'
import { MultipleChoice } from './MultipleChoice'
import { OrderLines } from './OrderLines'
import { TextAnswer } from './TextAnswer'
import type { ChallengeProps } from './types'


export const challengeRenderers: {
  [K in Challenge['type']]: ComponentType<ChallengeProps<Extract<Challenge, { type: K }>>>
} = {
  multiple_choice: MultipleChoice,
  fill_blank: TextAnswer,
  predict_output: TextAnswer,
  order_lines: OrderLines,
  bug_hunt: BugHunt
}

export function getChallengeRenderer(type: Challenge['type']) {
  return challengeRenderers[type] as ComponentType<ChallengeProps>
}
