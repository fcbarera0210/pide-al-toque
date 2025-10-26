'use server'

import { isAdminUser } from '@/lib/auth-helpers'

export async function checkAdminAccess() {
  return await isAdminUser()
}

