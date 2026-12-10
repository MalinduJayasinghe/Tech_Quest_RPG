import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as authService from '@/service/auth.service'
import { toApiError, type ApiError } from '@/service/api'
import { bootstrapAuth, login, logout, register } from './authSlice'
import { completeQuest } from './questsSlice'
import { submitAnswer } from './learnSlice'
import { answerReview } from './reviewSlice'
import type { LoadStatus, Player } from '@/types'

export interface PlayerState {
  data: Player | null
  status: LoadStatus
  error: ApiError | null
}

const initialState: PlayerState = { data: null, status: 'idle', error: null }

export const updateName = createAsyncThunk<Player, string, { rejectValue: ApiError }>(
  'player/updateName',
  async (name, { rejectWithValue }) => {
    try {
      return await authService.updateName(name)
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const fetchPlayer = createAsyncThunk<Player, void, { rejectValue: ApiError }>(
  'player/fetch',
  async (_, { rejectWithValue }) => {
    try {
      return await authService.fetchMe()
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)


const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlayer.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchPlayer.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.error = null
        state.data = action.payload
      })
      .addCase(fetchPlayer.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? { message: 'Could not load your profile' }
      })
      .addCase(bootstrapAuth.fulfilled, (state, action) => {
        if (action.payload) {
          state.data = action.payload.player
          state.status = 'succeeded'
        }
      })
      .addCase(login.fulfilled, (state, action) => {
        state.data = action.payload.player
        state.status = 'succeeded'
      })
      .addCase(register.fulfilled, (state, action) => {
        state.data = action.payload.player
        state.status = 'succeeded'
      })
      .addCase(completeQuest.fulfilled, (state, action) => {
        state.data = action.payload.player
      })
      .addCase(submitAnswer.fulfilled, (state, action) => {
        state.data = action.payload.player
      })
      .addCase(updateName.fulfilled, (state, action) => {
        state.data = action.payload
      })
      .addCase(answerReview.fulfilled, (state, action) => {
        state.data = action.payload.player
      })
      .addCase(logout.fulfilled, () => initialState)
  }
})

export default playerSlice.reducer
