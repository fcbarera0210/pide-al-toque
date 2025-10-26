'use server'

import { login, createUser } from '@/lib/auth'
import { createSession, deleteSession } from '@/lib/session'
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

