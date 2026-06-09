'use client'

import { useState } from 'react'
import Sidebar from '@/components/layout/sidebar'
import { Menu, X } from 'lucide-react'

interface AppShellProps {
  children:    React.ReactNode
  userEmail:   string
  userInitial: string
}

export default function AppShell({ children, userEmail, userInitial }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--bg-page)' }}>

      {/* ── Desktop sidebar (always visible on md+) ── */}
      <div className="hidden md:flex flex-shrink-0">
        <Sidebar userEmail={userEmail} userInitial={userInitial} />
      </div>

      {/* ── Mobile sidebar overlay ── */}
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-30 md:hidden"
            style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
            onClick={() => setMobileOpen(false)}
          />
          {/* Sidebar */}
          <div className="fixed inset-y-0 left-0 z-40 md:hidden animate-fade-in">
            <Sidebar userEmail={userEmail} userInitial={userInitial} onNavClick={() => setMobileOpen(false)} />
          </div>
        </>
      )}

      {/* ── Main content ── */}
      <main className="flex-1 flex flex-col min-h-0 overflow-auto">
        {/* Mobile top bar */}
        <div
          className="flex md:hidden items-center gap-3 h-[52px] px-4 flex-shrink-0"
          style={{ backgroundColor: 'var(--bg-root)', borderBottom: '1px solid var(--border-card)' }}
        >
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1.5 rounded"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Buka menu"
          >
            <Menu size={18} />
          </button>
          <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            NexLead
          </span>
          {mobileOpen && (
            <button
              onClick={() => setMobileOpen(false)}
              className="ml-auto p-1.5 rounded"
              style={{ color: 'var(--text-secondary)' }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {children}
      </main>
    </div>
  )
}
