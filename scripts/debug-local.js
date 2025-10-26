require('dotenv').config();
const { Client } = require('pg');

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    
    // Verificar locales
    console.log('\n📋 Locales en base de datos:');
    const { rows: locals } = await client.query('SELECT * FROM "Local"');
    console.log(`Total: ${locals.length}`);
    locals.forEach(l => {
      console.log(`  - ${l.slug}: ${l.nombre}`);
    });
    
    // Verificar productos
    console.log('\n📋 Productos:');
    const { rows: productos } = await client.query('SELECT id, nombre, "localId" FROM "Producto"');
    console.log(`Total: ${productos.length}`);
    productos.forEach(p => {
      console.log(`  - ${p.nombre} (localId: ${p.localId || 'NULL'})`);
    });
    
    // Verificar categorías
    console.log('\n📋 Categorías:');
    const { rows: categorias } = await client.query('SELECT id, nombre, "localId" FROM "Categoria"');
    console.log(`Total: ${categorias.length}`);
    categorias.forEach(c => {
      console.log(`  - ${c.nombre} (localId: ${c.localId || 'NULL'})`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.end();
  }
}

main();

