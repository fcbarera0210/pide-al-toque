'use client'

import { useState, useEffect } from 'react'
import { createInvitation, getInvitations, deleteInvitation } from '@/app/actions/invitations'
import { checkAdminAccess } from '@/app/actions/admin'
import { useLocal } from '../locals-context'

interface Invitation {
  id: string
  code: string
  email?: string
  used?: boolean
  usedById?: string
  userEmail?: string
  expiresAt: string
  createdAt: string
}

export default function UsuariosPage() {
  const { local } = useLocal()
  const [invitations, setInvitations] = useState<Invitation[]>([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [email, setEmail] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    checkAdminAccess().then(admin => {
      if (!admin) {
        window.location.href = '/dashboard'
      } else {
        setIsAdmin(true)
      }
    })
  }, [])

  useEffect(() => {
    if (local?.id && isAdmin) {
      loadInvitations()
    }
  }, [local?.id, isAdmin])

  const loadInvitations = async () => {
    if (!local?.id) return
    
    setLoading(true)
    const result = await getInvitations(local.id)
    
    if (result.invitations) {
      setInvitations(result.invitations)
    }
    
    setLoading(false)
  }

  const handleCreateInvitation = async () => {
    const result = await createInvitation(email || undefined)
    
    if (result.error) {
      setMessage(`✗ ${result.error}`)
    } else {
      setMessage('✓ Código de invitación generado')
      setEmail('')
      setShowForm(false)
      loadInvitations()
    }
    
    setTimeout(() => setMessage(''), 3000)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta invitación?')) {
      return
    }

    const result = await deleteInvitation(id)
    if (result.error) {
      setMessage(`✗ ${result.error}`)
    } else {
      setMessage('✓ Invitación eliminada')
      loadInvitations()
    }
    setTimeout(() => setMessage(''), 3000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setMessage('✓ Código copiado al portapapeles')
    setTimeout(() => setMessage(''), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Invitaciones
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Genera códigos de invitación para crear nuevos usuarios.
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          + Nueva Invitación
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
            Nueva Invitación
          </h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email (opcional)
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-green-500 focus:ring-green-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                placeholder="usuario@ejemplo.com"
              />
              <p className="mt-1 text-xs text-zinc-500">
                Si dejas esto vacío, cualquiera con el código podrá registrarse
              </p>
            </div>
            <div className="flex gap-4 justify-end">
              <button
                onClick={() => {
                  setShowForm(false)
                  setEmail('')
                }}
                className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateInvitation}
                className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                Generar Código
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de Invitaciones */}
      {loading ? (
        <div className="text-center py-12">
          <div className="text-zinc-600 dark:text-zinc-400">Cargando invitaciones...</div>
        </div>
      ) : invitations.length === 0 ? (
        <div className="rounded-lg border border-zinc-200 bg-white p-12 text-center shadow dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-zinc-600 dark:text-zinc-400">
            No hay invitaciones generadas.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {invitations.map((invitation) => (
            <div
              key={invitation.id}
              className="rounded-lg border border-zinc-200 bg-white p-4 shadow dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <code className="rounded-md bg-zinc-100 px-3 py-1 text-lg font-mono font-semibold text-zinc-900 dark:bg-zinc-800 dark:text-white">
                      {invitation.code}
                    </code>
                    <button
                      onClick={() => copyToClipboard(invitation.code)}
                      className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      📋 Copiar
                    </button>
                  </div>
                  {invitation.email && (
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      Para: {invitation.email}
                    </p>
                  )}
                  <div className="mt-2 flex gap-4 text-xs text-zinc-600 dark:text-zinc-400">
                    <span>
                      {invitation.used ? '✓ Usada' : '○ Pendiente'}
                    </span>
                    {invitation.used && invitation.userEmail && (
                      <span>por: {invitation.userEmail}</span>
                    )}
                    <span>
                      Expira: {new Date(invitation.expiresAt).toLocaleDateString('es-AR')}
                    </span>
                  </div>
                </div>
                {!invitation.used && (
                  <button
                    onClick={() => handleDelete(invitation.id)}
                    className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Eliminar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

