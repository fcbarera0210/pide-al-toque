const { Client } = require('pg');
require('dotenv').config();

async function createAdmin() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos');

    // Hashear la contraseña (admin123)
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // Insertar usuario admin
    await client.query(`
      INSERT INTO "User" (id, email, password, "createdAt", "updatedAt")
      VALUES ($1, $2, $3, NOW(), NOW())
      ON CONFLICT (email) DO NOTHING
    `, ['clx0000000000000000000000001', 'admin@example.com', hashedPassword]);

    console.log('✅ Usuario admin creado');

    // Insertar configuración del local
    await client.query(`
      INSERT INTO "LocalConfig" (id, nombre, whatsapp, "metodosPago", "zonaEntrega", horarios, "templateWsp", "createdAt", "updatedAt")
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
      ON CONFLICT (id) DO NOTHING
    `, [
      '1',
      'Mi Local',
      '54911123456789',
      JSON.stringify(['Transferencia', 'Efectivo', 'Pago en local']),
      'Zona centro',
      'Lun-Vie: 9:00-21:00',
      '¡Hola! Mi nombre es [NOMBRE]\n\n📝 Pedido:\n[PEDIDO]\n\n💰 Total: $[TOTAL]\n📍 Dirección: [DIRECCION]\n📱 Teléfono: [TELEFONO]\n💳 Método de pago: [METODO]\n📋 Notas: [NOTAS]'
    ]);

    console.log('✅ Configuración del local creada');

    console.log('🎉 ¡Todo listo!');
    console.log('\n📝 Credenciales:');
    console.log('   Email: admin@example.com');
    console.log('   Password: admin123');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.end();
  }
}

createAdmin();

