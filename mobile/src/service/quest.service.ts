import { api } from './api'
import type { CompleteQuestResult, Quest, QuestMeta, QuestsPayload } from '@/types'

export const getQuests = async (): Promise<QuestsPayload> => {
  const res = await api.get<QuestsPayload>('/quests')
  return res.data
}

/** Asks the server to roll one random quest. The player does not choose anything. */
export const rollQuest = async (): Promise<{ quest: Quest; meta: QuestMeta }> => {
  const res = await api.post<{ quest: Quest; meta: QuestMeta }>('/quests/roll')
  return res.data
}

export const abandonQuest = async (id: string): Promise<{ id: string; meta: QuestMeta }> => {
  const res = await api.post<{ id: string; meta: QuestMeta }>(`/quests/${id}/abandon`)
  return res.data
}

export const completeQuest = async (id: string): Promise<CompleteQuestResult> => {
  const res = await api.post<CompleteQuestResult>(`/quests/${id}/complete`)
  return res.data
}
