import { query } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const result = await query('SELECT * FROM "Local" WHERE slug = $1', [slug])
    
    if (result.rows.length === 0) {
      return NextResponse.json({ local: null, error: 'Local no encontrado' }, { status: 404 })
    }
    
    const local = result.rows[0]
    
    // Parsear metodosPago si es string
    if (typeof local.metodosPago === 'string') {
      local.metodosPago = JSON.parse(local.metodosPago)
    }
    
    return NextResponse.json({ local })
  } catch (error) {
    console.error('Error cargando local:', error)
    return NextResponse.json({ error: 'Error al cargar el local' }, { status: 500 })
  }
}

