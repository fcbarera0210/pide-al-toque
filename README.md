# Pide al Toque 🍔

Sistema de pedidos online para locales comerciales con integración a WhatsApp. Permite a los clientes ver productos, agregarlos al carrito y enviar pedidos directamente por WhatsApp.

## ✨ Características

### Panel Administrativo
- 🔐 **Autenticación segura** con sistema de login
- 🎫 **Sistema de invitaciones** para crear nuevos usuarios
- 👥 **Gestión de usuarios** (solo para admins)
- 📊 **Dashboard** con estadísticas del local
- ⚙️ **Configuración del local**: nombre, WhatsApp, métodos de pago, zona de entrega, horarios
- 📝 **Gestión de categorías**: CRUD completo con validación
- 🛍️ **Gestión de productos**: Nombre, descripción, precio, imagen, categoría, stock
- 📱 **Interfaz responsive** con menú hamburguesa en mobile

### Vista Cliente
- 🏪 **Catálogo de productos** agrupados por categoría
- 🛒 **Carrito de compras** funcional
- 📋 **Checkout** con formulario completo
- 📲 **Integración WhatsApp**: Envío automático de pedidos
- 🎨 **Tema dark/light** automático según dispositivo
- 📱 **Mobile-first** design

### PWA (Progressive Web App)
- 📲 **Instalable** en dispositivos móviles
- 🚀 **Offline-ready** con service worker
- ⚡ **Rápida** y optimizada

## 🚀 Tecnologías

- **Next.js 16** con App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **PostgreSQL** (Neon)
- **NextAuth.js** (custom implementation)
- **bcryptjs** para hash de contraseñas
- **pg** para conexión a base de datos

## 📋 Requisitos Previos

- Node.js 18 o superior
- npm o yarn
- Cuenta en Neon (PostgreSQL) o PostgreSQL local
- Cuenta en GitHub
- Cuenta en Vercel (para deployment)

## 🛠️ Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/fcbarera0210/pide-al-toque.git
cd pide-al-toque
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Base de datos
DATABASE_URL="postgresql://usuario:contraseña@host/database?sslmode=require"

# Next.js
NODE_ENV=development

# NextAuth (opcional)
NEXTAUTH_SECRET="tu-secret-key-aqui"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Crear usuario admin inicial

```bash
npm run db:seed
```

Esto crea un usuario admin con las siguientes credenciales:
- **Email**: admin@example.com
- **Password**: admin123

**⚠️ IMPORTANTE**: Cambia estas credenciales en producción.

### 5. Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📚 Estructura del Proyecto

```
pide-al-toque/
├── app/                      # App Router de Next.js
│   ├── (admin)/              # Rutas admin (requiere auth)
│   │   ├── dashboard/        # Dashboard principal
│   │   ├── productos/        # CRUD productos
│   │   ├── categorias/       # CRUD categorías
│   │   └── configuracion/    # Configuración del local
│   ├── (auth)/               # Rutas de autenticación
│   │   └── login/            # Login admin
│   ├── api/                  # API Routes
│   │   └── public/           # Endpoints públicos
│   ├── actions/              # Server Actions
│   ├── cart/                 # Carrito de compras
│   ├── checkout/             # Checkout y WhatsApp
│   ├── context/              # React Context (Cart)
│   ├── components/            # Componentes compartidos
│   └── page.tsx              # Página principal pública
├── lib/                      # Utilidades
│   ├── auth.ts               # Funciones de autenticación
│   ├── db.ts                 # Cliente PostgreSQL
│   └── session.ts            # Gestión de sesiones
├── prisma/                   # Schema de base de datos
├── public/                   # Archivos estáticos
├── scripts/                  # Scripts de utilidad
└── middleware.ts             # Middleware de Next.js
```

## 🗄️ Base de Datos

### Esquema

- **User**: Usuarios del sistema
- **Local**: Información de cada local comercial (uno por usuario)
- **Invitation**: Códigos de invitación para registro
- **Categoria**: Categorías de productos (por local)
- **Producto**: Productos del local (por local)
- **Pedido**: Historial de pedidos (por local)

