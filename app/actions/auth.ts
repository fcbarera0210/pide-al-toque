'use server'

import { login, createUser } from '@/lib/auth'
import { createSession, deleteSession } from '@/lib/session'
import { query } from '@/lib/db'
import { redirect } from 'next/navigation'

export async function signInAction(email: string, password: string) {
  try {
    const user = await login(email, password)
    
    if (!user) {
      return { error: 'Credenciales inválidas' }
    }

    console.log('Creando sesión para usuario:', user.id)
    await createSession(user.id)
    console.log('Sesión creada, redirigiendo...')

    // redirect() lanza una excepción especial que no debe ser capturada
    redirect('/dashboard')
  } catch (error) {
    // Si es NEXT_REDIRECT, lanzarlo sin capturar
    if (error instanceof Error && error.message === 'NEXT_REDIRECT') {
      throw error
    }
    console.error('Login error:', error)
    return { error: `Error al iniciar sesión: ${error instanceof Error ? error.message : 'Error desconocido'}` }
  }
}

export async function signUpAction(email: string, password: string) {
  try {
    await createUser(email, password)
    
    return { success: true }
  } catch (error) {
    return { error: 'Error al crear el usuario' }
  }
}

export async function signOutAction() {
  await deleteSession()
  redirect('/login')
}

export async function createLocalForUser(userId: string, slug: string, name: string) {
  try {
    // Verificar si el slug ya existe
    const existing = await query('SELECT id FROM "Local" WHERE slug = $1', [slug])
    
    if (existing.rows.length > 0) {
      return { success: false, error: 'Este slug ya está en uso' }
    }

    // Crear el local
    const result = await query(`
      INSERT INTO "Local" (id, "userId", slug, nombre, whatsapp, "metodosPago", "createdAt", "updatedAt")
      VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5::jsonb, NOW(), NOW())
      RETURNING *
    `, [
      userId,
      slug,
      name,
      '5400000000',
      JSON.stringify(['Transferencia', 'Efectivo'])
    ])

    return { success: true, local: result.rows[0] }
  } catch (error) {
    console.error('Error creando local:', error)
    return { success: false, error: 'Error al crear el local' }
  }
}

