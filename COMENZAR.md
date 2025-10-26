# ✅ Proyecto Listo para Usar

## 🚀 Iniciar el Proyecto

```bash
# Iniciar el servidor
npm run dev
```

El servidor estará en: **http://localhost:3000**

## 🔐 Acceder al Admin

**URL:** http://localhost:3000/login

**Credenciales:**
- Email: `admin@example.com`
- Password: `admin123`

## 📊 URLs Importantes

- **Home:** http://localhost:3000
- **Login:** http://localhost:3000/login  
- **Dashboard:** http://localhost:3000/admin/dashboard

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run dev          # Iniciar servidor

# Base de datos
npm run db:push      # Sincronizar schema con Neon
npm run db:seed      # Crear usuario admin (si se borra)

# Producción
npm run build        # Construir para producción
npm run start        # Iniciar servidor de producción
```

## 📝 Notas

- La base de datos está en Neon (PostgreSQL en la nube)
- Los datos persisten automáticamente
- Si borras la base de datos, ejecuta `npm run db:push && npm run db:seed` para restaurar

## 🎯 Próximos Pasos

1. **Fase 2:** Configuración del Local
2. **Fase 3:** CRUD de Categorías
3. **Fase 4:** CRUD de Productos
4. **Fase 5-8:** Vista de Cliente y PWA

**¡Listo para continuar con el desarrollo!** 🎉

