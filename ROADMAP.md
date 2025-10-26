# 🗺️ Roadmap - Pide al Toque

## 📋 Resumen del Proyecto

**Pide al Toque** es una web app progresiva (PWA) para automatizar la solicitud de pedidos de clientes a locales comerciales. La aplicación permite a cualquier tipo de local comercial ofrecer un portal digital donde los clientes pueden ver productos, agregar al carrito y generar un mensaje de WhatsApp con el pedido completo.

### Características Principales
- ✅ Multi-local (un local por instancia)
- ✅ Vista pública para clientes
- ✅ Panel administrativo completo
- ✅ Integración con WhatsApp
- ✅ PWA instalable en móviles
- ✅ Mobile-first design
- ✅ Persistencia de datos con Vercel

---

## 🎯 Fases de Desarrollo

### ✅ Fase 0: Configuración Base
- Next.js 16 ya configurado con App Router
- Tailwind CSS 4 configurado
- TypeScript configurado
- Base para PWA establecida

### 📝 Fase 1: Autenticación
**Tareas:**
- [ ] Instalar NextAuth.js
- [ ] Configurar provider de credenciales (usuario/contraseña)
- [ ] Crear modelo de usuario en Prisma
- [ ] Implementar hash de contraseñas (bcrypt)
- [ ] Crear páginas de login para admin
- [ ] Implementar protección de rutas admin
- [ ] UI de login responsiva

**Tecnologías:** NextAuth.js, Prisma, bcrypt

---

### 📝 Fase 2: Panel Admin - Configuración del Local
**Tareas:**
- [ ] Crear modelo de configuración en Prisma
- [ ] Formulario de configuración del local:
  - [ ] Nombre del local
  - [ ] WhatsApp del local
  - [ ] Métodos de pago (array configurable)
  - [ ] Zona de entrega/cobertura
  - [ ] Horarios de atención
  - [ ] Plantilla de mensaje WhatsApp (configurable)
- [ ] UI del panel admin
- [ ] Persistencia de configuración

**Campos configurables del local:**
- Nombre
- WhatsApp (número)
- Métodos de pago: Transferencia, Efectivo, Tarjeta, etc.
- Zona de entrega
- Horarios
- Template de WhatsApp

---

### 📝 Fase 3: Panel Admin - CRUD de Categorías
**Tareas:**
- [ ] Crear modelo de Categoría en Prisma
- [ ] Implementar CRUD completo:
  - [ ] Listar categorías
  - [ ] Crear nueva categoría
  - [ ] Editar categoría
  - [ ] Eliminar categoría (con validación de productos asociados)
- [ ] UI con tabla/formularios
- [ ] Validaciones (nombre requerido, no duplicados)

**Modelo:**
```typescript
Categoria {
  id: string
  nombre: string
  descripcion?: string
  color?: string (para personalización)
  createdAt: DateTime
  updatedAt: DateTime
}
```

---

### 📝 Fase 4: Panel Admin - CRUD de Productos
**Tareas:**
- [ ] Crear modelo de Producto en Prisma
- [ ] Implementar campos básicos:
  - [ ] Nombre
  - [ ] Descripción
  - [ ] Precio
  - [ ] Imagen (URL o upload)
  - [ ] Categoría (relación)
  - [ ] Stock (boolean)
- [ ] Sistema de campos extra configurables:
  - [ ] Permite al admin agregar campos personalizados
  - [ ] Tipos: texto, número, select, etc.
- [ ] Upload de imágenes
- [ ] UI completa de formulario productos
- [ ] Validaciones

**Modelo:**
```typescript
Producto {
  id: string
  nombre: string
  descripcion?: string
  precio: number
  imagen?: string
  categoriaId: string (relación)
  stock: boolean
  camposExtra: JSON (campos configurables)
  createdAt: DateTime
  updatedAt: DateTime
}
```

---

### 📝 Fase 5: Vista Cliente - Landing del Local
**Tareas:**
- [ ] Crear página pública de visualización
- [ ] Integrar datos del local (configuración)
- [ ] Listar productos por categorías
- [ ] Filtros por categoría
- [ ] Búsqueda de productos
- [ ] Diseño mobile-first inspirado en la referencia visual
- [ ] Tema según dispositivo (dark/light)
- [ ] Animaciones y transiciones suaves

**Funcionalidades:**
- Header con info del local
- Sección de categorías desplazable
- Grid de productos
- Modal/Sheet de detalles del producto
- Botón de agregar al carrito

---

### 📝 Fase 6: Vista Cliente - Carrito de Compras
**Tareas:**
- [ ] Implementar Context API para estado global
- [ ] Funcionalidades del carrito:
  - [ ] Agregar productos
  - [ ] Eliminar productos
  - [ ] Ajustar cantidades
  - [ ] Persistir en localStorage
  - [ ] Cálculo de totales
- [ ] UI del carrito (sidebar o página)
- [ ] Validaciones (stock disponible)
- [ ] Mostrar subtotales, totales

**Estado del carrito:**
```typescript
CarritoItem {
  productoId: string
  cantidad: number
  precio: number
}
```

---

### 📝 Fase 7: Vista Cliente - Checkout y WhatsApp
**Tareas:**
- [ ] Formulario de datos del cliente:
  - [ ] Nombre
  - [ ] Dirección
  - [ ] Teléfono
  - [ ] Notas adicionales
  - [ ] Mostrar métodos de pago (info)
