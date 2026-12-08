import { api } from './api'
import type { AchievementsPayload } from '@/types'

export const getAchievements = async (): Promise<AchievementsPayload> => {
  const res = await api.get<AchievementsPayload>('/achievements')
  return res.data
}
