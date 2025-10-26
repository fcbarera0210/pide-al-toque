require('dotenv').config();
const { Client } = require('pg');

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    
    const { rows } = await client.query(`
      SELECT 
        l.*, 
        u.email as "userEmail"
      FROM "Local" l
      JOIN "User" u ON l."userId" = u.id
    `);
    
    console.log('\n📋 Locales creados:\n');
    rows.forEach((local, index) => {
      console.log(`${index + 1}. ${local.nombre}`);
      console.log(`   Email: ${local.userEmail}`);
      console.log(`   Slug: ${local.slug}`);
      console.log(`   URL pública: /local/${local.slug}`);
      console.log('');
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.end();
  }
}

main();

