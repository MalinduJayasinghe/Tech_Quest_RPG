import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as authService from '@/service/auth.service'
import { setAuthToken, toApiError, type ApiError } from '@/service/api'
import { storage } from '@/service/storage'
import type { Player } from '@/types'

export type AuthStatus = 'idle' | 'checking' | 'authenticated' | 'unauthenticated'

interface AuthState {
  status: AuthStatus
  submitting: boolean
  error: ApiError | null
}

const initialState: AuthState = { status: 'idle', submitting: false, error: null }

interface Session {
  token: string
  player: Player
}

async function startSession(session: Session) {
  await storage.saveToken(session.token)
  setAuthToken(session.token)
}

export const bootstrapAuth = createAsyncThunk<Session | null, void, { rejectValue: ApiError }>(
  'auth/bootstrap',
  async (_, { rejectWithValue }) => {
    const token = await storage.getToken()
    if (!token) return null
    setAuthToken(token)
    try {
      return { token, player: await authService.fetchMe() }
    } catch (e) {
      const error = toApiError(e)
      setAuthToken(null)
      if (error.status === 401) await storage.clearToken()
      return rejectWithValue(error)
    }
  }
)

export const login = createAsyncThunk<Session, { email: string; password: string }, { rejectValue: ApiError }>(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const session = await authService.login(email, password)
      await startSession(session)
      return session
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const register = createAsyncThunk<
  Session,
  { name: string; email: string; password: string },
  { rejectValue: ApiError }
>('auth/register', async ({ name, email, password }, { rejectWithValue }) => {
  try {
    const session = await authService.register(name, email, password)
    await startSession(session)
    return session
  } catch (e) {
    return rejectWithValue(toApiError(e))
  }
})

export const logout = createAsyncThunk('auth/logout', async () => {
  setAuthToken(null)
  await storage.clearToken()
})

export const requestPasswordReset = createAsyncThunk<void, string, { rejectValue: ApiError }>(
  'auth/requestPasswordReset',
  async (email, { rejectWithValue }) => {
    try {
      await authService.requestPasswordReset(email)
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
  }
)

export const resetPassword = createAsyncThunk<
  void,
  { email: string; code: string; password: string },
  { rejectValue: ApiError }
>('auth/resetPassword', async ({ email, code, password }, { rejectWithValue }) => {
  try {
    await authService.resetPassword(email, code, password)
  } catch (e) {
    return rejectWithValue(toApiError(e))
  }
})

/** Deletes the account on the server, then signs out like a normal logout. */
export const deleteAccount = createAsyncThunk<void, string, { rejectValue: ApiError }>(
  'auth/deleteAccount',
  async (password, { rejectWithValue, dispatch }) => {
    try {
      await authService.deleteAccount(password)
    } catch (e) {
      return rejectWithValue(toApiError(e))
    }
    await dispatch(logout())
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapAuth.pending, (state) => {
        state.status = 'checking'
      })
      .addCase(bootstrapAuth.fulfilled, (state, action) => {
        state.status = action.payload ? 'authenticated' : 'unauthenticated'
      })
      .addCase(bootstrapAuth.rejected, (state) => {
        state.status = 'unauthenticated'
      })
      .addCase(login.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(login.fulfilled, (state) => {
        state.submitting = false
        state.status = 'authenticated'
      })
      .addCase(login.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload ?? { message: 'Could not sign in' }
      })
      .addCase(register.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(register.fulfilled, (state) => {
        state.submitting = false
        state.status = 'authenticated'
      })
      .addCase(register.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload ?? { message: 'Could not create your account' }
      })
      .addCase(requestPasswordReset.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(requestPasswordReset.fulfilled, (state) => {
        state.submitting = false
      })
      .addCase(requestPasswordReset.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload ?? { message: 'Could not send the code' }
      })
      .addCase(resetPassword.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.submitting = false
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload ?? { message: 'Could not reset your password' }
      })
      .addCase(deleteAccount.pending, (state) => {
        state.submitting = true
        state.error = null
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload ?? { message: 'Could not delete your account' }
      })
      .addCase(logout.fulfilled, () => ({ ...initialState, status: 'unauthenticated' as AuthStatus }))
  }
})

export const { clearAuthError } = authSlice.actions
export default authSlice.reducer
