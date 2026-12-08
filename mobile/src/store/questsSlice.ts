import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import * as questService from '@/service/quest.service'
import { toApiError, type ApiError } from '@/service/api'
import { logout } from './authSlice'
import { submitAnswer } from './learnSlice'
import type { CompleteQuestResult, LoadStatus, Quest, QuestInput } from '@/types'

export interface QuestsState {
  items: Quest[]
  status: LoadStatus
  loaded: boolean
  error: ApiError | null
  busyId: string | null
  saving: boolean
  saveError: ApiError | null
}

const initialState: QuestsState = {
  items: [],
  status: 'idle',
  loaded: false,
  error: null,
  busyId: null,
  saving: false,
  saveError: null
}

type Rejected = { rejectValue: ApiError }

export const fetchQuests = createAsyncThunk<Quest[], void, Rejected>('quests/fetch', async (_, { rejectWithValue }) => {
  try {
    return await questService.getQuests()
  } catch (e) {
    return rejectWithValue(toApiError(e))
  }
})

export const createQuest = createAsyncThunk<Quest, QuestInput, Rejected>(
  'quests/create',
  async (input, { rejectWithValue }) => {
    try {
      return await questService.createQuest(input)
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const updateQuest = createAsyncThunk<Quest, { id: string; input: QuestInput }, Rejected>(
  'quests/update',
  async ({ id, input }, { rejectWithValue }) => {
    try {
      return await questService.updateQuest(id, input)
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const deleteQuest = createAsyncThunk<string, string, Rejected>(
  'quests/delete',
  async (id, { rejectWithValue }) => {
    try {
      await questService.deleteQuest(id)
      return id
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
  reducers: {
    clearSaveError(state) {
      state.saveError = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuests.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchQuests.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.loaded = true
        state.items = action.payload
      })
      .addCase(fetchQuests.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? { message: 'Could not load your quests' }
      })
      .addCase(createQuest.pending, (state) => {
        state.saving = true
        state.saveError = null
      })
      .addCase(createQuest.fulfilled, (state, action) => {
        state.saving = false
        state.items.unshift(action.payload)
      })
      .addCase(createQuest.rejected, (state, action) => {
        state.saving = false
        state.saveError = action.payload ?? { message: 'Could not save the quest' }
      })
      .addCase(updateQuest.pending, (state) => {
        state.saving = true
        state.saveError = null
      })
      .addCase(updateQuest.fulfilled, (state, action) => {
        state.saving = false
        replaceQuest(state.items, action.payload)
      })
      .addCase(updateQuest.rejected, (state, action) => {
        state.saving = false
        state.saveError = action.payload ?? { message: 'Could not save the quest' }
      })
      .addCase(deleteQuest.pending, (state) => {
        state.saving = true
        state.saveError = null
      })
      .addCase(deleteQuest.fulfilled, (state, action) => {
        state.saving = false
        state.items = state.items.filter((q) => q.id !== action.payload)
      })
      .addCase(deleteQuest.rejected, (state, action) => {
        state.saving = false
        state.saveError = action.payload ?? { message: 'Could not delete the quest' }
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

export const { clearSaveError } = questsSlice.actions
export default questsSlice.reducer

type WithQuests = { quests: QuestsState }

export const selectQuests = (state: WithQuests) => state.quests.items
export const selectDueQuests = createSelector([selectQuests], (items) => items.filter((q) => q.dueToday))
export const selectQuestById = (id: string | undefined) => (state: WithQuests) =>
  id ? state.quests.items.find((q) => q.id === id) : undefined
