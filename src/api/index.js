import axios from 'axios'
import router from '@/router'
//公開API
export const publicApi = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL })

const TOKEN_KEY = 'vue3-todolist-token'

export const getToken = () => {
  return document.cookie.replace(
    new RegExp(`(?:(?:^|.*;\\s*)${TOKEN_KEY}\\s*=\\s*([^;]*).*$)|^.*$`),
    '$1',
  )
}

export const setToken = (token, exp) => {
  document.cookie = `${TOKEN_KEY}=${token}; expires=${exp}; path=/`
}

export const removeToken = () => {
  return (document.cookie = `${TOKEN_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`)
}

//驗證後才開看看
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = token
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      removeToken()
      router.push('/')
    }
    return Promise.reject(error)
  },
)

export default api
