import { Platform } from 'react-native'
import * as SecureStore from 'expo-secure-store'


async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === 'web') return globalThis.localStorage?.getItem(key) ?? null
  return SecureStore.getItemAsync(key)
}

async function setItem(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') return globalThis.localStorage?.setItem(key, value)
  await SecureStore.setItemAsync(key, value)
}

async function removeItem(key: string): Promise<void> {
  if (Platform.OS === 'web') return globalThis.localStorage?.removeItem(key)
  await SecureStore.deleteItemAsync(key)
}

const TOKEN_KEY = 'techquestrpg.token'
const SETTINGS_KEY = 'techquestrpg.settings'

export const storage = {
  getToken: () => getItem(TOKEN_KEY),
  saveToken: (token: string) => setItem(TOKEN_KEY, token),
  clearToken: () => removeItem(TOKEN_KEY),
  async getSettings<T>(): Promise<T | null> {
    const raw = await getItem(SETTINGS_KEY)
    if (!raw) return null
    try {
      return JSON.parse(raw) as T
    } catch {
      return null
    }
  },
  saveSettings: (value: unknown) => setItem(SETTINGS_KEY, JSON.stringify(value))
}
