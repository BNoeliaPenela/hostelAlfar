// src/lib/apiClient.ts
import axios from "axios"
import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios"

/** URL del backend. Se configura con VITE_API_URL (ver .env.example). */
export const API_ROOT = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/+$/, "")

const ACCESS_KEY = "accessToken"
const REFRESH_KEY = "refreshToken"

/** Evento global que se dispara cuando la sesión vence y no se puede renovar. */
export const SESSION_EXPIRED_EVENT = "auth:expired"

const apiClient: AxiosInstance = axios.create({
  baseURL: `${API_ROOT}/api/v1/`,
  headers: { "Content-Type": "application/json" },
})

export function hasSession() {
  return Boolean(localStorage.getItem(ACCESS_KEY) && localStorage.getItem(REFRESH_KEY))
}

export function setTokens(access: string, refresh?: string) {
  localStorage.setItem(ACCESS_KEY, access)
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh)
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY)
  localStorage.removeItem(REFRESH_KEY)
}

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const accessToken = localStorage.getItem(ACCESS_KEY)
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

// Si varias peticiones reciben 401 a la vez (p. ej. el refresco de camas y el
// de reservas), comparten un único pedido de refresh.
let refreshInFlight: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
  const refresh = localStorage.getItem(REFRESH_KEY)
  if (!refresh) return null
  try {
    const { data } = await axios.post<{ access: string }>(`${API_ROOT}/api/refresh/`, { refresh })
    if (!data?.access) return null
    setTokens(data.access)
    return data.access
  } catch {
    return null
  }
}

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean }

// Access token vencido -> se renueva con el refresh y se reintenta el pedido una vez.
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetriableConfig | undefined
    if (error.response?.status !== 401 || !original || original._retried) {
      return Promise.reject(error)
    }
    original._retried = true

    refreshInFlight ??= refreshAccessToken().finally(() => {
      refreshInFlight = null
    })
    const newAccess = await refreshInFlight
    if (!newAccess) {
      clearTokens()
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT))
      return Promise.reject(error)
    }
    original.headers.Authorization = `Bearer ${newAccess}`
    return apiClient(original)
  },
)

export default apiClient
