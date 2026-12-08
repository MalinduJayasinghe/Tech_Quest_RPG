import { api } from './api'
import type { Player } from '@/types'

interface Session {
  token: string
  player: Player
}

export const register = async (name: string, email: string, password: string): Promise<Session> => {
  const res = await api.post<Session>('/auth/register', { name, email, password })
  return res.data
}

export const login = async (email: string, password: string): Promise<Session> => {
  const res = await api.post<Session>('/auth/login', { email, password })
  return res.data
}

export const fetchMe = async (): Promise<Player> => {
  const res = await api.get<{ player: Player }>('/auth/me')
  return res.data.player
}
