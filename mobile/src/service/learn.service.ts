import { api } from './api'
import type { Answer, AnswerResult, LessonPayload, Realm } from '@/types'

export const getMap = async (): Promise<Realm[]> => {
  const res = await api.get<{ realms: Realm[] }>('/learn/map')
  return res.data.realms
}

export const getLesson = async (lessonId: string): Promise<LessonPayload> => {
  const res = await api.get<LessonPayload>(`/learn/lessons/${lessonId}`)
  return res.data
}

export const submitAnswer = async (lessonId: string, challengeId: string, answer: Answer): Promise<AnswerResult> => {
  const res = await api.post<AnswerResult>(`/learn/lessons/${lessonId}/challenges/${challengeId}/answer`, { answer })
  return res.data
}
