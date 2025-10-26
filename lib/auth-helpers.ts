import { cookies } from 'next/headers'
import { query } from './db'

const ADMIN_EMAILS = ['admin@example.com']

export async function isAdminUser(): Promise<boolean> {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('admin_session')?.value

  if (!sessionCookie) {
    return false
  }

  try {
    const userId = sessionCookie
    const { rows } = await query('SELECT email FROM "User" WHERE id = $1', [userId])
    
    if (rows.length === 0) {
      return false
    }

    const userEmail = rows[0].email
    return ADMIN_EMAILS.includes(userEmail)
  } catch (error) {
    console.error('Error verificando admin:', error)
    return false
  }
}

