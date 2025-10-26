import { Client } from 'pg'

let client: Client | null = null
let connecting = false

async function getDbClient() {
  if (client) {
    return client
  }
  
  if (connecting) {
    // Esperar a que termine la conexión anterior
    await new Promise(resolve => setTimeout(resolve, 100))
    return getDbClient()
  }
  
  connecting = true
  
  try {
    client = new Client({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    })
    
    await client.connect()
    console.log('✅ Cliente de DB conectado')
  } catch (error) {
    console.error('❌ Error conectando a DB:', error)
    client = null
    throw error
  } finally {
    connecting = false
  }
  
  return client
}

export async function query(text: string, params?: any[]) {
  try {
    const db = await getDbClient()
    return await db.query(text, params)
  } catch (error: any) {
    // Si hay error de conexión, intentar reconectar
    if (error.code === '57P03' || error.message?.includes('not queryable')) {
      console.log('⚠️ Reconectando a la base de datos...')
      client = null
      const db = await getDbClient()
      return await db.query(text, params)
    }
    throw error
  }
}

