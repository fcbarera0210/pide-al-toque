import { query } from './db'
import { cookies } from 'next/headers'

export async function getCurrentUserLocal() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('admin_session')?.value

  if (!sessionCookie) {
    return null
  }

  try {
    // La cookie contiene directamente el userId
    const userId = sessionCookie

    // Obtener el local del usuario
    const { rows: localRows } = await query(
      'SELECT * FROM "Local" WHERE "userId" = $1 LIMIT 1',
      [userId]
    )

    if (localRows.length === 0) {
      return null
    }

    const local = localRows[0]
    
    // Parsear metodosPago si es string
    if (typeof local.metodosPago === 'string') {
      local.metodosPago = JSON.parse(local.metodosPago)
    }

    return local
  } catch (error) {
    console.error('Error obteniendo local del usuario:', error)
    return null
  }
}

export async function getCurrentUserEmail(): Promise<string | null> {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('admin_session')?.value

  if (!sessionCookie) {
    return null
  }

  try {
    const userId = sessionCookie
    const { rows } = await query('SELECT email FROM "User" WHERE id = $1', [userId])
    
    if (rows.length === 0) {
      return null
    }

    return rows[0].email
  } catch (error) {
    console.error('Error obteniendo email del usuario:', error)
    return null
  }
}

