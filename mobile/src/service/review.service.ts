import { api } from './api'
import type { Answer, ReviewItem, ReviewResult, ReviewSummary } from '@/types'

export const getReviewSummary = async (): Promise<ReviewSummary> => {
  const res = await api.get<ReviewSummary>('/review/summary')
  return res.data
}

export const getReviewSession = async (): Promise<ReviewItem[]> => {
  const res = await api.get<{ items: ReviewItem[] }>('/review/session')
  return res.data.items
}

export const answerReview = async (lessonId: string, challengeId: string, answer: Answer): Promise<ReviewResult> => {
  const res = await api.post<ReviewResult>('/review/answer', { lessonId, challengeId, answer })
  return res.data
}
