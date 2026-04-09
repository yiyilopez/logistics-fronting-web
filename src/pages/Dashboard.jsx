import { useState, useEffect } from 'react'
import styles from './Dashboard.module.css'

export default function Dashboard({ user, onLogout, loading, error }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className={styles.dashboardContainer}>
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <h1 className={styles.navTitle}>Logística</h1>
          <button onClick={onLogout} className={styles.logoutButton}>
            Cerrar Sesión
          </button>
        </div>
      </nav>

      <main className={styles.mainContent}>
        <div className={styles.welcomeCard}>
          <h2 className={styles.greeting}>
            ¡Bienvenido! 
          </h2>

          {error ? (
            <div className={styles.errorBox}>
              <p>Error cargando datos: {error}</p>
            </div>
          ) : loading ? (
            <div className={styles.loadingBox}>
              <div className={styles.spinner}></div>
              <p>Cargando información...</p>
            </div>
          ) : user ? (
            <div className={styles.userInfo}>
              <div className={styles.infoGrid}>
                <div className={styles.infoCard}>
                  <span className={styles.label}>Email</span>
                  <span className={styles.value}>{user.email}</span>
                </div>

                <div className={styles.infoCard}>
                  <span className={styles.label}>Rol</span>
                  <span className={`${styles.value} ${styles.badge}`}>
                    {user.role || 'N/A'}
                  </span>
                </div>

                <div className={styles.infoCard}>
                  <span className={styles.label}>ID Usuario</span>
                  <span className={styles.valueSmall}>{user.id}</span>
                </div>

                <div className={styles.infoCard}>
                  <span className={styles.label}>Sede Asignada</span>
                  <span className={styles.value}>
                    {user.codigoSedeAsignada || 'No asignada'}
                  </span>
                </div>
              </div>

              <div className={styles.actionsCard}>
                <h3>Acciones Disponibles</h3>
                <div className={styles.actionsList}>
                  <button className={styles.actionButton} disabled>
                    📦 Ver Envíos (Próximamente)
                  </button>
                  <button className={styles.actionButton} disabled>
                    📊 Reportes (Próximamente)
                  </button>
                  <button className={styles.actionButton} disabled>
                    ⚙️ Configuración (Próximamente)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.emptyBox}>
              <p>No hay información del usuario disponible</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
