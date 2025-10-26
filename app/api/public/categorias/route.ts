import { getCategoriasConProductos } from '@/app/actions/public'
import { NextResponse } from 'next/server'

export async function GET() {
  const result = await getCategoriasConProductos()
  return NextResponse.json(result)
}

