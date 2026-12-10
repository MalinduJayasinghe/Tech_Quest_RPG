import { configureStore } from '@reduxjs/toolkit'
import { setUnauthorizedHandler } from '@/service/api'
import authReducer, { logout } from './authSlice'
import playerReducer from './playerSlice'
import questsReducer from './questsSlice'
import learnReducer from './learnSlice'
import achievementsReducer from './achievementsSlice'
import reviewReducer from './reviewSlice'
import settingsReducer from './settingsSlice'
import uiReducer from './uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    player: playerReducer,
    quests: questsReducer,
    learn: learnReducer,
    achievements: achievementsReducer,
    review: reviewReducer,
    settings: settingsReducer,
    ui: uiReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

setUnauthorizedHandler(() => {
  store.dispatch(logout())
})
