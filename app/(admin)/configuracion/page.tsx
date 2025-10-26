'use client'

import { useState, useEffect } from 'react'
import { getLocalConfig, saveLocalConfig } from '@/app/actions/config'
import { useLocal } from '../locals-context'

interface LocalConfig {
  nombre: string
  whatsapp: string
  metodosPago: string[]
  zonaEntrega: string
  horarios: string
  templateWsp: string
}

export default function ConfiguracionPage() {
  const { local } = useLocal()
  const [config, setConfig] = useState<LocalConfig>({
    nombre: '',
    whatsapp: '',
    metodosPago: ['Transferencia', 'Efectivo', 'Pago en local'],
    zonaEntrega: '',
    horarios: '',
    templateWsp: '¡Hola! Mi nombre es [NOMBRE]\n\n📝 Pedido:\n[PEDIDO]\n\n💰 Total: $[TOTAL]\n📍 Dirección: [DIRECCION]\n📱 Teléfono: [TELEFONO]\n💳 Método de pago: [METODO]\n📋 Notas: [NOTAS]',
  })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (local?.id) {
      loadConfig()
    }
  }, [local?.id])

  const loadConfig = async () => {
    if (!local?.id) return
    
    setLoading(true)
    try {
      const data = await getLocalConfig(local.id)
      if (data) {
        setConfig(data)
        setMessage('✓ Configuración cargada desde la base de datos')
        setTimeout(() => setMessage(''), 3000)
      } else {
        setMessage('No hay configuración guardada aún')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error cargando configuración:', error)
      setMessage('Error al cargar la configuración')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!local?.id) return
    
    setSaving(true)
    setMessage('')

    const result = await saveLocalConfig(local.id, config)
    
    if (result.success) {
      setMessage('✓ Configuración guardada correctamente')
      setTimeout(() => setMessage(''), 3000)
    } else {
      setMessage(`✗ Error: ${result.error}`)
    }
    setSaving(false)
  }

  const addMetodoPago = () => {
    setConfig({
      ...config,
      metodosPago: [...config.metodosPago, '']
    })
  }

  const removeMetodoPago = (index: number) => {
    const newMetodos = config.metodosPago.filter((_, i) => i !== index)
    setConfig({
      ...config,
      metodosPago: newMetodos
    })
  }

  const updateMetodoPago = (index: number, value: string) => {
    const newMetodos = [...config.metodosPago]
    newMetodos[index] = value
    setConfig({
      ...config,
      metodosPago: newMetodos
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Configuración del Local
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Configura la información de tu local comercial para que los clientes puedan realizar pedidos.
        </p>
      </div>

      {message && (
        <div className={`rounded-lg px-4 py-3 ${
          message.includes('✓') 
            ? 'bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
            : 'bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información Básica */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Información Básica
          </h2>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Nombre del Local
              </label>
              <input
                type="text"
                id="nombre"
                value={config.nombre}
                onChange={(e) => setConfig({ ...config, nombre: e.target.value })}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                placeholder="Mi Restaurante"
                required
              />
            </div>

            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Número de WhatsApp
              </label>
              <input
                type="text"
                id="whatsapp"
                value={config.whatsapp}
                onChange={(e) => setConfig({ ...config, whatsapp: e.target.value })}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                placeholder="54911123456789"
                required
              />
              <p className="mt-1 text-xs text-zinc-500">
                Formato: código de país + número (sin espacios ni símbolos)
              </p>
            </div>
          </div>
        </div>

        {/* Métodos de Pago */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Métodos de Pago
          </h2>
          
          <div className="space-y-2">
            {config.metodosPago.map((metodo, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={metodo}
                  onChange={(e) => updateMetodoPago(index, e.target.value)}
                  className="flex-1 rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  placeholder="Ej: Transferencia bancaria"
                  required
                />
                {config.metodosPago.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      removeMetodoPago(index)
                    }}
                    className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700 transition-colors"
                  >
                    Eliminar
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                addMetodoPago()
              }}
              className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            >
              + Agregar Método
            </button>
          </div>
        </div>

        {/* Zona y Horarios */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Zona de Entrega y Horarios
          </h2>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="zonaEntrega" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Zona de Entrega
              </label>
              <input
                type="text"
                id="zonaEntrega"
                value={config.zonaEntrega}
                onChange={(e) => setConfig({ ...config, zonaEntrega: e.target.value })}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                placeholder="Zona centro, CABA"
              />
            </div>

            <div>
              <label htmlFor="horarios" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Horarios de Atención
              </label>
              <input
                type="text"
                id="horarios"
                value={config.horarios}
                onChange={(e) => setConfig({ ...config, horarios: e.target.value })}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                placeholder="Lun-Vie: 9:00-21:00, Sáb-Dom: 10:00-22:00"
              />
            </div>
          </div>
        </div>

        {/* Template de WhatsApp */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Plantilla de Mensaje WhatsApp
          </h2>
          
          <div>
            <label htmlFor="templateWsp" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Mensaje que recibirán cuando un cliente envíe su pedido
            </label>
            <textarea
              id="templateWsp"
              value={config.templateWsp}
              onChange={(e) => setConfig({ ...config, templateWsp: e.target.value })}
              rows={8}
              className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white font-mono text-sm"
              required
            />
            <p className="mt-2 text-xs text-zinc-500">
              Variables disponibles: [NOMBRE], [PEDIDO], [TOTAL], [DIRECCION], [TELEFONO], [METODO], [NOTAS]
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button
            type="submit"
            disabled={loading || saving}
            className="rounded-md bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Cargando...' : saving ? 'Guardando...' : 'Guardar Configuración'}
          </button>
        </div>
      </form>
    </div>
  )
}
