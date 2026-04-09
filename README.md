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

---



## 6. ARQUITECTURA TECNICA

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
   -> Verificar si hay token 
   -> Si hay: cargar datos usuario
   -> Si no: mostrar Login

2. Usuario hace login
   -> POST /api/auth/login (email, password)
   -> Recibir tokens
   -> Guardar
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



### Directorio de archivos

src/
├── pages/       Pantallas principales
├── services/    Logica de API
├── components/  Componentes reutilizables
├── hooks/       React hooks
├── utils/       Funciones auxiliares
└── constants/   Configuraciones



Ultima actualizacion: Abril 2026
Version: 0.0.1
Estado: Completado
