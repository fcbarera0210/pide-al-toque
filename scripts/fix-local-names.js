require('dotenv').config();
const { Client } = require('pg');

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos\n');
    
    // Obtener locales actuales
    const { rows: locals } = await client.query('SELECT * FROM "Local" ORDER BY "createdAt"');
    
    for (const local of locals) {
      console.log(`Procesando local: ${local.slug} (${local.userId})`);
      
      // Actualizar nombre basado en el email del usuario
      const { rows: user } = await client.query('SELECT email FROM "User" WHERE id = $1', [local.userId]);
      
      if (user[0]) {
        const email = user[0].email;
        const nombreLocal = email.includes('admin') ? 'NachoMino' : email.split('@')[0];
        
        await client.query(
          'UPDATE "Local" SET nombre = $1 WHERE id = $2',
          [nombreLocal, local.id]
        );
        
        console.log(`  ✅ Actualizado: ${nombreLocal}`);
      }
    }
    
    console.log('\n🎉 Nombres actualizados');
    
    // Verificar resultado
    const { rows: final } = await client.query('SELECT slug, nombre FROM "Local"');
    console.log('\n📊 Locales finales:');
    final.forEach(l => {
      console.log(`  - ${l.nombre} (${l.slug})`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.end();
  }
}

main();

