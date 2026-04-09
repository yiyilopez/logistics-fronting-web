import { useCallback } from 'react'
import { authService } from '../services/authService'

/**
 * Hook personalizado para manejo de autenticación
 * Proporciona métodos comunes de auth y estado
 */
export function useAuth() {
  const isAuthenticated = useCallback(() => {
    return authService.isAuthenticated()
  }, [])

  const getToken = useCallback(() => {
    return authService.getAccessToken()
  }, [])

  const logout = useCallback(() => {
    authService.logout()
  }, [])

  return {
    isAuthenticated,
    getToken,
    logout,
  }
}
