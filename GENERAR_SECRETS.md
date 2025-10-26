# 🔐 Generar Secrets para el Proyecto

## NEXTAUTH_SECRET

Esta es una clave secreta aleatoria para firmar las sesiones de NextAuth.

### Opción 1: Generar con OpenSSL (Recomendado)

```bash
openssl rand -base64 32
```

### Opción 2: Generar en Node.js

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### Opción 3: Usar un generador online

1. Ve a https://generate-secret.vercel.app/32
2. Copia la clave generada

## DATABASE_URL

URL de conexión de tu base de datos Neon PostgreSQL.

Formato:
```
postgresql://usuario:contraseña@host/database?sslmode=require
```

Ejemplo:
```
postgresql://neondb_owner:npg_xxxxx@ep-xxxxx-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
```

## Variables de Entorno Completas

Crea un archivo `.env.local` para desarrollo o configúralas en Vercel para producción:

```env
# Base de datos PostgreSQL (Neon)
DATABASE_URL="postgresql://usuario:contraseña@host/database?sslmode=require"

# Secret para NextAuth (generar con comandos arriba)
NEXTAUTH_SECRET="tu-clave-secreta-aqui"

# URL de producción (se actualiza automáticamente en Vercel)
NEXTAUTH_URL="http://localhost:3000"  # En desarrollo
NEXTAUTH_URL="https://tu-app.vercel.app"  # En producción
```

## Configurar en Vercel

1. Ve a tu proyecto en Vercel
2. Settings > Environment Variables
3. Agrega cada variable con su valor
4. Selecciona los ambientes (Production, Preview, Development)
5. Guarda

## Verificar que funcionan

```bash
# En local
npm run dev

# Verifica que no haya errores de autenticación
```

