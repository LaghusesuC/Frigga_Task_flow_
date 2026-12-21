import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { TOKEN_KEY } from '../api/http.js'
import * as authService from '../services/authService.js'
import { getApiError } from '../utils/apiError.js'
import AuthContext from './authContext.js'

const unauthorizedEvent = 'taskflow:unauthorized'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    let active = true
    const controller = new AbortController()

    function handleUnauthorized() {
      if (active) {
        setUser(null)
        setLoading(false)
      }
    }

    async function restoreSession() {
      if (!localStorage.getItem(TOKEN_KEY)) {
        setLoading(false)
        return
      }

      try {
        const currentUser = await authService.getCurrentUser({
          signal: controller.signal,
        })

        if (active) setUser(currentUser)
      } catch (error) {
        if (active && error.code !== 'ERR_CANCELED') {
          setUser(null)
          if (error.response?.status !== 401) {
            setAuthError(getApiError(error))
          }
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    window.addEventListener(unauthorizedEvent, handleUnauthorized)
    restoreSession()

    return () => {
      active = false
      controller.abort()
      window.removeEventListener(unauthorizedEvent, handleUnauthorized)
    }
  }, [])

  const establishSession = useCallback(({ user: currentUser, token }) => {
    localStorage.setItem(TOKEN_KEY, token)
    setUser(currentUser)
    setAuthError('')
  }, [])

  const login = useCallback(
    async (credentials) => {
      const session = await authService.login(credentials)
      establishSession(session)
      return session.user
    },
    [establishSession],
  )

  const register = useCallback(
    async (details) => {
      const session = await authService.register(details)
      establishSession(session)
      return session.user
    },
    [establishSession],
  )

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
    setAuthError('')
  }, [])

  const value = useMemo(
    () => ({ user, loading, authError, login, register, logout }),
    [user, loading, authError, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
