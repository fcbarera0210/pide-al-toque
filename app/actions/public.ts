'use server'

import { query } from '@/lib/db'

export async function getPublicProductos() {
  try {
    const result = await query(`
      SELECT p.*, c.nombre as "categoriaNombre" 
      FROM "Producto" p 
      LEFT JOIN "Categoria" c ON p."categoriaId" = c.id 
      WHERE p.stock = true
      ORDER BY c.nombre ASC, p.nombre ASC
    `)
    return { productos: result.rows }
  } catch (error) {
    console.error('Error cargando productos públicos:', error)
    return { productos: [] }
  }
}

export async function getCategoriasConProductos() {
  try {
    const result = await query(`
      SELECT DISTINCT c.id, c.nombre
      FROM "Categoria" c
      INNER JOIN "Producto" p ON p."categoriaId" = c.id
      WHERE p.stock = true
      ORDER BY c.nombre ASC
    `)
    return { categorias: result.rows }
  } catch (error) {
    console.error('Error cargando categorías con productos:', error)
    return { categorias: [] }
  }
}

export async function getLocalConfig() {
  try {
    const result = await query('SELECT * FROM "LocalConfig" LIMIT 1')
    if (result.rows.length > 0) {
      return { config: result.rows[0] }
    }
    return { config: null }
  } catch (error) {
    console.error('Error cargando configuración:', error)
    return { config: null }
  }
}

