import { createContext, useContext, useState } from 'react'
import { api } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('blog_user')) } catch { return null }
  })

  const login = async (email, password) => {
    const data = await api.auth.login({ email, password })
    localStorage.setItem('blog_token', data.token)
    localStorage.setItem('blog_user',  JSON.stringify(data.user))
    setUser(data.user)
    return data
  }

  const register = async (email, password, name) => {
    const data = await api.auth.register({ email, password, name })
    localStorage.setItem('blog_token', data.token)
    localStorage.setItem('blog_user',  JSON.stringify(data.user))
    setUser(data.user)
    return data
  }

  const logout = () => {
    localStorage.removeItem('blog_token')
    localStorage.removeItem('blog_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
