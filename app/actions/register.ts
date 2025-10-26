'use server'

import { query } from '@/lib/db'
import { createUser } from '@/lib/auth'
import { validateInvitation, markInvitationAsUsed } from './invitations'
import { createSession } from '@/lib/session'
import { createLocalForUser } from './auth'
import { redirect } from 'next/navigation'

export async function registerAction(data: {
  code: string
  email: string
  password: string
  confirmPassword: string
  slug: string
}) {
  try {
    // Validar coincidencia de contraseñas
    if (data.password !== data.confirmPassword) {
      return { error: 'Las contraseñas no coinciden' }
    }

    // Validar que el slug sea válido
    if (!data.slug || !/^[a-z0-9-]+$/.test(data.slug)) {
      return { error: 'El slug solo puede contener letras minúsculas, números y guiones' }
    }

    // Validar código de invitación
    const validation = await validateInvitation(data.code)
    
    if (!validation.valid) {
      return { error: validation.error || 'Código inválido' }
    }

    // Verificar que el email no exista
    const existingUser = await query('SELECT id FROM "User" WHERE email = $1', [data.email])
    if (existingUser.rows.length > 0) {
      return { error: 'Este email ya está registrado' }
    }

    // Verificar que el slug no exista
    const existingSlug = await query('SELECT id FROM "Local" WHERE slug = $1', [data.slug])
    if (existingSlug.rows.length > 0) {
      return { error: 'Este slug ya está en uso. Elige otro.' }
    }

    // Crear usuario
    const user = await createUser(data.email, data.password)
    
    // Crear local para el usuario
    const localResult = await createLocalForUser(user.id, data.slug, data.email)
    
    if (!localResult || !localResult.success) {
      return { error: localResult.error || 'Error al crear el local' }
    }

    // Marcar invitación como usada
    await markInvitationAsUsed(data.code, user.id)

    // Iniciar sesión
    await createSession(user.id)

    // redirect() lanza una excepción especial
    redirect('/dashboard')
    
  } catch (error) {
    console.error('Error en registro:', error)
    if (error instanceof Error && error.message === 'NEXT_REDIRECT') {
      throw error
    }
    return { error: 'Error al registrarse. Intenta de nuevo.' }
  }
}

