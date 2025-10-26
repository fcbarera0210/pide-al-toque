-- Migration v2: Multi-Local Architecture

-- 1. Agregar columnas si no existen (sin foreign key aún)
ALTER TABLE "Categoria" ADD COLUMN IF NOT EXISTS "localId" TEXT;
ALTER TABLE "Producto" ADD COLUMN IF NOT EXISTS "localId" TEXT;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "role" TEXT DEFAULT 'ADMIN';

-- 2. Crear tabla Local
CREATE TABLE IF NOT EXISTS "Local" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "userId" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "nombre" TEXT NOT NULL,
  "whatsapp" TEXT NOT NULL,
  "metodosPago" JSONB NOT NULL DEFAULT '[]',
  "zonaEntrega" TEXT,
  "horarios" TEXT,
  "templateWsp" TEXT NOT NULL DEFAULT '¡Hola! Mi nombre es [NOMBRE]\n\n📝 Pedido:\n[PEDIDO]\n\n💰 Total: $[TOTAL]\n📍 Dirección: [DIRECCION]\n📱 Teléfono: [TELEFONO]\n💳 Método de pago: [METODO]\n📋 Notas: [NOTAS]',
  "activo" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 3. Crear un Local para cada Usuario existente
INSERT INTO "Local" (id, "userId", slug, nombre, whatsapp, "metodosPago", "zonaEntrega", horarios, "templateWsp", "createdAt", "updatedAt")
SELECT 
  gen_random_uuid()::text,
  u.id,
  lower(regexp_replace(u.email, '@.*$', '') || '-' || substring(u.id, 1, 8)) as slug,
  COALESCE((SELECT nombre FROM "LocalConfig" LIMIT 1), 'Mi Local'),
  COALESCE((SELECT whatsapp FROM "LocalConfig" LIMIT 1), '54911123456789'),
  COALESCE((SELECT "metodosPago" FROM "LocalConfig" LIMIT 1), '["Transferencia", "Efectivo"]'::jsonb),
  (SELECT "zonaEntrega" FROM "LocalConfig" LIMIT 1),
  (SELECT horarios FROM "LocalConfig" LIMIT 1),
  COALESCE((SELECT "templateWsp" FROM "LocalConfig" LIMIT 1), '¡Hola! Mi nombre es [NOMBRE]\n\n📝 Pedido:\n[PEDIDO]\n\n💰 Total: $[TOTAL]\n📍 Dirección: [DIRECCION]\n📱 Teléfono: [TELEFONO]\n💳 Método de pago: [METODO]\n📋 Notas: [NOTAS]'),
  NOW(),
  NOW()
FROM "User" u
WHERE NOT EXISTS (
  SELECT 1 FROM "Local" l WHERE l."userId" = u.id
);

-- 4. Actualizar Categorías y Productos con el localId del primer local
UPDATE "Categoria" 
SET "localId" = (SELECT id FROM "Local" LIMIT 1)
WHERE "localId" IS NULL;

UPDATE "Producto" 
SET "localId" = (SELECT id FROM "Local" LIMIT 1)
WHERE "localId" IS NULL;

-- 5. Crear tabla Pedido
CREATE TABLE IF NOT EXISTS "Pedido" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "localId" TEXT NOT NULL,
  "nombreCliente" TEXT NOT NULL,
  "telefono" TEXT NOT NULL,
  "direccion" TEXT NOT NULL,
  "metodoPago" TEXT NOT NULL,
  "total" DOUBLE PRECISION NOT NULL,
  "productos" JSONB NOT NULL,
  "notas" TEXT,
  "estado" TEXT NOT NULL DEFAULT 'Pendiente',
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 6. Crear tabla Invitation
CREATE TABLE IF NOT EXISTS "Invitation" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "code" TEXT NOT NULL UNIQUE,
  "email" TEXT,
  "used" BOOLEAN NOT NULL DEFAULT false,
  "usedById" TEXT,
  "expiresAt" TIMESTAMP NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 7. Agregar foreign keys (AHORA que las columnas existen)
DO $$ 
BEGIN
  -- Agregar foreign key para Categoria si no existe
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Categoria_localId_fkey'
  ) THEN
    ALTER TABLE "Categoria" 
    ADD CONSTRAINT "Categoria_localId_fkey" 
    FOREIGN KEY ("localId") REFERENCES "Local"(id) ON DELETE CASCADE;
  END IF;

  -- Agregar foreign key para Producto si no existe
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Producto_localId_fkey'
  ) THEN
    ALTER TABLE "Producto" 
    ADD CONSTRAINT "Producto_localId_fkey" 
    FOREIGN KEY ("localId") REFERENCES "Local"(id) ON DELETE CASCADE;
  END IF;

  -- Agregar foreign key para Pedido
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Pedido_localId_fkey'
  ) THEN
    ALTER TABLE "Pedido" 
    ADD CONSTRAINT "Pedido_localId_fkey" 
    FOREIGN KEY ("localId") REFERENCES "Local"(id) ON DELETE CASCADE;
  END IF;
END $$;

-- 8. Crear índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS "idx_Categoria_localId" ON "Categoria"("localId");
CREATE INDEX IF NOT EXISTS "idx_Producto_localId" ON "Producto"("localId");
CREATE INDEX IF NOT EXISTS "idx_Pedido_localId" ON "Pedido"("localId");
CREATE INDEX IF NOT EXISTS "idx_Local_userId" ON "Local"("userId");
CREATE INDEX IF NOT EXISTS "idx_Local_slug" ON "Local"("slug");
CREATE INDEX IF NOT EXISTS "idx_Invitation_code" ON "Invitation"("code");
