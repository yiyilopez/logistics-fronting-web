import styles from './Spinner.module.css'

/**
 * Componente Spinner reutilizable para estados de carga
 * @param {string} message - Mensaje opcional a mostrar
 * @param {string} size - Tamaño: 'small', 'medium', 'large'
 */
export default function Spinner({ message = 'Cargando...', size = 'medium' }) {
  return (
    <div className={`${styles.spinnerContainer} ${styles[size]}`}>
      <div className={styles.spinner}></div>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  )
}
