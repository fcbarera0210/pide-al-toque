'use client'

import { useCart } from '../context/CartContext'
import Link from 'next/link'

export function CartButton() {
  const { totalItems } = useCart()

  if (totalItems === 0) return null

  return (
    <Link
      href="/cart"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 shadow-lg transition-all hover:bg-green-700"
    >
      <svg
        className="h-6 w-6 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      <span className="font-semibold text-white">
        Ver Carrito ({totalItems})
      </span>
    </Link>
  )
}

