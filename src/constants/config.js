/**
 * Constantes y configuraciones de la aplicación
 */

export const CONFIG = {
  // URLs de la API
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8080',

  // Endpoints
  ENDPOINTS: {
    LOGIN: '/api/auth/login',
    REFRESH: '/api/auth/refresh',
    ME: '/api/auth/me',
  },

  // Claves de localStorage
  STORAGE_KEYS: {
    ACCESS_TOKEN: 'accessToken',
    REFRESH_TOKEN: 'refreshToken',
    TOKEN_EXPIRY: 'tokenExpiry',
  },

  // Tiempos
  TOKEN_REFRESH_INTERVAL: 5 * 60 * 1000, // 5 minutos
  REQUEST_TIMEOUT: 10000, // 10 segundos
}

/**
 * Mensajes de error comunes
 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de conexión. Verifica tu internet.',
  INVALID_CREDENTIALS: 'Email o contraseña incorrectos.',
  SESSION_EXPIRED: 'Tu sesión ha expirado. Por favor, inicia sesión de nuevo.',
  SERVER_ERROR: 'Error del servidor. Intenta más tarde.',
  UNKNOWN_ERROR: 'Algo salió mal. Por favor, intenta de nuevo.',
}

/**
 * Patrones de validación
 */
export const PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  STRONG_PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
}
