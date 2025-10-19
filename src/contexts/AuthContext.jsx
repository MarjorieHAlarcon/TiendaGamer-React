import React, { createContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tg_user')) } catch { return null }
  })

  useEffect(() => { localStorage.setItem('tg_user', JSON.stringify(user)) }, [user])

  const login = ({ email, password }) => {
    if (!email || !password) return { ok: false, message: 'Faltan datos' }
    const stored = JSON.parse(localStorage.getItem('tg_users') || '[]')
    const found = stored.find(u => u.email === email && u.password === password)
    if (!found) return { ok: false, message: 'Credenciales incorrectas' }
    setUser({ email })
    return { ok: true }
  }

  const register = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem('tg_users') || '[]')
    if (users.some(u => u.email === email)) return { ok: false, message: 'Usuario ya existe' }
    users.push({ email, password })
    localStorage.setItem('tg_users', JSON.stringify(users))
    return { ok: true }
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
