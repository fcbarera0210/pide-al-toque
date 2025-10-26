'use client'

import { useState, useEffect, use } from 'react'
import { useCart } from '../../context/CartContext'

interface Producto {
  id: string
  nombre: string
  descripcion: string | null
  precio: number
  imagen: string | null
  categoriaId: string | null
  categoriaNombre: string | null
}

interface Categoria {
  id: string
  nombre: string
}

interface Local {
  id: string
  nombre: string
  slug: string
  whatsapp: string
  metodosPago: string[]
  zonaEntrega?: string
  horarios?: string
}

export default function LocalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const { addItem } = useCart()
  const [local, setLocal] = useState<Local | null>(null)
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLocalData()
  }, [slug])

  const loadLocalData = async () => {
    try {
      setLoading(true)
      
      // Cargar datos del local
      const localRes = await fetch(`/api/local/${slug}`)
      const localData = await localRes.json()
      
      if (!localData.local) {
        // Local no encontrado
        return
      }
      
      setLocal(localData.local)
      
      // Cargar productos y categorías del local
      const [productosRes, categoriasRes] = await Promise.all([
        fetch(`/api/local/${slug}/productos`),
        fetch(`/api/local/${slug}/categorias`)
      ])
      
      const productosData = await productosRes.json()
      const categoriasData = await categoriasRes.json()
      
      setProductos(productosData.productos || [])
      setCategorias(categoriasData.categorias || [])
    } catch (error) {
      console.error('Error cargando datos del local:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (producto: Producto) => {
    addItem({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
    })
  }

  // Agrupar productos por categoría
  const productosPorCategoria = categorias.map(categoria => ({
    categoria,
    productos: productos.filter(p => p.categoriaId === categoria.id)
  })).filter(grupo => grupo.productos.length > 0)

  const productosSinCategoria = productos.filter(p => !p.categoriaId)
  if (productosSinCategoria.length > 0) {
    productosPorCategoria.push({
      categoria: { id: 'sin-categoria', nombre: 'Otros' },
      productos: productosSinCategoria
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
        <p className="text-zinc-600 dark:text-zinc-400">Cargando...</p>
      </div>
    )
  }

  if (!local) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
            Local no encontrado
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            El local que estás buscando no existe.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-green-600 dark:text-green-500">
              {local.nombre}
            </h1>
            {local.zonaEntrega && (
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                📍 {local.zonaEntrega}
              </p>
            )}
            {local.horarios && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                🕐 {local.horarios}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {productosPorCategoria.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-zinc-600 dark:text-zinc-400">
              No hay productos disponibles en este momento.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {productosPorCategoria.map((grupo) => (
              <section key={grupo.categoria.id}>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
                  {grupo.categoria.nombre}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {grupo.productos.map((producto) => (
                    <div
                      key={producto.id}
                      className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow dark:border-zinc-800 dark:bg-zinc-900"
                    >
                      {producto.imagen && (
                        <div className="relative h-48 w-full overflow-hidden rounded-lg mb-3">
                          <img
                            src={producto.imagen}
                            alt={producto.nombre}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                        {producto.nombre}
                      </h3>
                      {producto.descripcion && (
                        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                          {producto.descripcion}
                        </p>
                      )}
                      <div className="mt-3 flex items-center justify-between">
                        <p className="text-xl font-bold text-green-600 dark:text-green-500">
                          ${producto.precio}
                        </p>
                        <button
                          onClick={() => handleAddToCart(producto)}
                          className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Footer */}
        {local.metodosPago && local.metodosPago.length > 0 && (
          <footer className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">
                Métodos de Pago:
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {Array.isArray(local.metodosPago) 
                  ? local.metodosPago.join(', ')
                  : 'Sin especificar'}
              </p>
            </div>
          </footer>
        )}
      </main>
    </div>
  )
}

