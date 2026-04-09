# DOCUMENTACION COMPLETA - LOGISTICA FRONTEND

## INDICE

1. INICIO RAPIDO
2. INSTALACION Y SETUP
3. ESTRUCTURA DEL PROYECTO
4. COMPONENTES Y SERVICIOS
5. DESARROLLO
6. DEPLOYMENT
7. COMANDOS UTILES
8. TROUBLESHOOTING
9. ARQUITECTURA TECNICA
10. CHECKLIST FINAL

---

## 1. INICIO RAPIDO

### En 3 pasos:

1. Instalar
```bash
cd logistica-frontingweb
npm install
```

2. Configurar
```bash
echo "VITE_API_URL=http://localhost:8080" > .env.local
```

3. Iniciar
```bash
npm run dev
```

Abre http://localhost:3000

---

## 2. INSTALACION Y SETUP

### Requisitos previos
- Node.js 18+ (verificar con: node --version)
- npm 9+ (verificar con: npm --version)
- Backend logistica-auth ejecutando en puerto 8080

### Instalacion paso a paso

1. Navegar a la carpeta
```bash
cd /Users/yiyi/logistica20261/logistica-frontingweb
```

2. Instalar dependencias
```bash
npm install
```

3. Crear archivo .env.local
```bash
cat > .env.local << EOF
VITE_API_URL=http://localhost:8080
EOF
```

O manualmente:
- Crear archivo .env.local en la raiz del proyecto
- Agregar: VITE_API_URL=http://localhost:8080

4. Verificar instalacion
```bash
npm run build
```

Should output: "dist/" folder without errors

### Versiones instaladas
- React: 18.3.1
- Vite: 5.2.0
- Node: 18+ (recomendado)

---

## 3. ESTRUCTURA DEL PROYECTO

### Carpetas principales

```
logistica-frontingweb/
├── src/
│   ├── main.jsx              Punto de entrada
│   ├── App.jsx               Componente raiz
│   ├── index.css             Estilos globales
│   │
│   ├── pages/
│   │   ├── Login.jsx         Pagina de login
│   │   ├── Login.module.css
│   │   ├── Dashboard.jsx     Dashboard principal
│   │   └── Dashboard.module.css
│   │
│   ├── services/
│   │   ├── api.js            Llamadas HTTP genericas
│   │   └── authService.js    Logica de autenticacion
│   │
│   ├── components/
│   │   ├── Spinner.jsx       Componente de carga
│   │   ├── Spinner.module.css
│   │   ├── ErrorBoundary.jsx Captura de errores
│   │   └── ErrorBoundary.module.css
│   │
│   ├── hooks/
│   │   └── useAuth.js        Hook personalizado
│   │
│   ├── utils/
│   │   └── helpers.js        Funciones auxiliares
│   │
│   └── constants/
│       └── config.js         Configuraciones
│
├── index.html                HTML principal
├── vite.config.js            Configuracion Vite
├── package.json              Dependencias
├── .env.example              Template variables
├── .gitignore                Archivos a ignorar
├── .eslintrc.json            Reglas linting
├── .prettierrc                Formato de codigo
└── DOCUMENTACION.md          Este archivo
```

### Estadisticas

- Total archivos: 36+
- Archivos de codigo: ~20
- Archivos de configuracion: ~9
- Lineas de codigo: ~1500
- Build size: ~50KB (gzip)

---

## 4. COMPONENTES Y SERVICIOS

### Pages disponibles

#### Login (src/pages/Login.jsx)
- Formulario de autenticacion
- Validacion de email y password
- Manejo de estados de carga
- Mostrar mensajes de error
- Componente controlado

Props:
- onLoginSuccess: Function(email, password)
- error: String mensaje de error
- loading: Boolean estado de carga

#### Dashboard (src/pages/Dashboard.jsx)
- Muestra informacion del usuario
- Grid responsive de datos
- Boton de logout
- Acciones disponibles (preparadas para expandir)
- Navbar con titulo de aplicacion

Props:
- user: Object con {id, email, role, codigoSedeAsignada}
- onLogout: Function para cerrar sesion
- loading: Boolean
- error: String

### Componentes reutilizables

#### Spinner (src/components/Spinner.jsx)
Componente de carga con animacion

Uso:
```jsx
<Spinner message="Cargando..." size="medium" />
```

Props:
- message: String mensaje opcional
- size: 'small' | 'medium' | 'large'

#### ErrorBoundary (src/components/ErrorBoundary.jsx)
Captura errores globales de la aplicacion

Uso:
```jsx
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### Servicios disponibles

#### authService (src/services/authService.js)

```javascript
import { authService } from './services/authService'

