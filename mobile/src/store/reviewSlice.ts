import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as reviewService from '@/service/review.service'
import { toApiError, type ApiError } from '@/service/api'
import { logout } from './authSlice'
import type { Answer, LoadStatus, ReviewItem, ReviewResult, ReviewSummary } from '@/types'

export interface ReviewState {
  summary: ReviewSummary | null
  items: ReviewItem[]
  sessionStatus: LoadStatus
  sessionError: ApiError | null
}

const initialState: ReviewState = { summary: null, items: [], sessionStatus: 'idle', sessionError: null }

type Rejected = { rejectValue: ApiError }

export const fetchReviewSummary = createAsyncThunk<ReviewSummary, void, Rejected>(
  'review/fetchSummary',
  async (_, { rejectWithValue }) => {
    try {
      return await reviewService.getReviewSummary()
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const fetchReviewSession = createAsyncThunk<ReviewItem[], void, Rejected>(
  'review/fetchSession',
  async (_, { rejectWithValue }) => {
    try {
      return await reviewService.getReviewSession()
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const answerReview = createAsyncThunk<
  ReviewResult,
  { lessonId: string; challengeId: string; answer: Answer },
  Rejected
>('review/answer', async ({ lessonId, challengeId, answer }, { rejectWithValue, dispatch }) => {
  try {
    const result = await reviewService.answerReview(lessonId, challengeId, answer)
    dispatch(fetchReviewSummary()) // keep the Home card and its count up to date
    return result
  } catch (e) {
    return rejectWithValue(toApiError(e))
  }
})

const reviewSlice = createSlice({
  name: 'review',
  initialState,
  reducers: {
    clearReviewSession(state) {
      state.items = []
      state.sessionStatus = 'idle'
      state.sessionError = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviewSummary.fulfilled, (state, action) => {
        state.summary = action.payload
      })
      .addCase(fetchReviewSession.pending, (state) => {
        state.sessionStatus = 'loading'
        state.sessionError = null
      })
      .addCase(fetchReviewSession.fulfilled, (state, action) => {
        state.sessionStatus = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchReviewSession.rejected, (state, action) => {
        state.sessionStatus = 'failed'
        state.sessionError = action.payload ?? { message: 'Could not load your review' }
      })
      .addCase(logout.fulfilled, () => initialState)
  }
})

export const { clearReviewSession } = reviewSlice.actions
export default reviewSlice.reducer
