import { query } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    
    // Primero obtener el local
    const localResult = await query('SELECT id FROM "Local" WHERE slug = $1', [slug])
    
    if (localResult.rows.length === 0) {
      return NextResponse.json({ categorias: [] })
    }
    
    const localId = localResult.rows[0].id
    
    // Obtener categorías que tienen productos
    const result = await query(`
      SELECT DISTINCT c.id, c.nombre
      FROM "Categoria" c
      INNER JOIN "Producto" p ON p."categoriaId" = c.id
      WHERE c."localId" = $1 AND p.stock = true
      ORDER BY c.nombre ASC
    `, [localId])
    
    return NextResponse.json({ categorias: result.rows })
  } catch (error) {
    console.error('Error cargando categorías:', error)
    return NextResponse.json({ categorias: [] })
  }
}

