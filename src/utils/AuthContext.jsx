import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('spms_user')
    if (stored) setUser(JSON.parse(stored))
    setLoading(false)
  }, [])

  async function login(email, password) {
    const { data } = await api.get('/users', { params: { email } })
    const match = data.find((u) => u.password === password)
    if (!match) throw new Error('Invalid email or password')
    const { password: _pw, ...safeUser } = match
    localStorage.setItem('spms_user', JSON.stringify(safeUser))
    setUser(safeUser)
    return safeUser
  }

  function logout() {
    localStorage.removeItem('spms_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
