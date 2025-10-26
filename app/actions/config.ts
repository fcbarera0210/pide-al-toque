'use server'

import { query } from '@/lib/db'

export async function getLocalConfig(localId: string) {
  try {
    const result = await query('SELECT * FROM "Local" WHERE id = $1', [localId])
    
    if (result.rows.length === 0) {
      return null
    }
    
    const local = result.rows[0]
    const metodosPago = typeof local.metodosPago === 'string' ? JSON.parse(local.metodosPago) : local.metodosPago
    
    return {
      nombre: local.nombre,
      whatsapp: local.whatsapp,
      metodosPago: metodosPago || [],
      zonaEntrega: local.zonaEntrega || '',
      horarios: local.horarios || '',
      templateWsp: local.templateWsp || '',
    }
  } catch (error) {
    console.error('Error cargando configuración:', error)
    return null
  }
}

export async function saveLocalConfig(localId: string, data: {
  nombre: string
  whatsapp: string
  metodosPago: string[]
  zonaEntrega: string
  horarios: string
  templateWsp: string
}) {
  try {
    const metodosPagoJson = JSON.stringify(data.metodosPago)
    
    const result = await query(`
      UPDATE "Local" 
      SET 
        nombre = $1,
        whatsapp = $2,
        "metodosPago" = $3::jsonb,
        "zonaEntrega" = $4,
        horarios = $5,
        "templateWsp" = $6,
        "updatedAt" = NOW()
      WHERE id = $7
      RETURNING *
    `, [
      data.nombre,
      data.whatsapp,
      metodosPagoJson,
      data.zonaEntrega,
      data.horarios,
      data.templateWsp,
      localId,
    ])

    if (result.rows.length === 0) {
      return { error: 'Local no encontrado' }
    }

    return { success: true }
  } catch (error) {
    console.error('Error guardando configuración:', error)
    return { error: 'Error al guardar la configuración' }
  }
}
