/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { axiosInstance } from '../../axios/axiosIns'
import { setLocal, getLocal } from '../../utils/storage-available'
import { APP_AUTH_ACCESS_KEY, APP_AUTH_REFRESH_KEY, APP_AUTH_USER } from '../../constant/constant'
import { appLogout } from '../../utils/auth'    

export const userLogin = createAsyncThunk('auth/login', async (data: any, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/user/login', data)
    if (response?.data?.data) {
      setLocal(APP_AUTH_ACCESS_KEY, response?.data?.data?.access_token)
      setLocal(APP_AUTH_REFRESH_KEY, response?.data?.data?.refresh_token)
    }
    return response?.data?.data
  } catch (error) {
    return rejectWithValue(error)
  }
})

export const userRegister = createAsyncThunk('auth/register', async (data: any, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/user', data)
    return response?.data?.data
  } catch (error) {
    return rejectWithValue(error)
  }
})

export const userLogout = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/user/logout')
    if (response) {
      appLogout()
    }
    return response?.data?.data
  } catch (error) {
    return rejectWithValue(error)
  }
})

export const fetchUserProfile = createAsyncThunk('auth/fetchProfile', async (userId: string, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get(`/user/${userId}`)
    return response?.data?.data
  } catch (error) {
    return rejectWithValue(error)
  }
})

export const updateUserProfile = createAsyncThunk('auth/updateProfile', async ({ userId, profileData }: { userId: string, profileData: any }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/user/${userId}`, profileData)
    return response?.data?.data
  } catch (error) {
    return rejectWithValue(error)
  }
})

export const changePassword = createAsyncThunk('auth/changePassword', async ({ userId, passwordData }: { userId: string, passwordData: any }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/user/${userId}/password`, passwordData)
    return response?.data?.data
  } catch (error) {
    return rejectWithValue(error)
  }
})

interface User {
  user_name: string
  username: string
  id: string
  email?: string
  designation?: string
  contact_no?: string
  company_name?: string
  first_name?: string
  last_name?: string
  no_of_employees?: number
  email_verified?: boolean
  contact_no_verified?: boolean
}

interface AuthState {
  isAlreadyLoggedIn: boolean
  user: User | null
  token: any
  loading: boolean
  error: string | null
  profileLoading: boolean
  profileError: string | null
  updateLoading: boolean
  updateError: string | null
  passwordLoading: boolean
  passwordError: string | null
}

// Check if user is already logged in on app start
const checkAuthState = () => {
  const token = getLocal(APP_AUTH_ACCESS_KEY)
  const userString = getLocal(APP_AUTH_USER)
  let user = null
  
  if (userString) {
    try {
      user = JSON.parse(userString)
    } catch (error) {
      console.error('Error parsing stored user data:', error)
    }
  }
  
  return {
    isAlreadyLoggedIn: !!token,
    token: token || null,
    user
  }
}

const authState = checkAuthState()

const initialState: AuthState = {
  isAlreadyLoggedIn: authState.isAlreadyLoggedIn,
  user: authState.user,
  token: authState.token,
  loading: false,
  error: null,
  profileLoading: false,
  profileError: null,
  updateLoading: false,
  updateError: null,
  passwordLoading: false,
  passwordError: null,
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    resetState: () => initialState,
    // loginStart: (state) => {
    //   state.loading = true
    //   state.error = null
    // },
    // loginSuccess: (state, action: PayloadAction<User>) => {
    //   state.loading = false
    //   state.isAlreadyLoggedIn = true
    //   state.user = action.payload
    //   state.error = null
    // },
    // loginFailure: (state, action: PayloadAction<string>) => {
    //   state.loading = false
    //   state.isAlreadyLoggedIn = false
    //   state.user = null
    //   state.error = action.payload
    // },
    // logout: (state) => {
    //   state.isAlreadyLoggedIn = false
    //   state.user = null
    //   state.token = null
    //   state.error = null
    //   // Clear tokens from localStorage
    //   removeLocal(APP_AUTH_ACCESS_KEY)
    //   removeLocal(APP_AUTH_REFRESH_KEY)
    // },
    // clearError: (state) => {
    //   state.error = null
    // },
  },
  extraReducers: (builder) => {
    builder
      .addCase(userLogin.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(userLogin.fulfilled, (state, action) => {
        state.loading = false
        state.isAlreadyLoggedIn = true
        // Map API response to user structure
        const userData = action.payload
        if (userData) {
          const user = {
            user_name: userData.user_name || userData.username || 'User',
            username: userData.username || userData.email || 'User',
            id: userData.id || userData._id || '1'
          }
          state.user = user
          // Store user data in localStorage
          setLocal(APP_AUTH_USER, JSON.stringify(userData))
        }
        state.token = action.payload?.access_token
        state.error = null
      })
      .addCase(userLogin.rejected, (state, action) => {
        state.loading = false
        state.isAlreadyLoggedIn = false
        state.user = null
        state.token = null
        // Handle error from API response
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Login failed. Please try again.'
        state.error = errorMessage
      })
      .addCase(userRegister.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(userRegister.fulfilled, (state) => {
        state.loading = false
        state.error = null
        // Registration successful - user will be redirected to login
      })
      .addCase(userRegister.rejected, (state, action) => {
        state.loading = false
        // Handle error from API response
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Registration failed. Please try again.'
        state.error = errorMessage
      })
      .addCase(userLogout.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(userLogout.fulfilled, (state) => {
        state.loading = false
        state.isAlreadyLoggedIn = false
        state.user = null
        state.token = null
        state.error = null
      })
      .addCase(userLogout.rejected, (state, action) => {
        state.loading = false
        // Even if logout API fails, clear local state and tokens
        state.isAlreadyLoggedIn = false
        state.user = null
        state.token = null
        appLogout() // Clear localStorage regardless
        state.error = action.error.message || 'Logout failed'
      })
      .addCase(fetchUserProfile.pending, (state) => {
        state.profileLoading = true
        state.profileError = null
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.profileLoading = false
        if (action.payload) {
          console.log("🚀 ~ fetchUserProfile.fulfilled ~ action.payload:", action.payload)
          state.user = { ...state.user, ...action.payload }
          setLocal(APP_AUTH_USER, JSON.stringify(action.payload))
        }
        state.profileError = null
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.profileLoading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to fetch profile'
        state.profileError = errorMessage
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.updateLoading = true
        state.updateError = null
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.updateLoading = false
        if (action.payload) {
          state.user = { ...state.user, ...action.payload }
          setLocal(APP_AUTH_USER, JSON.stringify({ ...state.user, ...action.payload }))
        }
        state.updateError = null
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.updateLoading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to update profile'
        state.updateError = errorMessage
      })
      .addCase(changePassword.pending, (state) => {
        state.passwordLoading = true
        state.passwordError = null
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.passwordLoading = false
        state.passwordError = null
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.passwordLoading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to change password'
        state.passwordError = errorMessage
      })
  }
})

export const { resetState } = authSlice.actions
export default authSlice.reducer
