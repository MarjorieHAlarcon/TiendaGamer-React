import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthContext from '../contexts/AuthContext'
import { BrowserRouter } from "react-router-dom";


export default function Register(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { register } = useContext(AuthContext)
  const nav = useNavigate()

  const handleSubmit = e => {
    e.preventDefault()
    const res = register({ email, password })
    if (!res.ok) return setError(res.message)
    nav('/login')
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Registro</h2>
      {error && <p className="error">{error}</p>}
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Contraseña" />
      <button type="submit">Crear cuenta</button>
    </form>
  )
}
