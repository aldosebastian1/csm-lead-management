'use client'

import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { CheckCircle2, XCircle, Info, X } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id:      string
  message: string
  type:    ToastType
}

interface ToastContextValue {
  toast: (message: string, type?: ToastType) => void
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} })

export function useToast() {
  return useContext(ToastContext)
}

const ICONS = {
  success: CheckCircle2,
  error:   XCircle,
  info:    Info,
}

const COLORS: Record<ToastType, { bg: string; border: string; icon: string }> = {
  success: { bg: 'var(--success-bg)',  border: 'var(--success-border)', icon: 'var(--success)' },
  error:   { bg: 'var(--danger-bg)',   border: 'var(--danger-border)',  icon: 'var(--danger)'  },
  info:    { bg: 'var(--bg-card)',      border: 'var(--border-input)',   icon: 'var(--text-secondary)' },
}

function ToastItem({ toast: t, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  const c    = COLORS[t.type]
  const Icon = ICONS[t.type]

  return (
    <div
      className="flex items-start gap-3 px-4 py-3 rounded-md shadow-2xl animate-fade-in max-w-[340px]"
      style={{
        backgroundColor: c.bg,
        border:          `1px solid ${c.border}`,
        backdropFilter:  'blur(8px)',
      }}
    >
      <Icon size={15} style={{ color: c.icon, flexShrink: 0, marginTop: 1 }} />
      <p className="flex-1 text-[13px]" style={{ color: 'var(--text-primary)' }}>
        {t.message}
      </p>
      <button
        onClick={() => onRemove(t.id)}
        className="flex-shrink-0 mt-0.5"
        style={{ color: 'var(--text-inactive)' }}
      >
        <X size={13} />
      </button>
    </div>
  )
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const timerRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  const remove = useCallback((id: string) => {
    clearTimeout(timerRef.current[id])
    delete timerRef.current[id]
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const toast = useCallback((message: string, type: ToastType = 'info') => {
    const id = `${Date.now()}-${Math.random()}`
    setToasts(prev => [...prev, { id, message, type }])
    timerRef.current[id] = setTimeout(() => remove(id), 3500)
  }, [remove])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}

      {/* Toast container — top right */}
      <div
        className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none"
        style={{ maxWidth: '340px' }}
      >
        {toasts.map(t => (
          <div key={t.id} className="pointer-events-auto">
            <ToastItem toast={t} onRemove={remove} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
