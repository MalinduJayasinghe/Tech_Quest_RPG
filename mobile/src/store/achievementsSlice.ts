import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as achievementsService from '@/service/achievements.service'
import { toApiError, type ApiError } from '@/service/api'
import { haptics } from '@/service/haptics'
import { logout } from './authSlice'
import { showNotice } from './uiSlice'
import type { Achievement, LoadStatus } from '@/types'

export interface AchievementsState {
  items: Achievement[]
  status: LoadStatus
  loaded: boolean
  error: ApiError | null
}

const initialState: AchievementsState = { items: [], status: 'idle', loaded: false, error: null }


export const fetchAchievements = createAsyncThunk<
  Achievement[],
  void,
  { rejectValue: ApiError; state: { achievements: AchievementsState } }
>('achievements/fetch', async (_, { rejectWithValue, getState, dispatch }) => {
  try {
    const { achievements } = await achievementsService.getAchievements()
    const before = getState().achievements
    if (before.loaded) {
      const known = new Set(before.items.filter((a) => a.unlocked).map((a) => a.id))
      const fresh = achievements.filter((a) => a.unlocked && !known.has(a.id))
      if (fresh.length) {
        haptics.success()
        dispatch(
          showNotice({
            kind: 'levelup',
            title: `${fresh[0].icon} Badge unlocked!`,
            body: fresh.length > 1 ? `${fresh[0].title} and ${fresh.length - 1} more` : fresh[0].title
          })
        )
      }
    }
    return achievements
  } catch (e) {
    return rejectWithValue(toApiError(e))
  }
})

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAchievements.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchAchievements.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.loaded = true
        state.items = action.payload
      })
      .addCase(fetchAchievements.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? { message: 'Could not load your badges' }
      })
      .addCase(logout.fulfilled, () => initialState)
  }
})

export default achievementsSlice.reducer

type WithAchievements = { achievements: AchievementsState }
export const selectAchievements = (state: WithAchievements) => state.achievements.items
