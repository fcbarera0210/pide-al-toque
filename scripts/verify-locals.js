require('dotenv').config();
const { Client } = require('pg');

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    
    // Obtener todos los locales
    const { rows: locals } = await client.query('SELECT id, slug, nombre FROM "Local"');
    
    console.log('\n📋 Locales:');
    for (const local of locals) {
      console.log(`  - ${local.nombre} (${local.slug})`);
      console.log(`    ID: ${local.id}`);
      
      // Verificar productos
      const { rows: productos } = await client.query(
        'SELECT COUNT(*) as count FROM "Producto" WHERE "localId" = $1',
        [local.id]
      );
      console.log(`    Productos: ${productos[0].count}`);
      
      // Verificar categorías
      const { rows: categorias } = await client.query(
        'SELECT COUNT(*) as count FROM "Categoria" WHERE "localId" = $1',
        [local.id]
      );
      console.log(`    Categorías: ${categorias[0].count}`);
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.end();
  }
}

main();

