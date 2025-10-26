import { getLocalConfig } from '@/app/actions/public'
import { NextResponse } from 'next/server'

export async function GET() {
  const result = await getLocalConfig()
  return NextResponse.json(result)
}

