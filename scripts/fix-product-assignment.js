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
    const { rows: locals } = await client.query('SELECT * FROM "Local" ORDER BY "createdAt"');
    
    console.log('\n📋 Asignando productos y categorías a cada usuario...');
    
    for (const local of locals) {
      // Asignar productos del usuario al local correcto basado en userId
      const { rows: productosUsuario } = await client.query(`
        SELECT p.* FROM "Producto" p
        JOIN "Local" l ON p."localId" = l.id
        WHERE l."userId" = $1
      `, [local.userId]);
      
      console.log(`  Local: ${local.nombre} (${local.slug})`);
      console.log(`    Productos encontrados: ${productosUsuario.length}`);
      
      // Si este local no tiene productos, no hacer nada
      if (productosUsuario.length === 0) {
        console.log(`    ✅ Ya tiene los productos correctos (0)`);
        continue;
      }
      
      // Asignar todos los productos al local correcto
      await client.query(
        'UPDATE "Producto" SET "localId" = $1 WHERE id = ANY($2)',
        [local.id, productosUsuario.map(p => p.id)]
      );
      
      console.log(`    ✅ Productos asignados al local correcto`);
    }
    
    console.log('\n🎉 Reasignación completada');
    
    // Verificar resultado
    const { rows: final } = await client.query(`
      SELECT l.slug, l.nombre, COUNT(p.id) as productos
      FROM "Local" l
      LEFT JOIN "Producto" p ON p."localId" = l.id
      GROUP BY l.id, l.slug, l.nombre
    `);
    
    console.log('\n📊 Estado final:');
    final.forEach(l => {
      console.log(`  - ${l.slug}: ${l.productos} productos`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.end();
  }
}

main();

