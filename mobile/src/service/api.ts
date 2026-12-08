import axios, { AxiosError } from 'axios'
import { API_URL } from '@/constants/config'
import { localDay } from '@/utils/date'

export interface ApiError {
  message: string
  status?: number
  fieldErrors?: Record<string, string>
}

export const api = axios.create({ baseURL: API_URL, timeout: 15000 })

let authToken: string | null = null
let onUnauthorized: (() => void) | null = null

export const setAuthToken = (token: string | null) => {
  authToken = token
}

export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler
}

api.interceptors.request.use((config) => {
  if (authToken) config.headers.set('Authorization', `Bearer ${authToken}`)
  config.headers.set('X-Local-Date', localDay())
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Only a 401 while signed in means "session expired"; a wrong password on login must not log out.
    if (error.response?.status === 401 && authToken && onUnauthorized) onUnauthorized()
    return Promise.reject(error)
  }
)

export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string; details?: Record<string, string> } | undefined
    if (error.response) {
      return {
        status: error.response.status,
        message: data?.message ?? 'Something went wrong. Please try again.',
        fieldErrors: data?.details
      }
    }
    if (error.code === 'ECONNABORTED') return { message: 'The server took too long to respond. Please try again.' }
    return { message: 'Cannot reach the server. Check your connection and the API address.' }
  }
  return { message: error instanceof Error ? error.message : 'Something went wrong. Please try again.' }
}
