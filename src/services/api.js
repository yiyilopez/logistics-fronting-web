/**
 * Configuración de la API base
 * Ajusta la URL según tu entorno (local, producción, etc.)
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

/**
 * Realiza una petición HTTP con manejo de errores
 */
export async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  // Agregar token de autenticación si existe
  const token = localStorage.getItem('accessToken')
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    })

    // Si es 401, el token expiró o es inválido
    if (response.status === 401) {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      window.location.href = '/login'
      throw new Error('Sesión expirada. Por favor, inicia sesión de nuevo.')
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new Error(error.message || `Error ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    throw error
  }
}
