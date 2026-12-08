import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import * as learnService from '@/service/learn.service'
import { toApiError, type ApiError } from '@/service/api'
import { logout } from './authSlice'
import type { Answer, AnswerResult, LessonPayload, LessonSummary, LoadStatus, Realm } from '@/types'

export interface LearnState {
  realms: Realm[]
  status: LoadStatus
  loaded: boolean
  error: ApiError | null
  current: LessonPayload | null
  currentStatus: LoadStatus
  currentError: ApiError | null
}

const initialState: LearnState = {
  realms: [],
  status: 'idle',
  loaded: false,
  error: null,
  current: null,
  currentStatus: 'idle',
  currentError: null
}

type Rejected = { rejectValue: ApiError }

export const fetchLearnMap = createAsyncThunk<Realm[], void, Rejected>('learn/fetchMap', async (_, { rejectWithValue }) => {
  try {
    return await learnService.getMap()
  } catch (e) {
    return rejectWithValue(toApiError(e))
  }
})

export const fetchLesson = createAsyncThunk<LessonPayload, string, Rejected>(
  'learn/fetchLesson',
  async (lessonId, { rejectWithValue }) => {
    try {
      return await learnService.getLesson(lessonId)
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const submitAnswer = createAsyncThunk<
  AnswerResult,
  { lessonId: string; challengeId: string; answer: Answer },
  Rejected
>('learn/submitAnswer', async ({ lessonId, challengeId, answer }, { rejectWithValue, dispatch }) => {
  try {
    const result = await learnService.submitAnswer(lessonId, challengeId, answer)
    if (result.lessonCompleted) dispatch(fetchLearnMap())
    return result
  } catch (e) {
    return rejectWithValue(toApiError(e))
  }
})

const learnSlice = createSlice({
  name: 'learn',
  initialState,
  reducers: {
    clearCurrentLesson(state) {
      state.current = null
      state.currentStatus = 'idle'
      state.currentError = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLearnMap.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchLearnMap.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.loaded = true
        state.realms = action.payload
      })
      .addCase(fetchLearnMap.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? { message: 'Could not load the lesson map' }
      })
      .addCase(fetchLesson.pending, (state) => {
        state.currentStatus = 'loading'
        state.currentError = null
        state.current = null
      })
      .addCase(fetchLesson.fulfilled, (state, action) => {
        state.currentStatus = 'succeeded'
        state.current = action.payload
      })
      .addCase(fetchLesson.rejected, (state, action) => {
        state.currentStatus = 'failed'
        state.currentError = action.payload ?? { message: 'Could not open this lesson' }
      })
      .addCase(logout.fulfilled, () => initialState)
  }
})

export const { clearCurrentLesson } = learnSlice.actions
export default learnSlice.reducer

type WithLearn = { learn: LearnState }

export const selectRealms = (state: WithLearn) => state.learn.realms

export const selectNextLesson = createSelector([selectRealms], (realms): LessonSummary | null => {
  for (const realm of realms) {
    const next = realm.lessons.find((lesson) => lesson.status === 'available')
    if (next) return next
  }
  return null
})

export const selectAllLessons = createSelector([selectRealms], (realms) =>
  realms.flatMap((realm) => realm.lessons.map((lesson) => ({ ...lesson, realmTitle: realm.title })))
)
