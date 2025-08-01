# 🏪 Lokal'O - Conectando Comercio Local

Plataforma digital para conectar compradores con vendedores locales, tanto informales (tianguis, mercados, ambulantes) como formales (tiendas, farmacias, abarrotes).

## 🎨 Diseño Visual

### Paleta de Colores
- **Verde Lokal'O**: `#22c55e` (Principal)
- **Naranja**: `#f97316` (Secundario)
- **Blanco**: `#ffffff`
- **Gris Claro**: `#f9fafb`

### Tipografías
- **Inter**: Fuente principal
- **Poppins**: Títulos
- **Lato**: Texto secundario

## 📱 Pantallas del Wireframe

### 🏠 Pantalla de Inicio
- **URL**: `/`
- **Función**: Landing page principal
- **Elementos**:
  - Logo y eslogan de Lokal'O
  - Botón "Explorar Productos"
  - Botón "Ingresar como Vendedor"
  - Sección "¿Cómo funciona?"

### 🔍 Pantalla de Búsqueda
- **URL**: `/search`
- **Función**: Buscar productos por categoría
- **Elementos**:
  - Barra de búsqueda
  - Categorías con íconos (comida, ropa, abarrotes, farmacia, otros)
  - Filtros por distancia y calificación
  - Lista de productos encontrados
  - **Nuevo**: Vista de mapa con rutas de navegación

### 📦 Vista de Producto
- **URL**: `/product/[id]`
- **Función**: Detalles completos del producto
- **Elementos**:
  - Imagen del producto
  - Descripción detallada
  - Información del vendedor
  - Botón "Contactar por WhatsApp"
  - Precio, calificación y ubicación

### 👤 Perfil de Vendedor Informal
- **URL**: `/vendor/[name]`
- **Función**: Panel para vendedores informales
- **Elementos**:
  - Lista de productos con stock
  - Historial básico de ventas
  - Módulo de "Comisión pendiente"
  - Botón de pago de comisión

### 🏢 Perfil de Vendedor Formal
- **URL**: `/vendor/formal/[name]`
- **Función**: Panel avanzado para vendedores formales
- **Elementos**:
  - Estadísticas avanzadas
  - Exportación de reportes
  - Gestión de publicidad
  - Análisis de conversión

### ⚙️ Panel de Administración
- **URL**: `/admin`
- **Función**: Vista web para administradores
- **Elementos**:
  - Gestión de usuarios
  - Productos reportados
  - Control de deudas
  - Métricas del sistema

## 🗺️ Funcionalidades de Mapas

### Búsqueda con Mapas
- **Búsqueda por producto**: Los usuarios pueden buscar productos específicos (ej: "ropa de mujer")
- **Visualización en mapa**: Los vendedores aparecen como marcadores en el mapa
- **Rutas de navegación**: Cálculo automático de rutas desde la ubicación del usuario
- **Información detallada**: Ventanas emergentes con información del vendedor

### Registro de Vendedores
- **Selección de ubicación**: Los vendedores pueden seleccionar su ubicación en el mapa
- **Geocodificación**: Conversión automática de coordenadas a direcciones
- **Ubicación actual**: Opción para usar la ubicación GPS del dispositivo

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React.js**: Framework principal
- **Next.js**: Framework sobre React para PWA y SEO
- **Tailwind CSS**: Estilizado rápido y responsive
- **React Icons**: Íconos listos para usar
- **@react-google-maps/api**: Integración con Google Maps

