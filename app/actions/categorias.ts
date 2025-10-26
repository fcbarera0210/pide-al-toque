'use server'

import { query } from '@/lib/db'

export async function getCategorias(localId: string) {
  try {
    const result = await query('SELECT * FROM "Categoria" WHERE "localId" = $1 ORDER BY nombre ASC', [localId])
    return { categorias: result.rows }
  } catch (error) {
    console.error('Error cargando categorías:', error)
    return { categorias: [], error: 'Error al cargar las categorías' }
  }
}

export async function createCategoria(localId: string, nombre: string) {
  try {
    if (!nombre || nombre.trim() === '') {
      return { error: 'El nombre de la categoría es obligatorio' }
    }

    const result = await query(`
      INSERT INTO "Categoria" (id, "localId", nombre, "createdAt", "updatedAt")
      VALUES (gen_random_uuid()::text, $1, $2, NOW(), NOW())
      RETURNING *
    `, [localId, nombre.trim()])

    return { categoria: result.rows[0], success: true }
  } catch (error) {
    console.error('Error creando categoría:', error)
    return { error: 'Error al crear la categoría' }
  }
}

export async function updateCategoria(localId: string, id: string, nombre: string) {
  try {
    if (!nombre || nombre.trim() === '') {
      return { error: 'El nombre de la categoría es obligatorio' }
    }

    const result = await query(`
      UPDATE "Categoria" 
      SET nombre = $1, "updatedAt" = NOW()
      WHERE id = $2 AND "localId" = $3
      RETURNING *
    `, [nombre.trim(), id, localId])

    if (result.rows.length === 0) {
      return { error: 'Categoría no encontrada' }
    }

    return { categoria: result.rows[0], success: true }
  } catch (error) {
    console.error('Error actualizando categoría:', error)
    return { error: 'Error al actualizar la categoría' }
  }
}

export async function deleteCategoria(localId: string, id: string) {
  try {
    // Verificar si hay productos asociados
    const productos = await query('SELECT COUNT(*) as count FROM "Producto" WHERE "categoriaId" = $1', [id])
    
    if (parseInt(productos.rows[0].count) > 0) {
      return { error: 'No se puede eliminar la categoría porque tiene productos asociados' }
    }

    const result = await query('DELETE FROM "Categoria" WHERE id = $1 AND "localId" = $2 RETURNING *', [id, localId])

    if (result.rows.length === 0) {
      return { error: 'Categoría no encontrada' }
    }

    return { success: true }
  } catch (error) {
    console.error('Error eliminando categoría:', error)
    return { error: 'Error al eliminar la categoría' }
  }
}
