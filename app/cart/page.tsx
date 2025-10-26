'use client'

import { useCart } from '../context/CartContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart()
  const router = useRouter()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
              Tu carrito está vacío
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              Agrega productos para continuar con tu pedido.
            </p>
            <Link
              href="/"
              className="rounded-md bg-green-600 px-6 py-3 text-sm font-medium text-white hover:bg-green-700"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/"
            className="text-green-600 hover:text-green-700 dark:text-green-400"
          >
            ← Volver
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">
          Tu Carrito
        </h1>

        <div className="space-y-4 mb-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex gap-4">
                {item.imagen && (
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    className="h-20 w-20 rounded-lg object-cover"
                  />
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-zinc-900 dark:text-white">
                    {item.nombre}
                  </h3>
                  <p className="text-green-600 dark:text-green-500 font-semibold">
                    ${item.precio} c/u
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                    className="rounded-full border border-zinc-300 w-8 h-8 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-semibold text-zinc-900 dark:text-white">
                    {item.cantidad}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                    className="rounded-full border border-zinc-300 w-8 h-8 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
              <div className="mt-2 text-right text-sm font-semibold text-zinc-900 dark:text-white">
                Subtotal: ${item.precio * item.cantidad}
              </div>
            </div>
          ))}
        </div>

        {/* Resumen */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-zinc-900 dark:text-white">
              Total ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
            <span className="text-2xl font-bold text-green-600 dark:text-green-500">
              ${totalPrice}
            </span>
          </div>
          <button
            onClick={() => router.push('/checkout')}
            className="w-full rounded-md bg-green-600 px-6 py-3 text-sm font-medium text-white hover:bg-green-700"
          >
            Proceder al Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

