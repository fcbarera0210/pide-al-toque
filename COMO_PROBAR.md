# 🧪 Cómo Probar las Actualizaciones

## Resumen de lo que agregamos ahora:
✅ Sistema de invitaciones - Nueva página `/usuarios` para generar códigos

---

## 🚀 Pasos Rápidos para Probar

### 1. Iniciar el servidor
```bash
cd /home/kroobs/dev/pide-al-toque
npm run dev
```

### 2. Iniciar sesión
- Ve a: http://localhost:3000/login
- Email: `admin@example.com`
- Contraseña: `admin123`

### 3. Crear una invitación
1. Haz clic en **"Usuarios"** en el menú (nueva opción)
2. Clic en **"+ Nueva Invitación"**
3. (Opcional) Ingresa un email
4. Clic en **"Generar Código"**
5. ✅ Verás un código como `ABC12345`
6. Puedes copiar el código con el botón 📋

### 4. Verificar en la lista
- La invitación aparece como "○ Pendiente"
- Muestra fecha de expiración (7 días)
- Puedes eliminarla si no está usada

---

## 🎯 Qué Funciona

✅ **Generar códigos de invitación**
- Código aleatorio de 8 caracteres
- Expiración automática en 7 días
- Campo opcional de email

✅ **Listar invitaciones**
- Muestra todas las invitaciones
- Indica si están usadas o pendientes
- Muestra quién la usó (cuando funcione el registro)

✅ **Copiar código**
- Botón para copiar al portapapeles
- Mensaje de confirmación

✅ **Eliminar invitaciones**
- Solo si no están usadas
- Confirmación antes de eliminar

---

## ⏳ Pendiente (Proximo paso)

⏳ **Formulario de registro**
- Actualmente muestra mensaje "en desarrollo"
- Falta conectar el código con el registro

⏳ **Guardar pedidos**
- Los pedidos no se guardan aún en base de datos
- Próximo: implementar historial de pedidos

---

## 📊 Archivos Modificados

```
app/actions/invitations.ts       ← Nuevo: Actions para invitaciones
app/(admin)/usuarios/page.tsx     ← Nuevo: Página de gestión
app/(auth)/register/page.tsx     ← Actualizado: Preparado para registro
app/actions/auth.ts               ← Nuevo: crearLocalForUser()
app/(admin)/NavMenu.tsx          ← Actualizado: Link "Usuarios"
```

---

## 🔍 Si hay problemas

1. **Revisa la consola del navegador** (F12)
2. **Revisa los logs** en la terminal donde corre `npm run dev`
3. **Verifica la conexión a la base de datos** con:
   ```bash
   node -e "require('dotenv').config(); const {Client}=require('pg'); const c=new Client({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false}}); c.connect().then(()=>console.log('✅ DB OK')).catch(e=>console.error('❌',e.message));"
   ```

---

## 💡 Siguiente Sesión

Cuando estés listo para continuar, te pediré que ejecutes:

```bash
npm run dev
```

Y luego te guiaré para:
1. Completar el registro de usuarios
2. Implementar guardado de pedidos
3. Crear vista de historial

**¿Listo para probar?** 🚀
