import { apiCall } from './api'

/**
 * Servicio de autenticación
 * Gestiona login, logout y persistencia de tokens
 */

export const authService = {
  /**
   * Login con credenciales
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise<Object>} - Respuesta con tokens
   */
  async login(email, password) {
    const response = await apiCall('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    if (response.accessToken) {
      localStorage.setItem('accessToken', response.accessToken)
      localStorage.setItem('refreshToken', response.refreshToken)
      localStorage.setItem('tokenExpiry', new Date().getTime() + response.expiresIn * 1000)
    }

    return response
  },

  /**
   * Obtener información del usuario autenticado
   * @returns {Promise<Object>} - Datos del usuario
   */
  async getMe() {
    return await apiCall('/api/auth/me', {
      method: 'GET',
    })
  },

  /**
   * Refrescar el token de acceso
   * @returns {Promise<Object>} - Nuevos tokens
   */
  async refreshToken() {
    const refreshToken = localStorage.getItem('refreshToken')
    if (!refreshToken) {
      throw new Error('No refresh token available')
    }

    const response = await apiCall('/api/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    })

    if (response.accessToken) {
      localStorage.setItem('accessToken', response.accessToken)
      localStorage.setItem('refreshToken', response.refreshToken)
      localStorage.setItem('tokenExpiry', new Date().getTime() + response.expiresIn * 1000)
    }

    return response
  },

  /**
   * Cerrar sesión
   */
  logout() {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('tokenExpiry')
  },

  /**
   * Verificar si el usuario está autenticado
   * @returns {boolean}
   */
  isAuthenticated() {
    return !!localStorage.getItem('accessToken')
  },

  /**
   * Obtener el token de acceso
   * @returns {string|null}
   */
  getAccessToken() {
    return localStorage.getItem('accessToken')
  },
}
