import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import NavMenu from './NavMenu'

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

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <NavMenu />
      <main className="mx-auto max-w-7xl p-4 sm:p-6">
        {children}
      </main>
    </div>
  )
}

