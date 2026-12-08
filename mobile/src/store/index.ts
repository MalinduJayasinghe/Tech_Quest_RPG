import { configureStore } from '@reduxjs/toolkit'
import { setUnauthorizedHandler } from '@/service/api'
import authReducer, { logout } from './authSlice'
import playerReducer from './playerSlice'
import questsReducer from './questsSlice'
import learnReducer from './learnSlice'
import achievementsReducer from './achievementsSlice'
import settingsReducer from './settingsSlice'
import uiReducer from './uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    player: playerReducer,
    quests: questsReducer,
    learn: learnReducer,
    achievements: achievementsReducer,
    settings: settingsReducer,
    ui: uiReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

setUnauthorizedHandler(() => {
  store.dispatch(logout())
})
