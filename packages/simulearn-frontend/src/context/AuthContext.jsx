import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { login as loginSvc, register as registerSvc, logout as logoutSvc, getCurrentAuth } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const auth = getCurrentAuth()
    if (auth) {
      setUser(auth.user)
      setToken(auth.token)
    }
    setLoading(false)
  }, [])

  const login = async (credentials) => {
    const { user, token } = loginSvc(credentials)
    setUser(user)
    setToken(token)
    return { user, token }
  }

  const register = async (payload) => {
    const { user, token } = registerSvc(payload)
    setUser(user)
    setToken(token)
    return { user, token }
  }

  const logout = () => {
    logoutSvc()
    setUser(null)
    setToken(null)
  }

  const value = useMemo(() => ({ user, token, loading, login, register, logout }), [user, token, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
