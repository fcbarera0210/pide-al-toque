import { cookies } from 'next/headers'

export interface Session {
  user: {
    id: string
    email: string
  }
}

const SESSION_COOKIE_NAME = 'admin_session'

export async function createSession(userId: string): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies()
  const userId = cookieStore.get(SESSION_COOKIE_NAME)?.value

  if (!userId) {
    return null
  }

  // Import here to avoid circular dependency
  const { getUserById } = await import('./auth')
  const user = await getUserById(userId)

  if (!user) {
    return null
  }

  return {
    user,
  }
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE_NAME)
}

