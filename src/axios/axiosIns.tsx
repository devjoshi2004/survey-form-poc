/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios'

import { getLocal } from '../utils/storage-available'
import { APP_AUTH_ACCESS_KEY, APP_AUTH_REFRESH_KEY, BASE_API_URL } from '../constant/constant'
import { appLogout } from '../utils/auth'

// interface RefreshFn {
//   originalRequest: any
//   refresh_token: string
// }

export const axiosInstance = axios.create({
  baseURL: BASE_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// let isAlreadyFetchingAccessToken = false

// const commonRefreshFn = async ({ refresh_token }: RefreshFn) => {
//   if (!isAlreadyFetchingAccessToken) {
//     isAlreadyFetchingAccessToken = true

//     const response = await axiosInstance.post('/auth/refresh', {
//       refresh_token
//     })

//     if (response?.data) {
//       isAlreadyFetchingAccessToken = false
//       appLogout()
//       setLocal(APP_AUTH_ACCESS_KEY, response?.data?.data?.access_token)
//       setLocal(APP_AUTH_REFRESH_KEY, response?.data?.data?.refresh_token)
//     } else {
//       isAlreadyFetchingAccessToken = false
//       appLogout()
//       if (window.location.pathname === '/login') {
//         return
//       } else {
//         setTimeout(() => {
//           window.location.href = '/'
//         }, 500)
//       }
//     }
//   }
// }

// Request interceptor (optional)
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getLocal(APP_AUTH_ACCESS_KEY)
    // const refresh_token = getLocal(APP_AUTH_REFRESH_KEY)

    // if (!token && refresh_token) {
    //   commonRefreshFn({ originalRequest: config, refresh_token })
    // }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    const { response } = error
    // const originalRequest = config
    if (response?.data?.statusCode === 401) {
      const refresh_token = getLocal(APP_AUTH_REFRESH_KEY)
      if (refresh_token) {
        // return commonRefreshFn({ originalRequest, refresh_token })
      } else {
        appLogout()
        window.location.href = '/login'
      }
    } else if (response?.data?.statusCode === 403) {
      appLogout()
      window.location.href = '/login'
    } else {
      return Promise.reject(error)
    }
    return Promise.reject(error)
  }
)