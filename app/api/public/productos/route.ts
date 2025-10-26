import { getPublicProductos } from '@/app/actions/public'
import { NextResponse } from 'next/server'

export async function GET() {
  const result = await getPublicProductos()
  return NextResponse.json(result)
}

