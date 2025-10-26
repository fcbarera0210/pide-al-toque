require('dotenv').config();
const { Client } = require('pg');

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    
    console.log('\n📋 Estado actual de la base de datos:\n');
    
    // Obtener todos los usuarios con sus locales
    const { rows: usersWithLocals } = await client.query(`
      SELECT 
        u.id as userId,
        u.email,
        l.id as localId,
        l.slug,
        l.nombre as localNombre,
        COUNT(DISTINCT p.id) as productos,
        COUNT(DISTINCT c.id) as categorias
      FROM "User" u
      LEFT JOIN "Local" l ON l."userId" = u.id
      LEFT JOIN "Producto" p ON p."localId" = l.id
      LEFT JOIN "Categoria" c ON c."localId" = l.id
      GROUP BY u.id, u.email, l.id, l.slug, l.nombre
      ORDER BY u.email
    `);
    
    for (const row of usersWithLocals) {
      console.log(`Usuario: ${row.email}`);
      console.log(`  Local: ${row.localNombre} (${row.slug})`);
      console.log(`  Productos: ${row.productos}`);
      console.log(`  Categorías: ${row.categorias}`);
      console.log('');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.end();
  }
}

main();