### Backend (Recomendado)
- **Firebase**: Para MVP ágil
  - **Firestore**: Base de datos NoSQL
  - **Firebase Auth**: Autenticación
  - **Cloud Functions**: Backend serverless
  - **Firebase Storage**: Almacenamiento de imágenes
  - **Firebase Hosting**: Hosting
  - **Cloud Messaging**: Notificaciones push

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm o yarn
- Cuenta de Google Cloud Platform (para APIs de Google Maps)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd lokal-o-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp env.example .env.local
```

4. **Configurar Google Maps API**

Para que las funcionalidades de mapas funcionen correctamente, necesitas configurar las APIs de Google Maps:

#### Paso 1: Crear proyecto en Google Cloud Console
1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita las siguientes APIs:
   - **Maps JavaScript API**
   - **Places API**
   - **Geocoding API**
   - **Directions API**

#### Paso 2: Crear credenciales
1. Ve a "APIs & Services" > "Credentials"
2. Haz clic en "Create Credentials" > "API Key"
3. Copia la API key generada

#### Paso 3: Configurar la API key
1. Edita el archivo `.env.local`
2. Reemplaza `your_google_maps_api_key_here` con tu API key real:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_api_key_aqui
```

#### Paso 4: Restringir la API key (Recomendado)
1. En Google Cloud Console, ve a "APIs & Services" > "Credentials"
2. Haz clic en tu API key
3. En "Application restrictions", selecciona "HTTP referrers"
4. Agrega los dominios donde se usará la app:
   - `localhost:3000/*` (para desarrollo)
   - `tu-dominio.com/*` (para producción)

5. **Ejecutar el servidor de desarrollo**
```bash
npm run dev
```

6. **Abrir en el navegador**
```
http://localhost:3000
```

## 🔧 Configuración de APIs

### Google Maps API
La aplicación utiliza las siguientes APIs de Google Maps:

- **Maps JavaScript API**: Para mostrar mapas interactivos
- **Places API**: Para búsqueda de lugares y autocompletado
- **Geocoding API**: Para convertir coordenadas a direcciones
- **Directions API**: Para calcular rutas de navegación

### Firebase (Opcional para MVP)
Si planeas usar Firebase como backend:

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
2. Obtén las credenciales de configuración
3. Agrega las variables de entorno en `.env.local`:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_proyecto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id
```

## 📱 Funcionalidades Implementadas

### ✅ Completadas
- [x] Diseño responsive (mobile-first)
- [x] Dark mode toggle
- [x] Loading states y skeletons
- [x] Error boundaries
- [x] Integración con Google Maps
- [x] Búsqueda de productos con vista de mapa
- [x] Cálculo de rutas de navegación
- [x] Selección de ubicación para vendedores
- [x] Geocodificación de direcciones
- [x] Marcadores personalizados en el mapa
- [x] Ventanas de información de vendedores
- [x] Contacto directo por WhatsApp

### 🚧 En Desarrollo
- [ ] Autenticación de usuarios
- [ ] Base de datos de productos
- [ ] Sistema de calificaciones
- [ ] Notificaciones push
- [ ] PWA (Progressive Web App)
- [ ] Panel de administración completo

## 🎯 Características Destacadas

### UX/UI Mejorada
- **Loading States**: Spinners y skeletons para mejor experiencia
- **Error Boundaries**: Manejo elegante de errores
- **Responsive Design**: Optimizado para móvil, tablet y desktop
- **Dark Mode**: Tema oscuro opcional
- **Animaciones**: Transiciones suaves y feedback visual

### Funcionalidades de Mapas
- **Búsqueda Inteligente**: Filtrado por categoría y ubicación
- **Rutas en Tiempo Real**: Cálculo de rutas optimizadas
- **Geolocalización**: Detección automática de ubicación
- **Marcadores Interactivos**: Información detallada de vendedores
- **Navegación Integrada**: Enlaces directos a Google Maps

## 🐛 Solución de Problemas

### Error de Google Maps
Si ves un error "Error al cargar el mapa":
1. Verifica que la API key esté configurada correctamente
2. Asegúrate de que las APIs estén habilitadas en Google Cloud Console
3. Revisa que las restricciones de la API key permitan tu dominio

### Problemas de Geolocalización
Si la ubicación actual no funciona:
1. Verifica que el navegador tenga permisos de ubicación
2. Asegúrate de estar usando HTTPS en producción
3. Revisa la consola del navegador para errores específicos

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Contacto

Para preguntas o soporte, contacta al equipo de desarrollo.

---

**Lokal'O** - Conectando el comercio local de manera digital 🏪✨ #   L o k a l - O  
 