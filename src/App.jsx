import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { authService } from './services/authService'

export default function App() {
  // Estados del aplicativo
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Verificar autenticación al cargar la app
  useEffect(() => {
    if (authService.isAuthenticated()) {
      loadUserData()
    }
  }, [])

  /**
   * Cargar los datos del usuario autenticado
   */
  const loadUserData = async () => {
    try {
      setLoading(true)
      setError('')
      const userData = await authService.getMe()
      setUser(userData)
      setIsAuthenticated(true)
    } catch (err) {
      setError(err.message || 'Error al cargar los datos del usuario')
      setIsAuthenticated(false)
      authService.logout()
    } finally {
      setLoading(false)
    }
  }

  /**
   * Manejar login
   */
  const handleLogin = async (email, password) => {
    try {
      setLoading(true)
      setError('')
      
      // 1. Login
      await authService.login(email, password)
      
      // 2. Cargar datos del usuario
      const userData = await authService.getMe()
      setUser(userData)
      setIsAuthenticated(true)
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión')
      setIsAuthenticated(false)
      authService.logout()
    } finally {
      setLoading(false)
    }
  }

  /**
   * Manejar logout
   */
  const handleLogout = () => {
    authService.logout()
    setUser(null)
    setIsAuthenticated(false)
    setError('')
  }

  // Renderizar Login o Dashboard según autenticación
  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLogin} error={error} loading={loading} />
  }

  return (
    <Dashboard
      user={user}
      onLogout={handleLogout}
      loading={loading}
      error={error}
    />
  )
}
