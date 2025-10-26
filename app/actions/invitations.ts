'use server'

import { query } from '@/lib/db'

interface Invitation {
  id: string
  code: string
  email?: string
  used: boolean
  usedById?: string
  expiresAt: Date
  createdAt: Date
}

export async function createInvitation(email?: string) {
  try {
    // Generar código único
    const code = Math.random().toString(36).substring(2, 10).toUpperCase()
    
    // Expira en 7 días
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)
    
    const result = await query(`
      INSERT INTO "Invitation" (id, code, email, "expiresAt", "createdAt", "updatedAt")
      VALUES (gen_random_uuid()::text, $1, $2, $3, NOW(), NOW())
      RETURNING *
    `, [code, email || null, expiresAt])
    
    return { invitation: result.rows[0], success: true }
  } catch (error) {
    console.error('Error creando invitación:', error)
    return { error: 'Error al crear la invitación' }
  }
}

export async function getInvitations(localId: string) {
  try {
    // Obtener invitaciones del administrador (a través de su local)
    const result = await query(`
      SELECT i.*, u.email as "userEmail"
      FROM "Invitation" i
      LEFT JOIN "User" u ON i."usedById" = u.id
      ORDER BY i."createdAt" DESC
    `)
    
    return { invitations: result.rows }
  } catch (error) {
    console.error('Error cargando invitaciones:', error)
    return { invitations: [], error: 'Error al cargar las invitaciones' }
  }
}

export async function deleteInvitation(id: string) {
  try {
    const result = await query('DELETE FROM "Invitation" WHERE id = $1 RETURNING *', [id])
    
    if (result.rows.length === 0) {
      return { error: 'Invitación no encontrada' }
    }
    
    return { success: true }
  } catch (error) {
    console.error('Error eliminando invitación:', error)
    return { error: 'Error al eliminar la invitación' }
  }
}

export async function validateInvitation(code: string) {
  try {
    const result = await query('SELECT * FROM "Invitation" WHERE code = $1', [code])
    
    if (result.rows.length === 0) {
      return { valid: false, error: 'Código de invitación inválido' }
    }
    
    const invitation = result.rows[0]
    
    if (invitation.used) {
      return { valid: false, error: 'Este código de invitación ya fue usado' }
    }
    
    if (new Date(invitation.expiresAt) < new Date()) {
      return { valid: false, error: 'Este código de invitación ha expirado' }
    }
    
    return { valid: true, invitation }
  } catch (error) {
    console.error('Error validando invitación:', error)
    return { valid: false, error: 'Error al validar el código' }
  }
}

export async function markInvitationAsUsed(code: string, userId: string) {
  try {
    await query(`
      UPDATE "Invitation" 
      SET used = true, "usedById" = $2, "updatedAt" = NOW()
      WHERE code = $1
    `, [code, userId])
    
    return { success: true }
  } catch (error) {
    console.error('Error marcando invitación:', error)
    return { error: 'Error al marcar la invitación' }
  }
}

