'use server'

import { query } from '@/lib/db'

export async function getProductos(localId: string) {
  try {
    const result = await query(`
      SELECT p.*, c.nombre as "categoriaNombre" 
      FROM "Producto" p 
      LEFT JOIN "Categoria" c ON p."categoriaId" = c.id 
      WHERE p."localId" = $1
      ORDER BY p.nombre ASC
    `, [localId])
    return { productos: result.rows }
  } catch (error) {
    console.error('Error cargando productos:', error)
    return { productos: [], error: 'Error al cargar los productos' }
  }
}

export async function getProducto(id: string) {
  try {
    const result = await query('SELECT * FROM "Producto" WHERE id = $1', [id])
    if (result.rows.length === 0) {
      return { error: 'Producto no encontrado' }
    }
    return { producto: result.rows[0] }
  } catch (error) {
    console.error('Error cargando producto:', error)
    return { error: 'Error al cargar el producto' }
  }
}

export async function createProducto(localId: string, data: {
  nombre: string
  descripcion: string | null
  precio: number
  imagen: string | null
  stock: boolean
  categoriaId: string | null
}) {
  try {
    if (!data.nombre || data.nombre.trim() === '') {
      return { error: 'El nombre del producto es obligatorio' }
    }

    if (data.precio < 0) {
      return { error: 'El precio no puede ser negativo' }
    }

    const result = await query(`
      INSERT INTO "Producto" (id, "localId", nombre, descripcion, precio, imagen, stock, "categoriaId", "createdAt", "updatedAt")
      VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
      RETURNING *
    `, [
      localId,
      data.nombre.trim(),
      data.descripcion || null,
      data.precio,
      data.imagen || null,
      data.stock,
      data.categoriaId || null,
    ])

    return { producto: result.rows[0], success: true }
  } catch (error) {
    console.error('Error creando producto:', error)
    return { error: 'Error al crear el producto' }
  }
}

export async function updateProducto(
  localId: string,
  id: string,
  data: {
    nombre: string
    descripcion: string | null
    precio: number
    imagen: string | null
    stock: boolean
    categoriaId: string | null
  }
) {
  try {
    if (!data.nombre || data.nombre.trim() === '') {
      return { error: 'El nombre del producto es obligatorio' }
    }

    if (data.precio < 0) {
      return { error: 'El precio no puede ser negativo' }
    }

    const result = await query(`
      UPDATE "Producto" 
      SET nombre = $1, 
          descripcion = $2, 
          precio = $3, 
          imagen = $4, 
          stock = $5, 
          "categoriaId" = $6,
          "updatedAt" = NOW()
      WHERE id = $7 AND "localId" = $8
      RETURNING *
    `, [
      data.nombre.trim(),
      data.descripcion || null,
      data.precio,
      data.imagen || null,
      data.stock,
      data.categoriaId || null,
      id,
      localId,
    ])

    if (result.rows.length === 0) {
      return { error: 'Producto no encontrado' }
    }

    return { producto: result.rows[0], success: true }
  } catch (error) {
    console.error('Error actualizando producto:', error)
    return { error: 'Error al actualizar el producto' }
  }
}

export async function deleteProducto(localId: string, id: string) {
  try {
    const result = await query('DELETE FROM "Producto" WHERE id = $1 AND "localId" = $2 RETURNING *', [id, localId])

    if (result.rows.length === 0) {
      return { error: 'Producto no encontrado' }
    }

    return { success: true }
  } catch (error) {
    console.error('Error eliminando producto:', error)
    return { error: 'Error al eliminar el producto' }
  }
}

