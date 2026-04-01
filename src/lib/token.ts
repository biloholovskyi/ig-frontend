// localStorage helpers for refresh token
const REFRESH_KEY = 'ig_refresh_token'

export const getRefreshToken = (): string | null => {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(REFRESH_KEY)
}

export const setRefreshToken = (token: string): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem(REFRESH_KEY, token)
}

export const clearRefreshToken = (): void => {
  if (typeof window === 'undefined') return
  localStorage.removeItem(REFRESH_KEY)
}

// Session cookie (non-HttpOnly) for Next.js middleware to detect authenticated state
export const setSessionCookie = (): void => {
  if (typeof window === 'undefined') return
  document.cookie = 'ig_session=1; path=/; SameSite=Lax; max-age=604800'
}

export const clearSessionCookie = (): void => {
  if (typeof window === 'undefined') return
  document.cookie = 'ig_session=; path=/; max-age=0'
}
