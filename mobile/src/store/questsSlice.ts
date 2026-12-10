import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import * as questService from '@/service/quest.service'
import { toApiError, type ApiError } from '@/service/api'
import { logout } from './authSlice'
import { submitAnswer } from './learnSlice'
import type { CompleteQuestResult, LoadStatus, Quest, QuestMeta, QuestsPayload } from '@/types'

export interface QuestsState {
  items: Quest[]
  meta: QuestMeta | null
  status: LoadStatus
  loaded: boolean
  error: ApiError | null
  busyId: string | null
  rolling: boolean
}

const initialState: QuestsState = {
  items: [],
  meta: null,
  status: 'idle',
  loaded: false,
  error: null,
  busyId: null,
  rolling: false
}

type Rejected = { rejectValue: ApiError }

export const fetchQuests = createAsyncThunk<QuestsPayload, void, Rejected>('quests/fetch', async (_, { rejectWithValue }) => {
  try {
    return await questService.getQuests()
  } catch (e) {
    return rejectWithValue(toApiError(e))
  }
})

/** Rolls a random quest. There is no way to write your own. */
export const rollQuest = createAsyncThunk<{ quest: Quest; meta: QuestMeta }, void, Rejected>(
  'quests/roll',
  async (_, { rejectWithValue }) => {
    try {
      return await questService.rollQuest()
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const abandonQuest = createAsyncThunk<{ id: string; meta: QuestMeta }, string, Rejected>(
  'quests/abandon',
  async (id, { rejectWithValue }) => {
    try {
      return await questService.abandonQuest(id)
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const completeQuest = createAsyncThunk<CompleteQuestResult, string, Rejected>(
  'quests/complete',
  async (id, { rejectWithValue }) => {
    try {
      return await questService.completeQuest(id)
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

function replaceQuest(items: Quest[], quest: Quest) {
  const index = items.findIndex((q) => q.id === quest.id)
  if (index >= 0) items[index] = quest
}

const questsSlice = createSlice({
  name: 'quests',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuests.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchQuests.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.loaded = true
        state.items = action.payload.quests
        state.meta = action.payload.meta
      })
      .addCase(fetchQuests.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? { message: 'Could not load your quests' }
      })
      .addCase(rollQuest.pending, (state) => {
        state.rolling = true
      })
      .addCase(rollQuest.fulfilled, (state, action) => {
        state.rolling = false
        state.items.unshift(action.payload.quest)
        state.meta = action.payload.meta
      })
      .addCase(rollQuest.rejected, (state) => {
        state.rolling = false
      })
      .addCase(abandonQuest.pending, (state, action) => {
        state.busyId = action.meta.arg
      })
      .addCase(abandonQuest.fulfilled, (state, action) => {
        state.busyId = null
        state.items = state.items.filter((q) => q.id !== action.payload.id)
        state.meta = action.payload.meta
      })
      .addCase(abandonQuest.rejected, (state) => {
        state.busyId = null
      })
      .addCase(completeQuest.pending, (state, action) => {
        state.busyId = action.meta.arg
      })
      .addCase(completeQuest.fulfilled, (state, action) => {
        state.busyId = null
        replaceQuest(state.items, action.payload.quest)
      })
      .addCase(completeQuest.rejected, (state) => {
        state.busyId = null
      })
      .addCase(submitAnswer.fulfilled, (state, action) => {
        action.payload.completedQuests.forEach((quest) => replaceQuest(state.items, quest))
      })
      .addCase(logout.fulfilled, () => initialState)
  }
})

export default questsSlice.reducer

type WithQuests = { quests: QuestsState }

export const selectQuests = (state: WithQuests) => state.quests.items
export const selectDueQuests = createSelector([selectQuests], (items) => items.filter((q) => q.dueToday))
