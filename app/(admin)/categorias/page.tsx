'use client'

import { useState, useEffect } from 'react'
import { getCategorias, createCategoria, updateCategoria, deleteCategoria } from '@/app/actions/categorias'
import { useLocal } from '../locals-context'

interface Categoria {
  id: string
  nombre: string
  createdAt: string
  updatedAt: string
}

export default function CategoriasPage() {
  const { local } = useLocal()
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({ nombre: '' })

  useEffect(() => {
    if (local?.id) {
      loadCategorias()
    }
  }, [local?.id])

  const loadCategorias = async () => {
    if (!local?.id) return
    
    setLoading(true)
    const result = await getCategorias(local.id)
    if (result.error) {
      setMessage(`✗ ${result.error}`)
      setTimeout(() => setMessage(''), 3000)
    } else {
      setCategorias(result.categorias || [])
    }
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!local?.id) return
    
    if (!formData.nombre.trim()) {
      setMessage('✗ El nombre es obligatorio')
      setTimeout(() => setMessage(''), 3000)
      return
    }

    setMessage('')
    
    if (editingId) {
      // UPDATE
      const result = await updateCategoria(local.id, editingId, formData.nombre)
      if (result.error) {
        setMessage(`✗ ${result.error}`)
      } else {
        setMessage('✓ Categoría actualizada correctamente')
        setShowForm(false)
        setEditingId(null)
        loadCategorias()
      }
    } else {
      // CREATE
      const result = await createCategoria(local.id, formData.nombre)
      if (result.error) {
        setMessage(`✗ ${result.error}`)
      } else {
        setMessage('✓ Categoría creada correctamente')
        setShowForm(false)
        loadCategorias()
      }
    }
    
    setTimeout(() => setMessage(''), 3000)
  }

  const handleEdit = (categoria: Categoria) => {
    setFormData({ nombre: categoria.nombre })
    setEditingId(categoria.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!local?.id) return
    
    if (!confirm('¿Estás seguro de eliminar esta categoría?')) {
      return
    }

    const result = await deleteCategoria(local.id, id)
    if (result.error) {
      setMessage(`✗ ${result.error}`)
    } else {
      setMessage('✓ Categoría eliminada correctamente')
      loadCategorias()
    }
    setTimeout(() => setMessage(''), 3000)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({ nombre: '' })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Categorías
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Gestiona las categorías de tus productos.
          </p>
        </div>
        <button
          onClick={() => {
            setShowForm(true)
            setEditingId(null)
            setFormData({ nombre: '' })
          }}
          className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          + Nueva Categoría
        </button>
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

      {/* Formulario */}
      {showForm && (
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            {editingId ? 'Editar Categoría' : 'Nueva Categoría'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Nombre de la Categoría
              </label>
              <input
                type="text"
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ nombre: e.target.value })}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                placeholder="Ej: Bebidas, Comidas, Postres..."
                required
                autoFocus
              />
            </div>
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                {editingId ? 'Actualizar' : 'Crear'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de Categorías */}
      {loading ? (
        <div className="text-center py-12">
          <div className="text-zinc-600 dark:text-zinc-400">Cargando categorías...</div>
        </div>
      ) : categorias.length === 0 ? (
        <div className="rounded-lg border border-zinc-200 bg-white p-12 text-center shadow dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-zinc-600 dark:text-zinc-400">
            No hay categorías aún. Crea tu primera categoría.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {categorias.map((categoria) => (
            <div
              key={categoria.id}
              className="rounded-lg border border-zinc-200 bg-white p-4 shadow dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    {categoria.nombre}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Creada: {new Date(categoria.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(categoria)}
                    className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(categoria.id)}
                    className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
