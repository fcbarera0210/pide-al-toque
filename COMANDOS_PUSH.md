# 🚀 Comandos para hacer Push a GitHub y Deploy en Vercel

## ✅ Estado Actual
- ✅ Build exitoso sin errores
- ✅ Commit inicial creado
- ✅ README completo actualizado
- ✅ Archivos preparados para push

## 📤 Comandos para hacer Push

```bash
# 1. Verificar el remote
git remote -v

# 2. Si necesitas actualizar el remote
git remote set-url origin https://github.com/fcbarera0210/pide-al-toque.git

# 3. Hacer push de la rama main
git push -u origin main
```

## 🌐 Configurar Deployment en Vercel

### 1. Conectar GitHub con Vercel

Ve a https://vercel.com y conecta tu cuenta de GitHub.

### 2. Importar el Proyecto

1. Haz clic en "Add New Project"
2. Selecciona el repositorio `fcbarera0210/pide-al-toque`
3. Vercel detectará automáticamente que es un proyecto Next.js

### 3. Configurar Variables de Entorno

En la configuración del proyecto de Vercel, agrega estas variables:

```
DATABASE_URL=postgresql://usuario:contraseña@host/database?sslmode=require
NEXTAUTH_SECRET=tu-clave-secreta-aleatoria-aqui
NEXTAUTH_URL=https://tu-app.vercel.app
```

### 4. Deployment Automático

Vercel desplegará automáticamente cada push a `main`.

### 5. Configurar Build Settings (si es necesario)

```
Framework Preset: Next.js
Build Command: npm run build
Install Command: npm install
```

## 🔐 Crear Usuario Admin en Producción

Después del deployment, necesitas crear el usuario admin:

### Opción 1: Ejecutar el script localmente
```bash
npm run db:seed
```

### Opción 2: Desde la consola de Neon
Ejecuta este SQL en tu base de datos:

```sql
-- Crear usuario admin (password: admin123)
INSERT INTO "User" (id, email, password, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid()::text,
  'admin@example.com',
  -- Reemplaza esto con el hash real generado por bcrypt
  '$2a$10$hashed_password_here',
  NOW(),
  NOW()
)
ON CONFLICT (email) DO NOTHING;

-- Crear configuración del local
INSERT INTO "LocalConfig" (id, nombre, whatsapp, "metodosPago", "zonaEntrega", horarios, "templateWsp", "createdAt", "updatedAt")
VALUES (
  '1',
  'Mi Local',
  '54911123456789',
  '["Transferencia", "Efectivo", "Pago en local"]'::json,
  'Zona centro',
  'Lun-Vie: 9:00-21:00',
  '¡Hola! Mi nombre es [NOMBRE]\n\n📝 Pedido:\n[PEDIDO]\n\n💰 Total: $[TOTAL]\n📍 Dirección: [DIRECCION]\n📱 Teléfono: [TELEFONO]\n💳 Método de pago: [METODO]\n📋 Notas: [NOTAS]',
  NOW(),
  NOW()
)
ON CONFLICT (id) DO NOTHING;
```

## 📝 Notas Importantes

1. **Cambia las credenciales por defecto** después del primer login
2. **Actualiza la configuración** de WhatsApp en el panel admin
3. **Personaliza la plantilla** de mensaje de WhatsApp
4. **Agrega productos** y categorías desde el panel admin

## 🔄 Comandos Útiles

```bash
# Ver logs de deployment
vercel logs

# Re-deploy manual
vercel --prod

# Ver estado del proyecto
vercel project ls
```

## 🎉 ¡Listo para Producción!

Una vez configurado, tu app estará disponible en:
- URL de producción: https://tu-app.vercel.app
- Admin panel: https://tu-app.vercel.app/login
- Credenciales: admin@example.com / admin123

---

**¡Importante!** Recuerda cambiar las credenciales por defecto después del primer acceso.