### Migración

La base de datos se crea automáticamente con el schema de Prisma. Asegúrate de tener la URL de conexión configurada en `.env`.

## 🎯 Funcionalidades Principales

### 1. Administración
- Dashboard con estadísticas
- Sistema de invitaciones con códigos únicos
- Gestión de usuarios (solo admins)
- Configuración completa del local
- Gestión de categorías con validación
- Gestión de productos con imágenes
- Menú responsive para mobile

### 2. Catálogo Público
- Productos agrupados por categoría
- Imágenes y descripciones
- Precios visibles
- Tema automático (dark/light)

### 3. Carrito de Compras
- Agregar/eliminar productos
- Actualizar cantidades
- Vista de resumen
- Persistencia local

### 4. Checkout y WhatsApp
- Formulario completo de datos
- Plantilla personalizable de mensaje
- Generación automática de link WhatsApp
- Envío directo del pedido

### 5. Sistema Multi-Local
- Cada usuario tiene su propio local
- URLs únicas por local: `/local/[slug]`
- Aislamiento completo de datos
- Auto-formato de slug (espacios → guiones)

## 🚀 Deployment en Vercel

### 1. Preparar el repositorio

```bash
# Agregar archivos
git add .

# Hacer commit
git commit -m "Initial commit - Pide al Toque"

# Conectar con el repositorio remoto
git remote add origin https://github.com/fcbarera0210/pide-al-toque.git

# Subir al repositorio
git branch -M main
git push -u origin main
```

### 2. Configurar en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Conecta tu repositorio de GitHub
3. Selecciona el proyecto `pide-al-toque`
4. Configura las variables de entorno:
   - `DATABASE_URL`: Tu conexión de Neon PostgreSQL
   - `NEXTAUTH_SECRET`: Una clave secreta aleatoria
   - `NEXTAUTH_URL`: La URL de tu app en Vercel
5. Haz clic en "Deploy"

### 3. Después del deployment

1. Ve a la URL de tu app en Vercel
2. Crea el usuario admin con: `npm run db:seed` (en local) o directamente desde tu base de datos
3. Inicia sesión con las credenciales por defecto
4. Configura tu local en el panel admin

## 📝 Scripts Disponibles

- `npm run dev`: Ejecutar en modo desarrollo
- `npm run build`: Construir para producción
- `npm run start`: Ejecutar en modo producción
- `npm run db:seed`: Crear usuario admin inicial
- `npm run lint`: Ejecutar ESLint

## 🔒 Seguridad

- Las contraseñas se hashean con bcrypt
- Las rutas admin están protegidas con middleware
- Las sesiones se gestionan con cookies seguras
- Variables de entorno para datos sensibles
- Sistema de invitaciones con códigos únicos
- Restricción de acceso a funcionalidades admin

## 🎨 Personalización

### Cambiar el tema de colores

Edita `tailwind.config.js` o usa las clases de Tailwind CSS.

### Personalizar plantilla de WhatsApp

Ve a Configuración > Plantilla de Mensaje WhatsApp y personaliza las variables:
- `[NOMBRE]`: Nombre del cliente
- `[PEDIDO]`: Detalle del pedido
- `[TOTAL]`: Total a pagar
- `[DIRECCION]`: Dirección de entrega
- `[TELEFONO]`: Teléfono del cliente
- `[METODO]`: Método de pago
- `[NOTAS]`: Notas adicionales

## 📱 PWA

La aplicación puede instalarse como PWA en dispositivos móviles:
1. Abre la aplicación en tu móvil
2. Toca el menú del navegador
3. Selecciona "Agregar a pantalla de inicio"

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👤 Autor

**fcbarera0210**

## 🙏 Agradecimientos

- Next.js por el framework
- Vercel por el hosting
- Neon por la base de datos PostgreSQL
- La comunidad de open source

---

⭐ Si te gusta el proyecto, dale una estrella en GitHub!
