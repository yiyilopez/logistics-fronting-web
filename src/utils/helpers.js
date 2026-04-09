/**
 * Utilitarios para manejo de tokens y sesión
 */

export const tokenUtils = {
  /**
   * Calcular cuántos segundos quedan para que expire el token
   */
  getTimeUntilExpiry: () => {
    const expiry = localStorage.getItem('tokenExpiry')
    if (!expiry) return null
    
    const remaining = expiry - new Date().getTime()
    return Math.max(0, remaining)
  },

  /**
   * Verificar si el token está a punto de expirar (< 2 minutos)
   */
  isAboutToExpire: () => {
    const timeRemaining = tokenUtils.getTimeUntilExpiry()
    return timeRemaining && timeRemaining < 2 * 60 * 1000
  },

  /**
   * Verificar si el token ha expirado
   */
  isExpired: () => {
    const timeRemaining = tokenUtils.getTimeUntilExpiry()
    return timeRemaining === 0
  },

  /**
   * Obtener tiempo legible hasta expiración
   */
  getReadableExpiry: () => {
    const timeRemaining = tokenUtils.getTimeUntilExpiry()
    if (!timeRemaining) return 'Token no disponible'
    
    const minutes = Math.floor(timeRemaining / 60000)
    const seconds = Math.floor((timeRemaining % 60000) / 1000)
    
    if (minutes === 0) return `${seconds}s`
    return `${minutes}m ${seconds}s`
  },
}

/**
 * Utilitarios para validación
 */
export const validationUtils = {
  /**
   * Validar formato de email
   */
  isValidEmail: (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  },

  /**
   * Validar que la contraseña sea fuerte
   */
  isStrongPassword: (password) => {
    // Mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)
  },

  /**
   * Limpiar espacios en blanco
   */
  trimInput: (input) => {
    return input.trim()
  },
}

/**
 * Utilitarios para strings
 */
export const stringUtils = {
  /**
   * Capitalizar primera letra
   */
  capitalize: (str) => {
    if (!str) return ''
    return str.charAt(0).toUpperCase() + str.slice(1)
  },

  /**
   * Truncar string
   */
  truncate: (str, maxLength = 50) => {
    if (!str) return ''
    return str.length > maxLength ? str.slice(0, maxLength) + '...' : str
  },

  /**
   * Ocultar email parcialmente
   */
  maskEmail: (email) => {
    const [local, domain] = email.split('@')
    return `${local.charAt(0)}***@${domain}`
  },
}
