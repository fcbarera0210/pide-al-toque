require('dotenv').config();
const { Client } = require('pg');

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos');

    // Paso 1: Agregar columnas
    console.log('\n📋 Paso 1: Agregando columnas...');
    await client.query('ALTER TABLE "Categoria" ADD COLUMN IF NOT EXISTS "localId" TEXT');
    await client.query('ALTER TABLE "Producto" ADD COLUMN IF NOT EXISTS "localId" TEXT');
    await client.query('ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "role" TEXT DEFAULT \'ADMIN\'');
    console.log('✅ Columnas agregadas');

    // Paso 2: Crear tabla Local
    console.log('\n📋 Paso 2: Creando tabla Local...');
    const localTable = `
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
      )
    `;
    await client.query(localTable);
    console.log('✅ Tabla Local creada');

    // Paso 3: Verificar si ya existen locales
    const { rows: existingLocals } = await client.query('SELECT COUNT(*) as count FROM "Local"');
    const localCount = parseInt(existingLocals[0].count);

    if (localCount === 0) {
      console.log('\n📋 Paso 3: Creando locales para usuarios...');
      
      // Obtener usuarios
      const { rows: users } = await client.query('SELECT * FROM "User"');
      
      // Obtener config existente si hay
      const { rows: configs } = await client.query('SELECT * FROM "LocalConfig" LIMIT 1');
      const config = configs[0] || null;

      for (const user of users) {
        const slug = user.email.split('@')[0].toLowerCase() + '-' + user.id.substring(0, 8);
        
        await client.query(`
          INSERT INTO "Local" (id, "userId", slug, nombre, whatsapp, "metodosPago", "zonaEntrega", horarios, "templateWsp", "createdAt", "updatedAt")
          VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
        `, [
          user.id,
          slug,
          config?.nombre || 'Mi Local',
          config?.whatsapp || '54911123456789',
          config?.metodosPago ? JSON.stringify(config.metodosPago) : JSON.stringify(['Transferencia', 'Efectivo']),
          config?.zonaEntrega || 'Zona centro',
          config?.horarios || 'Lun-Vie: 9:00-21:00',
          config?.templateWsp || '¡Hola! Mi nombre es [NOMBRE]\n\n📝 Pedido:\n[PEDIDO]\n\n💰 Total: $[TOTAL]\n📍 Dirección: [DIRECCION]\n📱 Teléfono: [TELEFONO]\n💳 Método de pago: [METODO]\n📋 Notas: [NOTAS]'
        ]);
        
        console.log(`✅ Local creado para ${user.email}`);
      }
    } else {
      console.log(`⚠️  Ya existen ${localCount} locales, saltando creación`);
    }

    // Paso 4: Asignar categorías y productos al primer local
    console.log('\n📋 Paso 4: Asignando categorías y productos...');
    const { rows: locals } = await client.query('SELECT id FROM "Local" LIMIT 1');
    
    if (locals.length > 0) {
      const localId = locals[0].id;
      
      await client.query('UPDATE "Categoria" SET "localId" = $1 WHERE "localId" IS NULL', [localId]);
      await client.query('UPDATE "Producto" SET "localId" = $1 WHERE "localId" IS NULL', [localId]);
      console.log('✅ Categorías y productos asignados');
    }

    // Paso 5: Crear tabla Pedido
    console.log('\n📋 Paso 5: Creando tabla Pedido...');
    const pedidoTable = `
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
      )
    `;
    await client.query(pedidoTable);
    console.log('✅ Tabla Pedido creada');

    // Paso 6: Crear tabla Invitation
    console.log('\n📋 Paso 6: Creando tabla Invitation...');
    const invitationTable = `
      CREATE TABLE IF NOT EXISTS "Invitation" (
        "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
        "code" TEXT NOT NULL UNIQUE,
        "email" TEXT,
        "used" BOOLEAN NOT NULL DEFAULT false,
        "usedById" TEXT,
        "expiresAt" TIMESTAMP NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `;
    await client.query(invitationTable);
    console.log('✅ Tabla Invitation creada');

    // Paso 7: Crear índices con manejo de errores
    console.log('\n📋 Paso 7: Creando índices...');
    const indexes = [
      { query: 'CREATE INDEX IF NOT EXISTS "idx_Categoria_localId" ON "Categoria"("localId")', table: 'Categoria' },
      'CREATE INDEX IF NOT EXISTS "idx_Producto_localId" ON "Producto"("localId")',
      'CREATE INDEX IF NOT EXISTS "idx_Pedido_localId" ON "Pedido"("localId")',
      'CREATE INDEX IF NOT EXISTS "idx_Local_userId" ON "Local"("userId")',
      'CREATE INDEX IF NOT EXISTS "idx_Local_slug" ON "Local"("slug")',
      'CREATE INDEX IF NOT EXISTS "idx_Invitation_code" ON "Invitation"("code")'
    ];
    
    for (const index of indexes) {
      try {
        await client.query(index);
      } catch (err) {
        if (!err.message.includes('already exists')) {
          console.log(`⚠️  Error con índice: ${err.message}`);
        }
      }
    }
    console.log('✅ Índices verificados');

    console.log('\n🎉 Migración completada exitosamente');
    
    // Reporte final
    const { rows: finalUsers } = await client.query('SELECT * FROM "User"');
    const { rows: finalLocals } = await client.query('SELECT * FROM "Local"');
    
    console.log('\n📊 Estado final:');
    console.log(`   Usuarios: ${finalUsers.length}`);
    console.log(`   Locales: ${finalLocals.length}`);
    
    if (finalLocals.length > 0) {
      console.log('\n📝 Locales:');
      finalLocals.forEach(l => {
        console.log(`   - ${l.nombre} (${l.slug})`);
      });
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();

