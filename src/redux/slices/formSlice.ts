/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { axiosInstance } from '../../axios/axiosIns'

/**
 * Form Slice for Survey Form Management
 * 
 * This slice handles all survey form operations including:
 * - Creating new survey forms
 * - Updating existing forms
 * - Fetching forms and responses
 * - Submitting survey responses
 * - Deleting forms
 * 
 * Usage example:
 * ```tsx
 * import { useAppDispatch, useAppSelector } from '../redux/hooks'
 * import { submitSurveyResponse, createSurveyForm } from '../redux/slices/formSlice'
 * 
 * const MyComponent = () => {
 *   const dispatch = useAppDispatch()
 *   const { forms, loading, error } = useAppSelector(state => state.form)
 * 
 *   const handleSubmit = async (formId: string, surveyData: any) => {
 *     try {
 *       await dispatch(submitSurveyResponse({ formId, jsonForm: surveyData })).unwrap()
 *       console.log('Survey submitted successfully!')
 *     } catch (error) {
 *       console.error('Submission failed:', error)
 *     }
 *   }
 * 
 *   const handleCreateForm = async (formData: any) => {
 *     try {
 *       await dispatch(createSurveyForm(formData)).unwrap()
 *       console.log('Form created successfully!')
 *     } catch (error) {
 *       console.error('Creation failed:', error)
 *     }
 *   }
 * }
 * ```
 */

// Interface for survey form data
export interface SurveyFormData {
  json_form: any
  id?: string
  title: string
  description?: string
  questions: Question[]
  settings?: FormSettings
  created_at?: string
  updated_at?: string
  json?: any // SurveyJS JSON configuration
}

export interface Question {
  id: string
  type: 'text' | 'textarea' | 'radio' | 'checkbox' | 'select' | 'rating' | 'date'
  question: string
  required: boolean
  options?: string[]
  validation?: {
    min?: number
    max?: number
    pattern?: string
  }
}

export interface FormSettings {
  allow_anonymous?: boolean
  show_progress?: boolean
  theme?: string
  collect_email?: boolean
}

export interface SurveyResponse {
  id: string
  form_id: string
  responses: ResponseData[]
  submitted_at: string
  user_id?: string
}

export interface ResponseData {
  question_id: string
  answer: string | string[] | number
}

// Interface for form state
interface FormState {
  // Form creation/editing
  currentForm: SurveyFormData | null
  forms: SurveyFormData[]
  loading: boolean
  error: string | null
  
  // Form submission
  submissionLoading: boolean
  submissionError: string | null
  lastSubmission: SurveyResponse | null
  
  // Form fetching
  fetchLoading: boolean
  fetchError: string | null
}

const initialState: FormState = {
  currentForm: null,
  forms: [],
  loading: false,
  error: null,
  submissionLoading: false,
  submissionError: null,
  lastSubmission: null,
  fetchLoading: false,
  fetchError: null,
}

// Async thunk for creating a new survey form
export const createSurveyForm = createAsyncThunk(
  'form/createSurveyForm',
  async (jsonForm: any, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/survey-forms', {
        json_form: jsonForm
      })
      return response?.data?.data
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