authService.login(email, password)        // Autenticar usuario
authService.getMe()                       // Obtener usuario actual
authService.refreshToken()                // Refrescar tokens
authService.logout()                      // Cerrar sesion
authService.isAuthenticated()             // Boolean de autenticacion
authService.getAccessToken()              // Obtener token
```

Caracteristicas:
- Almacenamiento automatico de tokens en localStorage
- Manejo de refresh token
- Validacion de sesion
- Limpieza de datos al logout

#### API Service (src/services/api.js)

```javascript
import { apiCall } from './services/api'

// GET
const data = await apiCall('/api/endpoint', { method: 'GET' })

// POST
const result = await apiCall('/api/endpoint', {
  method: 'POST',
  body: JSON.stringify({ key: 'value' })
})

// PUT
const updated = await apiCall('/api/endpoint', {
  method: 'PUT',
  body: JSON.stringify({ key: 'value' })
})
```

Caracteristicas:
- Token inyectado automaticamente en headers
- Manejo automatico de 401 (sesion expirada)
- Try-catch para manejo de errores
- Headers configurables
- Redireccion automatica a login si expira

### Hooks personalizados

#### useAuth (src/hooks/useAuth.js)

```javascript
import { useAuth } from './hooks/useAuth'

function MiComponente() {
  const { isAuthenticated, getToken, logout } = useAuth()
  
  if (!isAuthenticated()) return null
  
  const token = getToken()
  // ... usar
}
```

Metodos disponibles:
- isAuthenticated(): boolean
- getToken(): string | null
- logout(): void

### Utilidades

#### helpers.js - tokenUtils

```javascript
import { tokenUtils } from './utils/helpers'

tokenUtils.getTimeUntilExpiry()      // Tiempo restante en ms
tokenUtils.isAboutToExpire()         // Boolean si expira en < 2min
tokenUtils.isExpired()               // Boolean si ya expiro
tokenUtils.getReadableExpiry()       // String legible "5m 30s"
```

#### helpers.js - validationUtils

```javascript
import { validationUtils } from './utils/helpers'

validationUtils.isValidEmail(email)           // Validar email
validationUtils.isStrongPassword(password)    // Validar password
validationUtils.trimInput(input)              // Limpiar espacios
```

#### helpers.js - stringUtils

```javascript
import { stringUtils } from './utils/helpers'

stringUtils.capitalize(str)          // "hola" -> "Hola"
stringUtils.truncate(str, 50)        // Truncar string
stringUtils.maskEmail(email)         // "u***@example.com"
```

---

## 5. DESARROLLO

### Best Practices

#### Crear un nuevo componente

1. Crear archivo src/components/MiComponente.jsx
2. Crear src/components/MiComponente.module.css
3. Estructura basica:

```jsx
import styles from './MiComponente.module.css'

export default function MiComponente({ props }) {
  return (
    <div className={styles.container}>
      {/* contenido */}
    </div>
  )
}
```

#### Consumir un nuevo API endpoint

1. Agregar metodo en src/services/miServicio.js

```javascript
import { apiCall } from './api'

export async function obtenerDatos() {
  return await apiCall('/api/datos', { method: 'GET' })
}
```

2. Usar en componentes:

```jsx
const { data, error, loading } = useFetch('/api/datos')
```

O directamente:

```jsx
const datos = await obtenerDatos()
```

#### Agregar una nueva pagina

1. Crear src/pages/MiPagina.jsx con su .module.css
2. Importar en App.jsx
3. Agregar logica de renderizado condicional

```jsx
if (!isAuthenticated) {
  return <Login ... />
}

// return <MiPagina ... />
```

#### Hook personalizado para fetching

```javascript
import { useState, useEffect } from 'react'
import { apiCall } from '../services/api'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const fetchData = async () => {
      try {
        const result = await apiCall(url)
        if (mounted) setData(result)
      } catch (err) {
        if (mounted) setError(err.message)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchData()
    return () => { mounted = false }
  }, [url])

  return { data, error, loading }
}
```

#### Validacion de formularios

```jsx
const [errors, setErrors] = useState({})

const validateForm = () => {
  const newErrors = {}
  
  if (!formData.email.includes('@')) {
    newErrors.email = 'Email invalido'
  }
  
  if (formData.password.length < 6) {
    newErrors.password = 'Minimo 6 caracteres'
  }
  
  setErrors(newErrors)
  return Object.keys(newErrors).length === 0
}

const handleSubmit = (e) => {
  e.preventDefault()
  if (validateForm()) {
    onSubmit(formData)
  }
}
```

### Patrones de codigo

#### Context API para estado global

```jsx
// src/context/AuthContext.jsx
import { createContext, useState } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

