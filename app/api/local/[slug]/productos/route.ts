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
      return NextResponse.json({ productos: [] })
    }
    
    const localId = localResult.rows[0].id
    
    // Obtener productos del local
    const result = await query(`
      SELECT p.*, c.nombre as "categoriaNombre" 
      FROM "Producto" p 
      LEFT JOIN "Categoria" c ON p."categoriaId" = c.id 
      WHERE p."localId" = $1 AND p.stock = true
      ORDER BY p.nombre ASC
    `, [localId])
    
    return NextResponse.json({ productos: result.rows })
  } catch (error) {
    console.error('Error cargando productos:', error)
    return NextResponse.json({ productos: [] })
  }
}

