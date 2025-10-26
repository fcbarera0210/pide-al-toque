'use client'

import { createContext, useContext, ReactNode } from 'react'

interface Local {
  id: string
  slug: string
  nombre: string
}

interface LocalsContextType {
  local: Local | null
}

const LocalsContext = createContext<LocalsContextType | undefined>(undefined)

export function LocalsProvider({ 
  children, 
  local 
}: { 
  children: ReactNode
  local: Local | null 
}) {
  return (
    <LocalsContext.Provider value={{ local }}>
      {children}
    </LocalsContext.Provider>
  )
}

export function useLocal() {
  const context = useContext(LocalsContext)
  if (!context) {
    throw new Error('useLocal debe usarse dentro de LocalsProvider')
  }
  return context
}

