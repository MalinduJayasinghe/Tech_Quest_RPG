import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { storage } from '@/service/storage'
import { cancelDailyReminder, scheduleDailyReminder } from '@/service/notifications.service'

export interface Reminder {
  enabled: boolean
  hour: number
  minute: number
}

export interface SettingsState {
  reminder: Reminder
  loaded: boolean
  saving: boolean
  error: string | null
}

const initialState: SettingsState = {
  reminder: { enabled: false, hour: 20, minute: 0 },
  loaded: false,
  saving: false,
  error: null
}

interface StoredSettings {
  reminder?: Partial<Reminder>
}

export const loadSettings = createAsyncThunk('settings/load', async () => {
  const stored = await storage.getSettings<StoredSettings>()
  return { ...initialState.reminder, ...(stored?.reminder ?? {}) } as Reminder
})

export const saveReminder = createAsyncThunk<Reminder, Reminder, { rejectValue: string }>(
  'settings/saveReminder',
  async (reminder, { rejectWithValue }) => {
    try {
      if (reminder.enabled) await scheduleDailyReminder(reminder.hour, reminder.minute)
      else await cancelDailyReminder()
      await storage.saveSettings({ reminder })
      return reminder
    } catch (e) {
      return rejectWithValue(e instanceof Error ? e.message : 'Could not update the reminder')
    }
  }
)

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    clearSettingsError(state) {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadSettings.fulfilled, (state, action) => {
        state.reminder = action.payload
        state.loaded = true
      })
      .addCase(loadSettings.rejected, (state) => {
        state.loaded = true
      })
      .addCase(saveReminder.pending, (state) => {
        state.saving = true
        state.error = null
      })
      .addCase(saveReminder.fulfilled, (state, action) => {
        state.saving = false
        state.reminder = action.payload
      })
      .addCase(saveReminder.rejected, (state, action) => {
        state.saving = false
        state.error = action.payload ?? 'Could not update the reminder'
      })
  }
})

export const { clearSettingsError } = settingsSlice.actions
export default settingsSlice.reducer