// Async thunk for updating an existing survey form
export const updateSurveyForm = createAsyncThunk(
  'form/updateSurveyForm',
  async ({ formId, jsonForm }: { formId: string, jsonForm: any }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/survey-forms/${formId}`, {
        json_form: jsonForm
      })
      return response?.data?.data
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

// Async thunk for fetching all survey forms
export const fetchSurveyForms = createAsyncThunk(
  'form/fetchSurveyForms',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/survey-forms')
      return response?.data?.data
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

// Async thunk for fetching a single survey form by ID
export const fetchSurveyFormById = createAsyncThunk(
  'form/fetchSurveyFormById',
  async (formId: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/survey-forms/${formId}`)
      return response?.data?.data
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

// Async thunk for submitting survey form responses
export const submitSurveyResponse = createAsyncThunk(
  'form/submitSurveyResponse',
  async ({ formId, jsonForm }: { formId: string, jsonForm: any }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/survey-forms/${formId}/responses`, {
        json_form: jsonForm
      })
      return response?.data?.data
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

// Async thunk for fetching survey responses
export const fetchSurveyResponses = createAsyncThunk(
  'form/fetchSurveyResponses',
  async (formId: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/survey-forms/${formId}/responses`)
      return response?.data?.data
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

// Async thunk for deleting a survey form
export const deleteSurveyForm = createAsyncThunk(
  'form/deleteSurveyForm',
  async (formId: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/survey-forms/${formId}`)
      return { formId, data: response?.data?.data }
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

export const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    // Reset form state
    resetFormState: () => initialState,
    
    // Set current form for editing
    setCurrentForm: (state, action) => {
      state.currentForm = action.payload
    },
    
    // Clear current form
    clearCurrentForm: (state) => {
      state.currentForm = null
    },
    
    // Clear errors
    clearFormError: (state) => {
      state.error = null
    },
    
    clearSubmissionError: (state) => {
      state.submissionError = null
    },
    
    clearFetchError: (state) => {
      state.fetchError = null
    },
    
    // Update form in the forms array
    updateFormInList: (state, action) => {
      const updatedForm = action.payload
      const index = state.forms.findIndex(form => form.id === updatedForm.id)
      if (index !== -1) {
        state.forms[index] = updatedForm
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Survey Form
      .addCase(createSurveyForm.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createSurveyForm.fulfilled, (state, action) => {
        state.loading = false
        state.currentForm = action.payload
        state.forms.push(action.payload)
        state.error = null
      })
      .addCase(createSurveyForm.rejected, (state, action) => {
        state.loading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to create survey form'
        state.error = errorMessage
      })
      
      // Update Survey Form
      .addCase(updateSurveyForm.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateSurveyForm.fulfilled, (state, action) => {
        state.loading = false
        state.currentForm = action.payload
        const index = state.forms.findIndex(form => form.id === action.payload.id)
        if (index !== -1) {
          state.forms[index] = action.payload
        }
        state.error = null
      })
      .addCase(updateSurveyForm.rejected, (state, action) => {
        state.loading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to update survey form'
        state.error = errorMessage
      })
      
      // Fetch Survey Forms
      .addCase(fetchSurveyForms.pending, (state) => {
        state.fetchLoading = true
        state.fetchError = null
      })
      .addCase(fetchSurveyForms.fulfilled, (state, action) => {
        state.fetchLoading = false
        state.forms = action.payload || []
        state.fetchError = null
      })
      .addCase(fetchSurveyForms.rejected, (state, action) => {
        state.fetchLoading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to fetch survey forms'
        state.fetchError = errorMessage
      })
      
      // Fetch Survey Form by ID
      .addCase(fetchSurveyFormById.pending, (state) => {
        state.fetchLoading = true
        state.fetchError = null
      })
      .addCase(fetchSurveyFormById.fulfilled, (state, action) => {
        state.fetchLoading = false
        state.currentForm = action.payload
        state.fetchError = null
      })
      .addCase(fetchSurveyFormById.rejected, (state, action) => {
        state.fetchLoading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to fetch survey form'
        state.fetchError = errorMessage
      })
      
      // Submit Survey Response
      .addCase(submitSurveyResponse.pending, (state) => {
        state.submissionLoading = true
        state.submissionError = null
      })
      .addCase(submitSurveyResponse.fulfilled, (state, action) => {
        state.submissionLoading = false
        state.lastSubmission = action.payload
        state.submissionError = null
      })
      .addCase(submitSurveyResponse.rejected, (state, action) => {
        state.submissionLoading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to submit survey response'
        state.submissionError = errorMessage
      })
      
      // Fetch Survey Responses
      .addCase(fetchSurveyResponses.pending, (state) => {
        state.fetchLoading = true
        state.fetchError = null
      })
      .addCase(fetchSurveyResponses.fulfilled, (state) => {
        state.fetchLoading = false
        // You might want to store responses in a separate state property
        state.fetchError = null
      })
      .addCase(fetchSurveyResponses.rejected, (state, action) => {
        state.fetchLoading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to fetch survey responses'
        state.fetchError = errorMessage
      })
      
      // Delete Survey Form
      .addCase(deleteSurveyForm.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteSurveyForm.fulfilled, (state, action) => {
        state.loading = false
        state.forms = state.forms.filter(form => form.id !== action.payload.formId)
        if (state.currentForm?.id === action.payload.formId) {
          state.currentForm = null
        }
        state.error = null
      })
      .addCase(deleteSurveyForm.rejected, (state, action) => {
        state.loading = false
        const error = action.payload as any
        const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           'Failed to delete survey form'
        state.error = errorMessage
      })
  }
})

export const {
  resetFormState,
  setCurrentForm,
  clearCurrentForm,
  clearFormError,
  clearSubmissionError,
  clearFetchError,
  updateFormInList
} = formSlice.actions

export default formSlice.reducer
