require('dotenv').config();
const { Client } = require('pg');
const bcrypt = require('bcryptjs');

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos');

    const email = process.argv[2] || 'kroobs0210@gmail.com';
    const password = process.argv[3] || '0210Gracias';

    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Verificar si el usuario ya existe
    const existing = await client.query('SELECT id FROM "User" WHERE email = $1', [email]);
    
    if (existing.rows.length > 0) {
      // Actualizar contraseña
      await client.query(`
        UPDATE "User" 
        SET password = $1, "updatedAt" = NOW() 
        WHERE email = $2
      `, [hashedPassword, email]);
      console.log('✅ Usuario existente actualizado');
    } else {
      // Crear nuevo usuario
      await client.query(`
        INSERT INTO "User" (id, email, password, "createdAt", "updatedAt")
        VALUES (gen_random_uuid()::text, $1, $2, NOW(), NOW())
      `, [email, hashedPassword]);
      console.log('✅ Usuario creado exitosamente');
    }

    console.log('\n📝 Credenciales:');
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();

