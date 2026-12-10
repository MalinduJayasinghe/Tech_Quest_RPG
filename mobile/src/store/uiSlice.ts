import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { completeQuest, rollQuest } from './questsSlice'
import { answerReview } from './reviewSlice'
import { submitAnswer } from './learnSlice'
import type { LevelUp } from '@/types'

export interface Notice {
  id: number
  kind: 'xp' | 'levelup' | 'error'
  title: string
  body?: string
}

interface UiState {
  notice: Notice | null
}

let nextId = 0
const makeNotice = (notice: Omit<Notice, 'id'>): Notice => ({ id: ++nextId, ...notice })

const levelUpNotice = (levelUp: LevelUp) =>
  makeNotice({ kind: 'levelup', title: `Level ${levelUp.to}!`, body: `You are now a ${levelUp.title}` })

const uiSlice = createSlice({
  name: 'ui',
  initialState: { notice: null } as UiState,
  reducers: {
    showNotice(state, action: PayloadAction<Omit<Notice, 'id'>>) {
      state.notice = makeNotice(action.payload)
    },
    dismissNotice(state, action: PayloadAction<number>) {
      if (state.notice?.id === action.payload) state.notice = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(completeQuest.fulfilled, (state, action) => {
        const { xpGained, levelUp } = action.payload
        if (levelUp) state.notice = levelUpNotice(levelUp)
        else if (xpGained > 0) state.notice = makeNotice({ kind: 'xp', title: `+${xpGained} XP`, body: 'Quest complete' })
      })
      .addCase(completeQuest.rejected, (state, action) => {
        state.notice = makeNotice({
          kind: 'error',
          title: 'Could not complete the quest',
          body: action.payload?.message
        })
      })
      .addCase(submitAnswer.fulfilled, (state, action) => {
        if (action.payload.levelUp) state.notice = levelUpNotice(action.payload.levelUp)
      })
      .addCase(answerReview.fulfilled, (state, action) => {
        const { levelUp, mastered } = action.payload
        if (levelUp) state.notice = levelUpNotice(levelUp)
        else if (mastered) state.notice = makeNotice({ kind: 'xp', title: 'Mistake mastered!', body: 'You will not see this one again' })
      })
      .addCase(rollQuest.fulfilled, (state, action) => {
        state.notice = makeNotice({ kind: 'xp', title: '🎲 New quest accepted', body: action.payload.quest.title })
      })
      .addCase(rollQuest.rejected, (state, action) => {
        state.notice = makeNotice({
          kind: 'error',
          title: 'No quest rolled',
          body: action.payload?.message
        })
      })
  }
})

export const { showNotice, dismissNotice } = uiSlice.actions
export default uiSlice.reducer
