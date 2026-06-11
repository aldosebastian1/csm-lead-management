'use client'

import { useState } from 'react'
import Sidebar from '@/frontend/components/layout/sidebar'
import { Menu, Bell, Home, Kanban, Users, User } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface AppShellProps {
  children:    React.ReactNode
  userEmail:   string
  userInitial: string
}

export default function AppShell({ children, userEmail, userInitial }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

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
      <main className="flex-1 flex flex-col min-h-0 overflow-auto pb-[56px] md:pb-0 relative no-scrollbar">
        {/* Mobile top bar */}
        <div
          className="flex md:hidden items-center justify-between h-[52px] px-4 flex-shrink-0 z-10 sticky top-0"
          style={{ backgroundColor: 'var(--bg-root)', borderBottom: '1px solid var(--border-faint)' }}
        >
          <button
            onClick={() => setMobileOpen(true)}
            className="w-[16px] h-[16px] flex items-center justify-center transition-colors hover:text-[var(--text-primary)]"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Buka menu"
          >
            <Menu size={16} />
          </button>
          
          <h1 className="text-[13px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            NexLead
          </h1>

          <button
            className="w-[16px] h-[16px] flex items-center justify-center relative transition-colors hover:text-[var(--text-primary)]"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Notifikasi"
          >
            <Bell size={16} />
            <span 
              className="absolute -top-1 -right-1 w-[7px] h-[7px] rounded-full" 
              style={{ backgroundColor: 'var(--danger)', border: '1px solid var(--bg-root)' }} 
            />
          </button>
        </div>

        {children}
      </main>

      {/* ── Mobile Bottom Nav ── */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-20" style={{ backgroundColor: 'var(--bg-root)', borderTop: '1px solid var(--border-faint)', height: '56px', paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex h-full max-w-[400px] mx-auto">
          {[
            { label: 'Home',     icon: Home,   href: '/dashboard' },
            { label: 'Pipeline', icon: Kanban, href: '/pipeline/otomotif' },
            { label: 'Kontak',   icon: Users,  href: '/contacts' },
            { label: 'Profil',   icon: User,   href: '/settings' },
          ].map(item => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex-1 flex flex-col items-center justify-center min-w-[44px] min-h-[44px] transition-colors"
                style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-muted)' }}
              >
                <item.icon size={20} className="mb-0.5" strokeWidth={isActive ? 2 : 1.5} />
                <span className="text-[10px] font-medium tracking-tight">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
