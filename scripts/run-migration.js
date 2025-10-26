require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos');

    // Leer el archivo SQL
    const sql = fs.readFileSync('database/migration.sql', 'utf8');
    
    // Ejecutar la migración
    console.log('🔄 Ejecutando migración...');
    await client.query(sql);
    
    console.log('✅ Migración completada exitosamente');
    console.log('\n📊 Verificando datos...');
    
    // Verificar datos
    const { rows: users } = await client.query('SELECT * FROM "User"');
    const { rows: locals } = await client.query('SELECT * FROM "Local"');
    
    console.log(`   Usuarios: ${users.length}`);
    console.log(`   Locales: ${locals.length}`);
    
    if (locals.length > 0) {
      console.log('\n📝 Locales creados:');
      locals.forEach(l => {
        console.log(`   - ${l.nombre} (slug: ${l.slug})`);
      });
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();

