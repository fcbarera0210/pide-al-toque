# 🏗️ Arquitectura v2 - Multi-Local

## 🎯 Cambio Arquitectónico Principal

### Problema Actual
- ❌ Una sola configuración global
- ❌ Todos los usuarios ven los mismos productos
- ❌ No se puede tener múltiples locales

### Solución Propuesta

**Cada Usuario = Un Local Comercial Independiente**

## 📊 Nueva Estructura de Base de Datos

```sql
-- Usuario (ya existe, se mantiene)
User {
  id, email, password, role, createdAt, updatedAt
}

-- Local/Negocio (NUEVO)
Local {
  id, 
  userId,              -- Dueño del local
  slug,                -- URL única (ej: "mi-restaurante")
  nombre,
  whatsapp,
  metodosPago,
  zonaEntrega,
  horarios,
  templateWsp,
  createdAt, updatedAt
}

-- Configuración ya no será global, será parte de Local
-- O mejor: se elimina y todo va en Local

-- Categorías y Productos ya están bien (solo necesitan localId)
-- Agregar localId a Categoria y Producto
Categoria {
  id, 
  localId,      -- NUEVO: A qué local pertenece
  nombre,
  createdAt, updatedAt
}

Producto {
  id,
  localId,     -- NUEVO: A qué local pertenece
  categoriaId,
  nombre, precio, descripcion, imagen, stock,
  createdAt, updatedAt
}

-- Pedidos (NUEVO)
Pedido {
  id,
  localId,     -- A qué local se hizo el pedido
  nombreCliente,
  telefono,
  direccion,
  metodoPago,
  total,
  productos,   -- JSON
  notas,
  estado,      -- Pendiente, Confirmado, Preparando, Entregado
  createdAt, updatedAt
}

-- Invitaciones (NUEVO - para registro)
Invitation {
  id,
  code,        -- Código único
  email,       -- Email del invitado (opcional)
  used,        -- Si ya se usó
  usedById,    -- Usuario que la usó
  expiresAt,
  createdAt, updatedAt
}
```

## 🎨 Nuevo Flujo de Usuario

### Vista Pública
**Antes:** `/` - Todos ven lo mismo
**Ahora:** `/local/[slug]` - Cada local tiene su URL

Ejemplos:
- `/local/nacho-mino`
- `/local/pizzeria-mia`
- `/local/burger-house`

### Panel Admin
**No cambia:** `/dashboard` - Pero solo ve SU local

### Crear Usuario
1. Admin genera código de invitación
2. Usuario nuevo se registra con código
3. Al registrarse, se crea su Local automáticamente
4. Usuario configura SU local

## 🚀 Plan de Migración

### Paso 1: Actualizar Schema
```sql
-- Crear tabla Local
-- Crear tabla Invitation
-- Crear tabla Pedido
-- Agregar localId a Categoria y Producto
```

### Paso 2: Migrar Datos Existentes
```sql
-- Crear un Local para cada Usuario existente
-- Asignar categorías y productos al primer local
```

### Paso 3: Actualizar Código
- Cambiar rutas públicas para usar `/local/[slug]`
- Filtrar productos y categorías por localId
- Asegurar que cada usuario solo ve su local

### Paso 4: Sistema de Invitaciones
- Panel para generar códigos
- Página de registro con validación de código

## 📝 Cambios en Archivos

### Nuevos
- `app/local/[slug]/page.tsx` - Vista pública del local
- `app/admin/usuarios/page.tsx` - Gestión de invitaciones
- `app/actions/invitations.ts` - Lógica de invitaciones
- `app/actions/pedidos.ts` - CRUD de pedidos
- `app/admin/pedidos/page.tsx` - Vista de pedidos

### Modificar
- `app/page.tsx` → Redirigir a landing o búsqueda de locales
- `app/(admin)/dashboard/page.tsx` → Agregar pedidos
- `app/actions/*` → Filtrar por localId del usuario logueado
- Todas las queries → Agregar `WHERE localId = $1`

## 💡 Ventajas

✅ Cada usuario tiene su propio local
✅ No hay interferencia entre locales
✅ Escalable: agregar locales sin problemas
✅ URLs amigables: `/local/nombre-local`
✅ Posible landing con lista de locales (futuro)
✅ Muchas empresas en una sola app

## ⚠️ Consideraciones

1. **¿Landing page?** ¿Mostrar todos los locales o uno por defecto?
2. **¿Subdominios?** `local1.tudominio.com` vs `/local/slug`
3. **¿DNS?** Cada local con su propio dominio (futuro)

## 🎯 Propuesta de Implementación

### Fase 1: Estructura Base (2-3 horas)
- [ ] Crear tabla `Local`
- [ ] Crear tabla `Invitation`
- [ ] Agregar `localId` a Categoria y Producto
- [ ] Migrar datos existentes

### Fase 2: Sistema de Invitaciones (1-2 horas)
- [ ] Panel admin para generar códigos
- [ ] Página de registro con código
- [ ] Crear Local automáticamente al registrarse

### Fase 3: Vista Pública por Slug (1-2 horas)
- [ ] Crear `/local/[slug]`
- [ ] Actualizar queries para filtrar por localId
- [ ] Landing page con redirección

### Fase 4: Pedidos (2-3 horas)
- [ ] Guardar pedidos en DB
- [ ] Vista de pedidos en admin
- [ ] Estados de pedidos

**Total estimado: 6-10 horas**

## ❓ Preguntas

1. **¿Cómo quieres la landing page inicial?**
   - Redirigir al primer local creado
   - Mostrar lista de locales (si hay varios)
   - Mostrar formulario de búsqueda

2. **¿Los slugs se generan automáticamente o los define el usuario?**
   - Automático: "mi-nombre" → slug
   - Manual: Usuario elige su slug

3. **¿URLs?**
   - `/local/nombre-local` (recomendado)
   - `nombre-local.dominio.com` (más complejo)

---

## 🎬 ¿Comenzamos?

¿Te parece bien esta arquitectura? Si estás de acuerdo, empiezo con:
1. Crear el schema actualizado
2. Migrar datos existentes
3. Sistema de invitaciones

