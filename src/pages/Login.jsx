import styles from './Login.module.css'

export default function Login({ onLoginSuccess, error, loading }) {
  const handleSubmit = async (e) => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value
    onLoginSuccess(email, password)
  }

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <h1 className={styles.title}>Logística</h1>
        <p className={styles.subtitle}>Sistema de Autenticación</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              disabled={loading}
              placeholder="tu@email.com"
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password" className={styles.label}>
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              disabled={loading}
              placeholder="••••••••"
              className={styles.input}
            />
          </div>

          {error && <div className={styles.error}>❌ {error}</div>}

          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className={styles.footer}>
          <p>Aplicación de prueba | v0.0.1</p>
        </div>
      </div>
    </div>
  )
}
