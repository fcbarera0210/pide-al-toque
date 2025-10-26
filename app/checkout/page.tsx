'use client'

import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { useRouter } from 'next/navigation'

interface LocalConfig {
  nombre: string
  whatsapp: string
  metodosPago: string
  templateWsp?: string
}

export default function CheckoutPage() {
  const { items, totalPrice, totalItems, clearCart } = useCart()
  const router = useRouter()
  const [config, setConfig] = useState<LocalConfig | null>(null)
  const [formData, setFormData] = useState({
    nombre: '',
    direccion: '',
    telefono: '',
    metodoPago: '',
    notas: '',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadConfig()
    if (items.length === 0) {
      router.push('/')
    }
  }, [])

  const loadConfig = async () => {
    try {
      const res = await fetch('/api/public/config')
      const data = await res.json()
      setConfig(data.config)
      if (data.config?.metodosPago) {
        const metodos = typeof data.config.metodosPago === 'string' 
          ? JSON.parse(data.config.metodosPago)
          : data.config.metodosPago
        setFormData(prev => ({ ...prev, metodoPago: metodos[0] || '' }))
      }
    } catch (error) {
      console.error('Error cargando configuración:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Construir mensaje
      const pedido = items.map(item => `${item.nombre} x${item.cantidad}`).join('\n')
      
      // Reemplazar variables en template
      const template = config?.templateWsp || 'Pedido de [NOMBRE]'
      let mensaje = template
        .replace('[NOMBRE]', formData.nombre)
        .replace('[PEDIDO]', pedido)
        .replace('[TOTAL]', totalPrice.toString())
        .replace('[DIRECCION]', formData.direccion)
        .replace('[TELEFONO]', formData.telefono)
        .replace('[METODO]', formData.metodoPago)
        .replace('[NOTAS]', formData.notas || 'Sin notas')

      // Crear link de WhatsApp
      const whatsappNumber = config?.whatsapp || ''
      const encodedMessage = encodeURIComponent(mensaje)
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

      // Abrir WhatsApp
      window.open(whatsappUrl, '_blank')
      
      // Limpiar carrito después de enviar
      clearCart()
      
      // Redirigir después de un momento
      setTimeout(() => {
        router.push('/?success=true')
      }, 1000)
    } catch (error) {
      console.error('Error:', error)
      setLoading(false)
    }
  }

  const metodosPago = config?.metodosPago 
    ? (typeof config.metodosPago === 'string' ? JSON.parse(config.metodosPago) : config.metodosPago)
    : []

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="text-green-600 hover:text-green-700 dark:text-green-400"
          >
            ← Volver
          </button>
        </div>

        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">
          Finalizar Pedido
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Resumen del pedido */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
              Resumen del Pedido
            </h2>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {item.nombre} x{item.cantidad}
                  </span>
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    ${item.precio * item.cantidad}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 flex justify-between">
              <span className="text-lg font-semibold text-zinc-900 dark:text-white">
                Total
              </span>
              <span className="text-2xl font-bold text-green-600 dark:text-green-500">
                ${totalPrice}
              </span>
            </div>
          </div>

          {/* Formulario */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
              Información de Entrega
            </h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  required
                />
              </div>

              <div>
                <label htmlFor="direccion" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Dirección de entrega *
                </label>
                <input
                  type="text"
                  id="direccion"
                  value={formData.direccion}
                  onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                  className="w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  required
                />
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Teléfono de contacto *
                </label>
                <input
                  type="tel"
                  id="telefono"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  className="w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  required
                />
              </div>

              <div>
                <label htmlFor="metodoPago" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Método de pago *
                </label>
                <select
                  id="metodoPago"
                  value={formData.metodoPago}
                  onChange={(e) => setFormData({ ...formData, metodoPago: e.target.value })}
                  className="w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  required
                >
                  {metodosPago.map((metodo: string) => (
                    <option key={metodo} value={metodo}>
                      {metodo}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="notas" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  Notas adicionales (opcional)
                </label>
                <textarea
                  id="notas"
                  value={formData.notas}
                  onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                  rows={3}
                  className="w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-green-600 px-6 py-3 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Enviando...' : 'Enviar Pedido por WhatsApp'}
          </button>
        </form>
      </div>
    </div>
  )
}

