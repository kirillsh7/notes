import { createContext, useContext, useState, useEffect } from 'react'
import type { AuthContext, User } from '../types/auth'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext<AuthContext | undefined>(undefined)

export const useAuth = (): AuthContext => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within a AuthProvider')
  return context
}

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User>(null)
  const navigate = useNavigate()
  useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) {
      setUser(user)
      navigate('/')
    }
  }, [])
  const login = (payload: string) => {
    localStorage.setItem('user', payload)
    setUser(payload)
  }
  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export default AuthProvider
