import { api } from './api'
import type { CompleteQuestResult, Quest, QuestInput } from '@/types'

export const getQuests = async (): Promise<Quest[]> => {
  const res = await api.get<{ quests: Quest[] }>('/quests')
  return res.data.quests
}

export const createQuest = async (input: QuestInput): Promise<Quest> => {
  const res = await api.post<{ quest: Quest }>('/quests', input)
  return res.data.quest
}

export const updateQuest = async (id: string, input: QuestInput): Promise<Quest> => {
  const res = await api.put<{ quest: Quest }>(`/quests/${id}`, input)
  return res.data.quest
}

export const deleteQuest = async (id: string): Promise<void> => {
  await api.delete(`/quests/${id}`)
}

export const completeQuest = async (id: string): Promise<CompleteQuestResult> => {
  const res = await api.post<CompleteQuestResult>(`/quests/${id}/complete`)
  return res.data
}