// Usar en componentes
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function MiComponente() {
  const { user } = useContext(AuthContext)
  return <div>{user?.email}</div>
}
```

#### Optimizacion de re-renders

```jsx
import { memo, useCallback } from 'react'

export const UserCard = memo(function UserCard({ user, onSelect }) {
  const handleClick = useCallback(() => {
    onSelect(user.id)
  }, [user.id, onSelect])
  
  return <div onClick={handleClick}>{user.name}</div>
})
```

### Convenciones de codigo

#### Nombrado de archivos
- Componentes: PascalCase (Login.jsx, Dashboard.jsx)
- Servicios: camelCase (authService.js, api.js)
- Estilos: MiComponente.module.css
- Utils: camelCase (helpers.js, config.js)

#### Nombrado de clases CSS
- Contenedor principal: container
- Subsecciones: container__header
- Variantes: button--primary
- Estados: button:hover

#### Git commits
- feat: nueva funcionalidad
- fix: correccion de bug
- refactor: cambio sin alterar funcionalidad
- style: cambios de formato
- docs: cambios de documentacion

---

## 6. DEPLOYMENT

### Vercel (recomendado)

1. Crear cuenta en https://vercel.com
2. Conectar GitHub
3. Importar proyecto

```bash
vercel login
vercel
```

4. Configurar variables de entorno en Vercel dashboard
5. Auto-deploy en cada push

### GitHub Pages

1. Configurar vite.config.js con base:

```javascript
export default {
  base: '/logistica-frontingweb/',
  // ... resto
}
```

2. Crear .github/workflows/deploy.yml

3. Push y auto-deploy automatico

### Docker

Crear Dockerfile:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Buildear:

```bash
docker build -t logistica-frontend .
docker run -p 80:80 logistica-frontend
```

### Servidor tradicional (Nginx)

1. Build local

```bash
npm run build
```

2. Copiar contenido de dist/ a servidor

3. Configurar Nginx:

```nginx
server {
  listen 80;
  server_name logistica-app.com;
  root /var/www/logistica-frontend;
  
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

4. HTTPS con Let's Encrypt

```bash
certbot --nginx -d logistica-app.com
```

### Variables de entorno por plataforma

Vercel:
- Dashboard > Settings > Environment Variables
- VITE_API_URL=https://api-production.com

GitHub Pages:
- Secrets > New repository secret
- O configurar en workflow

Docker:
- Pasar como -e VITE_API_URL=...
- O en docker-compose.yml

---

## 7. COMANDOS UTILES

### Desarrollo

```bash
npm run dev              # Iniciar servidor desarrollo
npm run dev -- --port 5000  # Puerto personalizado

npm run build            # Generar build produccion
npm run preview          # Preview local de build

npm run lint             # Verificar codigo
npm lint --fix           # Arreglar problemas auto
```

### Manejo de dependencias

```bash
npm list                 # Ver versiones instaladas
npm update               # Actualizar dependencias
npm install nombre-paquete      # Nueva dependencia
npm uninstall nombre-paquete    # Remover dependencia
npm cache clean --force  # Limpiar cache
```

### Git

```bash
git status               # Ver estado
git add .                # Agregar cambios
git commit -m "mensaje"  # Commit
git push                 # Push

git checkout -b feature/nombre    # Nueva rama
git checkout main                 # Cambiar rama
git merge feature/nombre           # Mergear rama
```

### Debugging

```bash
# Chrome DevTools
F12                      # Abrir DevTools
F12 > Console           # Ver logs
F12 > Network           # Ver requests
F12 > Application       # Ver localStorage

# Terminal
npm run build            # Ver errores de build
npm run lint             # Ver errores de codigo
```

---

## 8. TROUBLESHOOTING

### npm install falla

Solucion:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Puerto 3000 en uso

Solucion:
```bash
npm run dev -- --port 5000
```

O matar el proceso:
```bash
# macOS/Linux
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### API no conecta (CORS error)

Verificar:
1. URL en .env.local es correcta
2. Backend esta corriendo
3. Backend tiene CORS configurado

Backend Spring Security (logistica-auth):

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
  @Override
  public void addCorsMappings(CorsRegistry registry) {
    registry.addMapping("/api/**")
      .allowedOrigins("http://localhost:3000")
      .allowedMethods("GET", "POST", "PUT", "DELETE")
      .allowCredentials(true)
      .maxAge(3600);
  }
}
```

### Pagina en blanco

Verificar:
1. Consola del navegador (F12) para errores
2. Network tab para ver si hay errores HTTP
3. HTML en index.html existe y tiene <div id="root">

### Token no se guarda

Verificar:
1. DevTools > Application > Local Storage
2. Debe ver: accessToken, refreshToken, tokenExpiry
3. Revisar errores en console (F12)

### Error "Cannot find module"

Solucion:
```bash
rm -rf node_modules
npm install
npm run build
```

### Build falla

Verificar:
```bash
npm run build
```

Revisar errores en terminal. Comun:
- Archivos no existen
- Importes incorrectos
- Errores de sintaxis

---

## 9. ARQUITECTURA TECNICA

### Stack

Frontend: React 18
Build: Vite 5
Styling: CSS Modules
HTTP: Fetch API
State: React Hooks
Runtime: Node 18+
Package Manager: npm

### Flujo de autenticacion

1. Usuario abre app
   -> Verificar si hay token en localStorage
   -> Si hay: cargar datos usuario
   -> Si no: mostrar Login

2. Usuario hace login
   -> POST /api/auth/login (email, password)
   -> Recibir tokens
   -> Guardar en localStorage
   -> GET /api/auth/me
   -> Mostrar Dashboard

3. Usuario autenticado
   -> Todos requests incluyen: Authorization: Bearer {token}
   -> Si 401: limpiar tokens, ir a Login
   -> Si 200: mostrar datos

4. Usuario hace logout
   -> Limpiar localStorage
   -> Ir a Login

### Endpoints consumidos

POST /api/auth/login
- Request: { email, password }
- Response: { accessToken, refreshToken, tokenType, expiresIn }
- Usa: authService.login()

GET /api/auth/me
- Headers: Authorization: Bearer {token}
- Response: { id, email, role, codigoSedeAsignada }
- Usa: authService.getMe()

POST /api/auth/refresh
- Request: { refreshToken }
- Response: { accessToken, refreshToken, tokenType, expiresIn }
- Usa: authService.refreshToken()

### Sistema de estilos

#### Colores principales
Primary: #667eea -> #764ba2 (gradiente)
Error: #ff6b6b
Background: #f5f6fa
Text Dark: #333
Text Light: #888

#### Responsive breakpoints
Desktop: >1024px (4 columnas)
Tablet: 768-1024px (2 columnas)
Mobile: <768px (1 columna)

#### CSS Modules
Cada pagina/componente tiene su .module.css
Los estilos no se contaminan entre archivos
Facilita mantenimiento y cambios

### Directorio de archivos

src/
├── pages/       Pantallas principales
├── services/    Logica de API
├── components/  Componentes reutilizables
├── hooks/       React hooks
├── utils/       Funciones auxiliares
└── constants/   Configuraciones

---

## 10. CHECKLIST FINAL

### Setup inicial
[ ] Node 18+ instalado
[ ] npm install completado sin errores
[ ] .env.local configurado con VITE_API_URL
[ ] Backend logistica-auth corriendo en puerto 8080

### Testing basico
[ ] npm run dev inicia sin errores
[ ] Aplicacion abre en http://localhost:3000
[ ] Pagina de login carga correctamente
[ ] Login funciona con credenciales validas
[ ] Dashboard muestra datos del usuario
[ ] Logout limpia sesion y vuelve a Login
[ ] Token guardado en localStorage

### Build y deploy
[ ] npm run build genera carpeta dist/ sin errores
[ ] npm run preview funciona correctamente
[ ] Tamaño build es ~50KB gzip

### Codigo y estructura
[ ] Componentes modulares creados
[ ] Servicios separados
[ ] Estilos en CSS Modules
[ ] Sin dependencias innecesarias
[ ] Codigo comentado en partes clave

### Documentacion
[ ] README.md entendido
[ ] ARQUITECTURA.md revisado
[ ] DEVELOPMENT.md consultado para nuevas features
[ ] DEPLOYMENT.md revisado antes de produccion

---

## REFERENCIAS RAPIDAS

### Puerto de desarrollo
3000 (por defecto, cambiar con --port)

### URL backend
http://localhost:8080 (configurable en .env.local)

### URL produccion
Depende de donde depliegues (Vercel, GitHub Pages, tu servidor)

### Versiones Node/npm
Node: 18+
npm: 9+

### Tamaño esperado
Build: ~50KB gzip
Codigo: ~530KB sin bundlear
Documentacion: ~1.5MB

### Dependencias
React: 18.3.1
ReactDOM: 18.3.1
Vite: 5.2.0

### DevDependencies
@vitejs/plugin-react: 4.3.0
ESLint: 8.57.0
Prettier: 3.2.5

---

Este es la documentacion completa consolidada. Para detalles especificos de cada area, consulta los archivos individuales originales.

Ultima actualizacion: Abril 2026
Version: 0.0.1
Estado: Completado
