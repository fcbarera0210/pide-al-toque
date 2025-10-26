import { Client } from 'pg'

let client: Client | null = null

async function getDbClient() {
  if (!client) {
    client = new Client({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    })
    await client.connect()
  }
  return client
}

export async function query(text: string, params?: any[]) {
  const db = await getDbClient()
  return db.query(text, params)
}

