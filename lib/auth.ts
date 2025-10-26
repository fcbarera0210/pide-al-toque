import { query } from './db'
import bcrypt from 'bcryptjs'

export interface User {
  id: string
  email: string
}

export async function login(email: string, password: string): Promise<User | null> {
  try {
    const result = await query('SELECT * FROM "User" WHERE email = $1', [email])
    
    if (result.rows.length === 0) {
      console.log('No se encontró usuario con email:', email)
      return null
    }

    const user = result.rows[0]
    console.log('Usuario encontrado:', user.email)
    
    const isPasswordValid = await bcrypt.compare(password, user.password)
    
    if (!isPasswordValid) {
      console.log('Contraseña inválida')
      return null
    }

    console.log('Login exitoso')
    return {
      id: user.id,
      email: user.email,
    }
  } catch (error) {
    console.error('Login error:', error)
    return null
  }
}

export async function createUser(email: string, password: string): Promise<User> {
  const hashedPassword = await bcrypt.hash(password, 10)
  
  const result = await query(
    'INSERT INTO "User" (id, email, password, "createdAt", "updatedAt") VALUES (gen_random_uuid()::text, $1, $2, NOW(), NOW()) RETURNING *',
    [email, hashedPassword]
  )

  return {
    id: result.rows[0].id,
    email: result.rows[0].email,
  }
}

export async function getUserById(id: string): Promise<User | null> {
  try {
    const result = await query('SELECT * FROM "User" WHERE id = $1', [id])
    
    if (result.rows.length === 0) {
      return null
    }

    return {
      id: result.rows[0].id,
      email: result.rows[0].email,
    }
  } catch (error) {
    console.error('getUserById error:', error)
    return null
  }
}
