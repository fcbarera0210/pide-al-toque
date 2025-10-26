'use client'

import { useState, useEffect } from 'react'
import { getProductos, createProducto, updateProducto, deleteProducto } from '@/app/actions/productos'
import { getCategorias } from '@/app/actions/categorias'
import { useLocal } from '../locals-context'

interface Producto {
  id: string
  nombre: string
  descripcion: string | null
  precio: number
  imagen: string | null
  stock: boolean
  categoriaId: string | null
  categoriaNombre: string | null
  createdAt: string
}

interface Categoria {
  id: string
  nombre: string
}

export default function ProductosPage() {
  const { local } = useLocal()
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: '',
    stock: true,
    categoriaId: '',
  })

  useEffect(() => {
    if (local?.id) {
      loadData()
    }
  }, [local?.id])

  const loadData = async () => {
    if (!local?.id) return
    
    setLoading(true)
    const [productosResult, categoriasResult] = await Promise.all([
      getProductos(local.id),
      getCategorias(local.id),
    ])
    
    if (productosResult.productos) {
      setProductos(productosResult.productos)
    }
    
    if (categoriasResult.categorias) {
      setCategorias(categoriasResult.categorias)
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
      const result = await updateProducto(local.id, editingId, {
        nombre: formData.nombre,
        descripcion: formData.descripcion || null,
        precio: formData.precio,
        imagen: formData.imagen || null,
        stock: formData.stock,
        categoriaId: formData.categoriaId || null,
      })
      if (result.error) {
        setMessage(`✗ ${result.error}`)
      } else {
        setMessage('✓ Producto actualizado correctamente')
        setShowForm(false)
        setEditingId(null)
        loadData()
      }
    } else {
      // CREATE
      const result = await createProducto(local.id, {
        nombre: formData.nombre,
        descripcion: formData.descripcion || null,
        precio: formData.precio,
        imagen: formData.imagen || null,
        stock: formData.stock,
        categoriaId: formData.categoriaId || null,
      })
      if (result.error) {
        setMessage(`✗ ${result.error}`)
      } else {
        setMessage('✓ Producto creado correctamente')
        setShowForm(false)
        loadData()
      }
    }

    setTimeout(() => setMessage(''), 3000)
  }

  const handleEdit = (producto: Producto) => {
    setFormData({
      nombre: producto.nombre,
      descripcion: producto.descripcion || '',
      precio: producto.precio,
      imagen: producto.imagen || '',
      stock: producto.stock,
      categoriaId: producto.categoriaId || '',
    })
    setEditingId(producto.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!local?.id) return
    
    if (!confirm('¿Estás seguro de eliminar este producto?')) {
      return
    }

    const result = await deleteProducto(local.id, id)
    if (result.error) {
      setMessage(`✗ ${result.error}`)
    } else {
      setMessage('✓ Producto eliminado correctamente')
      loadData()
    }
    setTimeout(() => setMessage(''), 3000)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({
      nombre: '',
      descripcion: '',
      precio: 0,
      imagen: '',
      stock: true,
      categoriaId: '',
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Productos
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Gestiona los productos de tu local.
          </p>
        </div>
        <button
          onClick={() => {
            setShowForm(true)
            setEditingId(null)
            setFormData({
              nombre: '',
              descripcion: '',
              precio: 0,
              imagen: '',
              stock: true,
              categoriaId: '',
            })
          }}
          className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          + Nuevo Producto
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
            {editingId ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Nombre del Producto *
              </label>
              <input
                type="text"
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                required
                autoFocus
              />
            </div>

            <div>
              <label htmlFor="descripcion" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Descripción
              </label>
              <textarea
                id="descripcion"
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                rows={3}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="precio" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Precio *
                </label>
                <input
                  type="number"
                  id="precio"
                  step="0.01"
                  min="0"
                  value={formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: parseFloat(e.target.value) || 0 })}
                  className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  required
                />
              </div>

              <div>
                <label htmlFor="categoriaId" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Categoría
                </label>
                <select
                  id="categoriaId"
                  value={formData.categoriaId}
                  onChange={(e) => setFormData({ ...formData, categoriaId: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                >
                  <option value="">Sin categoría</option>
                  {categorias.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.nombre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="imagen" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                URL de Imagen
              </label>
              <input
                type="url"
                id="imagen"
                value={formData.imagen}
                onChange={(e) => setFormData({ ...formData, imagen: e.target.value })}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                placeholder="https://ejemplo.com/imagen.jpg"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="stock"
                checked={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.checked })}
                className="h-4 w-4 rounded border-zinc-300 text-green-600 focus:ring-green-500"
              />
              <label htmlFor="stock" className="ml-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Producto en stock
              </label>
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

      {/* Lista de Productos */}
      {loading ? (
        <div className="text-center py-12">
          <div className="text-zinc-600 dark:text-zinc-400">Cargando productos...</div>
        </div>
      ) : productos.length === 0 ? (
        <div className="rounded-lg border border-zinc-200 bg-white p-12 text-center shadow dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-zinc-600 dark:text-zinc-400">No hay productos aún. Crea tu primer producto.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {productos.map((producto) => (
            <div
              key={producto.id}
              className="rounded-lg border border-zinc-200 bg-white p-4 shadow dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex gap-4">
                {producto.imagen && (
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="h-24 w-24 rounded-lg object-cover"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                        {producto.nombre}
                      </h3>
                      {producto.descripcion && (
                        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                          {producto.descripcion}
                        </p>
                      )}
                      <div className="mt-2 flex gap-4 text-sm">
                        <span className="font-semibold text-zinc-900 dark:text-white">
                          ${producto.precio}
                        </span>
                        {producto.categoriaNombre && (
                          <span className="text-zinc-600 dark:text-zinc-400">
                            Categoría: {producto.categoriaNombre}
                          </span>
                        )}
                        <span className={producto.stock ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                          {producto.stock ? '✓ En stock' : '✗ Sin stock'}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(producto)}
                        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(producto.id)}
                        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
