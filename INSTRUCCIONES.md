# 🚀 Instrucciones para Iniciar el Proyecto

## 🎯 Opción 1: Usar Neon (PostgreSQL Gratis en la Nube) - RECOMENDADO

**Pasos:**

1. **Crear cuenta en Neon**: 
   - Ve a https://neon.tech
   - Crea una cuenta gratis
   - Crea un nuevo proyecto

2. **Copiar la URL de conexión**:
   - En el dashboard de Neon, copia la connection string
   - Tiene este formato: `postgresql://usuario:password@host.neon.tech/database?sslmode=require`

3. **Crear archivo .env**:
```bash
cat > .env << 'EOF'
DATABASE_URL="pegá-tu-connection-string-de-neon-aquí"
NODE_ENV=development
EOF
```

4. **Configurar base de datos**:
```bash
npm run db:push
npm run db:seed
```

5. **Iniciar servidor**:
```bash
npm run dev
```

## 🎯 Opción 2: PostgreSQL Local

**Pasos:**

1. **Instalar PostgreSQL en Fedora**:
```bash
sudo dnf install postgresql-server postgresql-contrib
sudo postgresql-setup --initdb
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

2. **Crear base de datos**:
```bash
sudo -u postgres createdb pide_al_toque
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"
```

3. **Crear archivo .env**:
```bash
cat > .env << 'EOF'
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/pide_al_toque?schema=public"
NODE_ENV=development
EOF
```

4. **Configurar base de datos**:
```bash
npm run db:push
npm run db:seed
```

5. **Iniciar servidor**:
```bash
npm run dev
```

## 🌐 Acceso a la Aplicación

- **Home**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Dashboard**: http://localhost:3000/admin/dashboard

**Credenciales:**
- Email: `admin@example.com`
- Password: `admin123`

## 📝 Notas

- Neon es gratis y no requiere instalación local
- Con Neon no necesitas PostgreSQL instalado
- PostgreSQL local es más rápido pero requiere instalación

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run dev          # Iniciar servidor

# Base de datos
npm run db:push      # Sincronizar schema
npm run db:seed      # Poblar con datos
npm run db:generate  # Regenerar cliente Prisma
```

## ✅ Ventajas de Neon

- ✅ Postgres gratuito
- ✅ Sin instalación
- ✅ Listo en 2 minutos
- ✅ Gratis para siempre
- ✅ Backup automático
