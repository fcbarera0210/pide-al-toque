'use client'

import { useState } from 'react'
import Link from 'next/link'
import { signOutAction } from '@/app/actions/auth'

interface NavMenuProps {
  isAdmin: boolean
}

export default function NavMenu({ isAdmin }: NavMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo y título */}
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="text-xl font-bold text-green-600">
              Pide al Toque
            </Link>
            
            {/* Menú Desktop - oculto en mobile */}
            <div className="hidden gap-4 md:flex">
              <Link
                href="/dashboard"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Dashboard
              </Link>
              <Link
                href="/productos"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Productos
              </Link>
              <Link
                href="/categorias"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Categorías
              </Link>
              <Link
                href="/configuracion"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Configuración
              </Link>
              {isAdmin && (
                <Link
                  href="/usuarios"
                  className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  Usuarios
                </Link>
              )}
            </div>
          </div>

          {/* Menú derecho con botón hamburguesa en mobile */}
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-zinc-600 dark:text-zinc-400 md:block">
              Admin
            </span>
            
            {/* Botón hamburguesa para mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-md p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 md:hidden"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

            {/* Botón salir desktop */}
            <form action={signOutAction} className="hidden md:block">
              <button
                type="submit"
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
              >
                Salir
              </button>
            </form>
          </div>
        </div>

        {/* Menú Mobile - slide down cuando está abierto */}
        {isOpen && (
          <div className="border-t border-zinc-200 dark:border-zinc-800 md:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2">
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                Dashboard
              </Link>
              <Link
                href="/productos"
                onClick={() => setIsOpen(false)}
                className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                Productos
              </Link>
              <Link
                href="/categorias"
                onClick={() => setIsOpen(false)}
                className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                Categorías
              </Link>
              <Link
                href="/configuracion"
                onClick={() => setIsOpen(false)}
                className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                Configuración
              </Link>
              {isAdmin && (
                <Link
                  href="/usuarios"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  Usuarios
                </Link>
              )}
              <div className="border-t border-zinc-200 pt-1 dark:border-zinc-800">
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="block w-full rounded-md bg-red-600 px-3 py-2 text-base font-medium text-white hover:bg-red-700 transition-colors"
                  >
                    Salir
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

