import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { apiFetch } from '@/lib/api'
import { useAuthStore } from '@/stores/auth.store'
import {
  getRefreshToken,
  setRefreshToken,
  clearRefreshToken,
  setSessionCookie,
  clearSessionCookie,
} from '@/lib/token'
import type {
  User,
  LoginInput,
  RegisterInput,
  LoginResponse,
  RegisterResponse,
  RefreshResponse,
} from '@/types'

export function useCurrentUser() {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => apiFetch<User>('/auth/me'),
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}

export function useLogin() {
  const router = useRouter()
  const { setAuth } = useAuthStore()

  return useMutation({
    mutationFn: (input: LoginInput) =>
      apiFetch<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(input),
      }),
    onSuccess: async ({ data }) => {
      useAuthStore.setState({ accessToken: data.access_token })
      const user = await apiFetch<User>('/auth/me')
      setAuth(data.access_token, user)
      setRefreshToken(data.refresh_token)
      setSessionCookie()
      router.push('/dashboard')
    },
  })
}

export function useRegister() {
  const router = useRouter()
  const { setAuth } = useAuthStore()

  return useMutation({
    mutationFn: (input: RegisterInput) =>
      apiFetch<RegisterResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(input),
      }),
    onSuccess: (data) => {
      setAuth(data.access_token, data.user)
      setRefreshToken(data.refresh_token)
      setSessionCookie()
      router.push('/dashboard')
    },
  })
}

export function useLogout() {
  const router = useRouter()
  const { clearAuth } = useAuthStore()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => apiFetch<void>('/auth/logout', { method: 'POST' }),
    onSuccess: () => {
      clearAuth()
      clearRefreshToken()
      clearSessionCookie()
      queryClient.clear()
      router.push('/login')
    },
  })
}

export function useRestoreSession() {
  const { setAuth } = useAuthStore()
  const [isRestoring, setIsRestoring] = useState(true)

  useEffect(() => {
    const restore = async () => {
      const refreshToken = getRefreshToken()
      if (!refreshToken) {
        setIsRestoring(false)
        return
      }
      try {
        const { data } = await apiFetch<RefreshResponse>('/auth/refresh', {
          method: 'POST',
          body: JSON.stringify({ refreshToken }),
        })

        // Temporarily set access token so /auth/me can authenticate
        useAuthStore.setState({ accessToken: data.access_token })
        const user = await apiFetch<User>('/auth/me')
        setAuth(data.access_token, user)
        setRefreshToken(data.refresh_token)
        setSessionCookie()
      } catch {
        clearRefreshToken()
        clearSessionCookie()
      } finally {
        setIsRestoring(false)
      }
    }
    restore()
  }, []) // empty deps - run once on mount

  return { isRestoring }
}
