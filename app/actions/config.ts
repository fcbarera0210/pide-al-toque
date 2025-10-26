'use server'

import { query } from '@/lib/db'

export async function getLocalConfig() {
  try {
    const result = await query('SELECT * FROM "LocalConfig" LIMIT 1')
    if (result.rows.length > 0) {
      const config = result.rows[0]
      return {
        nombre: config.nombre || '',
        whatsapp: config.whatsapp || '',
        metodosPago: typeof config.metodosPago === 'string' ? JSON.parse(config.metodosPago) : config.metodosPago || [],
        zonaEntrega: config.zonaEntrega || '',
        horarios: config.horarios || '',
        templateWsp: config.templateWsp || '',
      }
    }
    return null
  } catch (error) {
    console.error('Error cargando configuración:', error)
    return null
  }
}

export async function saveLocalConfig(data: {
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
      INSERT INTO "LocalConfig" (id, nombre, whatsapp, "metodosPago", "zonaEntrega", horarios, "templateWsp", "createdAt", "updatedAt")
      VALUES ('1', $1, $2, $3::json, $4, $5, $6, NOW(), NOW())
      ON CONFLICT (id) DO UPDATE SET
        nombre = $1,
        whatsapp = $2,
        "metodosPago" = $3::json,
        "zonaEntrega" = $4,
        horarios = $5,
        "templateWsp" = $6,
        "updatedAt" = NOW()
    `, [
      data.nombre,
      data.whatsapp,
      metodosPagoJson,
      data.zonaEntrega,
      data.horarios,
      data.templateWsp,
    ])

    return { success: true }
  } catch (error) {
    console.error('Error guardando configuración:', error)
    return { error: 'Error al guardar la configuración' }
  }
}

