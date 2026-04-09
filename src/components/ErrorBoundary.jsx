import styles from './ErrorBoundary.module.css'
import { useState } from 'react'

/**
 * Componente ErrorBoundary para capturar errores en la app
 */
export default function ErrorBoundary({ children }) {
  const [hasError, setHasError] = useState(false)

  window.addEventListener('error', (event) => {
    console.error('Error capturado:', event.error)
    setHasError(true)
  })

  if (hasError) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorCard}>
          <h1 className={styles.title}>⚠️ Algo Salió Mal</h1>
          <p className={styles.message}>
            Ha ocurrido un error inesperado. Por favor, recarga la página.
          </p>
          <button
            onClick={() => window.location.reload()}
            className={styles.reloadButton}
          >
            Recargar Página
          </button>
        </div>
      </div>
    )
  }

  return children
}