- [ ] Generar resumen del pedido:
  - [ ] Lista de productos
  - [ ] Cantidades
  - [ ] Precios
  - [ ] Total
- [ ] Generar link de WhatsApp:
  - [ ] Tomar plantilla del local
  - [ ] Reemplazar variables con datos del cliente y pedido
  - [ ] Generar link `https://wa.me/número?text=mensaje`
- [ ] Abrir WhatsApp automáticamente
- [ ] Persistir pedido en base de datos (opcional/estadísticas)

**Plantilla WhatsApp:**
```
¡Hola! Mi nombre es [NOMBRE]

📝 Pedido:
- Producto 1 (x2): $XX
- Producto 2 (x1): $XX

💰 Total: $XXX
📍 Dirección: [DIRECCION]
📱 Teléfono: [TELEFONO]
💳 Método de pago: [METODO]
📋 Notas: [NOTAS]
```

---

### 📝 Fase 8: Configuración PWA
**Tareas:**
- [ ] Instalar y configurar next-pwa
- [ ] Crear manifest.json:
  - [ ] Nombre, descripción, iconos
  - [ ] Tema color
  - [ ] Display: standalone
- [ ] Configurar service worker
- [ ] Agregar iconos en diferentes tamaños
- [ ] Testing en dispositivos móviles
- [ ] Pantalla de instalación

**Configuración:**
- Manifest con metadata del app
- Service worker para offline (opcional)
- Iconos: 192x192, 512x512
- Theme color

---

## 🏗️ Stack Tecnológico

### Frontend
- **Framework:** Next.js 16 (App Router)
- **UI:** React 19
- **Styling:** Tailwind CSS 4
- **Lenguaje:** TypeScript

### Backend & Database
- **ORM:** Prisma
- **Database:** Vercel Postgres
- **Auth:** NextAuth.js
- **Deploy:** Vercel

### PWA
- **Service Worker:** next-pwa
- **Manifest:** next-pwa + config manual

### Librerías Adicionales
- bcrypt (hash passwords)
- zod (validaciones)
- next-image (optimización imágenes)

---

## 📁 Estructura de Carpetas

```
pide-al-toque/
├── app/
│   ├── (auth)/
│   │   └── login/              # Login admin
│   ├── (admin)/
│   │   ├── dashboard/          # Panel principal
│   │   ├── productos/          # CRUD productos
│   │   ├── categorias/         # CRUD categorías
│   │   └── configuracion/      # Config del local
│   ├── (public)/
│   │   └── [local]/            # Vista cliente (página pública)
│   ├── api/
│   │   ├── auth/               # NextAuth endpoints
│   │   └── ...                 # API routes
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Landing general
├── components/
│   ├── admin/                  # Componentes panel admin
│   │   ├── ProductForm.tsx
│   │   ├── CategoryForm.tsx
│   │   └── ConfigForm.tsx
│   ├── cliente/                # Componentes vista cliente
│   │   ├── ProductCard.tsx
│   │   ├── Cart.tsx
│   │   └── Checkout.tsx
│   └── ui/                     # Componentes compartidos
│       ├── Button.tsx
│       ├── Input.tsx
│       └── Modal.tsx
├── lib/
│   ├── auth.ts                 # Config NextAuth
│   ├── db.ts                   # Prisma client
│   └── utils.ts                # Utilidades
├── prisma/
│   ├── schema.prisma           # Modelo de datos
│   └── seed.ts                 # Datos ficticios para testing
├── public/
│   ├── icons/                  # Iconos PWA
│   └── ...
└── styles/
    └── globals.css
```

---

## 🗄️ Modelo de Datos (Prisma Schema)

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model LocalConfig {
  id             String   @id @default(cuid())
  nombre         String
  whatsapp       String
  metodosPago    String[] // Array de métodos
  zonaEntrega    String?
  horarios       String?
  templateWsp    String   @default("")
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
}

model Categoria {
  id          String     @id @default(cuid())
  nombre      String
  descripcion String?
  color       String?
  productos   Producto[]
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
}

model Producto {
  id          String     @id @default(cuid())
  nombre      String
  descripcion String?
  precio      Float
  imagen      String?
  stock       Boolean    @default(true)
  categoriaId String
  categoria   Categoria  @relation(fields: [categoriaId], references: [id])
  camposExtra Json?      // Campos configurables
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
}

model Pedido {
  id        String   @id @default(cuid())
  nombre    String
  direccion String
  telefono  String
  notas     String?
  total     Float
  estado    String   @default("pendiente") // Para futuras features
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## 🎨 Referencias de Diseño

- **Mobile-first:** Prioridad total a dispositivos móviles
- **Tema:** Según preferencia del dispositivo
- **Colores:** Verde y neutros (según referencia visual)
- **Tipografía:** Geist (ya configurada)

---

## 📝 Notas Importantes

1. **WhatsApp:** La app genera el link con el mensaje precargado, pero el cliente debe enviar manualmente
2. **Multi-tenant:** Por ahora un solo local por instancia
3. **Stock:** Boolean (disponible/no disponible)
4. **Campos Extra:** JSON configurable por el admin
5. **Datos Ficticios:** Se usarán para testing ya que no hay clientes reales
6. **PWA:** Instalable en iOS y Android

---

## 🚀 Próximos Pasos

1. Instalar dependencias necesarias
2. Configurar Prisma con Vercel
3. Crear modelos de datos
4. Iniciar con Fase 1 (Autenticación)

---

**Última actualización:** [Fecha de creación]
**Estado:** En planificación → Pendiente inicio

