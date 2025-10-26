# 🚀 Guía de Configuración - Pide al Toque

## 📋 Prerrequisitos

- Node.js 18+ instalado
- PostgreSQL instalado y corriendo
- npm o yarn

## 🔧 Pasos de Instalación

### 1. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
# Database
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/pide_al_toque?schema=public"

# Environment
NODE_ENV=development
```

**Reemplaza:**
- `usuario`: tu usuario de PostgreSQL
- `contraseña`: tu contraseña de PostgreSQL
- `pide_al_toque`: nombre de tu base de datos

### 2. Crear la Base de Datos

Ejecuta los siguientes comandos:

```bash
# Crear la base de datos
npx prisma db push

# Poblar con datos iniciales
npm run db:seed
```

Esto creará:
- Usuario admin: `admin@example.com`
- Contraseña: `admin123`
- Configuración inicial del local

### 3. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

Visita [http://localhost:3000](http://localhost:3000)

## 🔐 Acceso al Panel Admin

1. Navega a `http://localhost:3000/login`
2. Email: `admin@example.com`
3. Contraseña: `admin123`

## 📁 Estructura del Proyecto

```
pide-al-toque/
├── app/
│   ├── (admin)/          # Rutas protegidas del admin
│   ├── (auth)/           # Rutas de autenticación
│   ├── (public)/         # Rutas públicas (vista cliente)
│   └── actions/          # Server Actions
├── lib/
│   ├── generated/prisma/ # Cliente de Prisma generado
│   ├── auth.ts           # Funciones de autenticación
│   ├── session.ts        # Gestión de sesiones
│   └── prisma.ts         # Instancia de Prisma Client
├── prisma/
│   ├── schema.prisma     # Modelo de datos
│   └── seed.ts            # Datos iniciales
└── components/           # Componentes React
```

## 🗃️ Modelo de Datos

El proyecto incluye los siguientes modelos:

- **User**: Usuario administrador
- **LocalConfig**: Configuración del local
- **Categoria**: Categorías de productos
- **Producto**: Productos del local
- **Pedido**: Pedidos realizados por clientes

## 🎨 Desarrollo

### Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo

# Producción
npm run build        # Construir para producción
npm run start        # Iniciar servidor de producción

# Base de datos
npm run db:push      # Sincronizar schema con la base de datos
npm run db:seed      # Poblar con datos iniciales

# Linting
npm run lint         # Ejecutar ESLint
```

## 📝 Notas Importantes

- **Base de datos**: Usa SQLite local para desarrollo (archivo `dev.db`)
- **Production**: Para producción usa Vercel Postgres
- **Autenticación**: Usa cookies httpOnly seguras
- **PWA**: Pendiente de configurar (Fase 8)

## 🚀 Comandos para Levantar el Proyecto

```bash
# 1. Ir al directorio del proyecto
cd ~/dev/pide-al-toque

# 2. Ejecutar el fix de Prisma (para corregir la ubicación del cliente)
npm run fix:prisma

# 3. Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en:
- **Home**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Dashboard Admin**: http://localhost:3000/admin/dashboard

**Credenciales:**
- Email: `admin@example.com`
- Password: `admin123`

## ⚠️ Si tienes el error "Cannot find module '.prisma/client/default'"

Ejecuta:
```bash
npm run fix:prisma
```

## 🐛 Troubleshooting

### Error: DATABASE_URL no definida

Asegúrate de tener el archivo `.env` configurado correctamente.

### Error: Conectarse a la base de datos

Verifica que PostgreSQL esté corriendo:
```bash
sudo systemctl status postgresql
```

### Error: Module not found

Vuelve a generar el cliente de Prisma:
```bash
npx prisma generate
```

## 🚢 Despliegue a Vercel

1. Conecta tu repositorio a Vercel
2. Agrega la variable `DATABASE_URL` en las configuraciones
3. Conecta una base de datos Vercel Postgres
4. Deploy automático 🎉

