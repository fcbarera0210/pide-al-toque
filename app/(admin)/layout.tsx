import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { getCurrentUserLocal } from '@/lib/local'
import { isAdminUser } from '@/lib/auth-helpers'
import NavMenu from './NavMenu'
import { LocalsProvider } from './locals-context'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('admin_session')?.value

  if (!sessionCookie) {
    redirect('/login')
  }

  // Obtener el local del usuario
  const local = await getCurrentUserLocal()

  if (!local) {
    redirect('/login')
  }

  // Verificar si es admin
  const isAdmin = await isAdminUser()

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <LocalsProvider local={local}>
        <NavMenu isAdmin={isAdmin} />
        <main className="mx-auto max-w-7xl p-4 sm:p-6">
          {children}
        </main>
      </LocalsProvider>
    </div>
  )
}

