'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { logout } from '@/features/auth/actions'
import {
  LayoutDashboard,
  Car,
  Globe,
  Users,
  Settings,
  HelpCircle,
  LogOut,
} from 'lucide-react'

interface SidebarProps {
  userEmail:    string
  userInitial:  string
  onNavClick?:  () => void
}

const navItems = [
  { label: 'Dashboard',      href: '/dashboard',          icon: LayoutDashboard },
  { label: 'Otomotif Chery', href: '/pipeline/otomotif',  icon: Car,    dot: 'gold'   },
  { label: 'Agensi Web',     href: '/pipeline/agensi',    icon: Globe,  dot: 'violet' },
  { label: 'Semua Kontak',   href: '/contacts',            icon: Users   },
]

export default function Sidebar({ userEmail, userInitial, onNavClick }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className="w-[216px] flex-shrink-0 flex flex-col h-screen sticky top-0 z-20"
      style={{
        backgroundColor: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-card)',
      }}
    >
      {/* Wordmark */}
      <div
        className="h-[52px] flex items-center px-4 flex-shrink-0"
        style={{ borderBottom: '1px solid var(--border-card)' }}
      >
        <span className="text-[13px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          NexLead
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-[1px]">

        {/* Section label */}
        <p className="label-section px-3 pt-1 pb-2">MENU</p>

        {navItems.map(({ label, href, icon: Icon, dot }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2.5 h-[34px] px-3 rounded text-[13px] transition-colors group"
              style={{
                color: isActive ? 'var(--text-primary)' : 'var(--text-inactive)',
                backgroundColor: isActive ? 'var(--bg-hover)' : 'transparent',
                borderLeft: `2px solid ${isActive ? 'var(--text-primary)' : 'transparent'}`,
                paddingLeft: '10px',
              }}
              onClick={onNavClick}
              onMouseEnter={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
                  ;(e.currentTarget as HTMLElement).style.backgroundColor = 'var(--bg-card)'
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-inactive)'
                  ;(e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'
                }
              }}
            >
              <Icon
                size={14}
                strokeWidth={1.5}
                style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-inactive)', flexShrink: 0 }}
              />
              <span className="flex-1 truncate">{label}</span>
              {dot === 'gold'   && <span className="dot-gold"   />}
              {dot === 'violet' && <span className="dot-violet" />}
            </Link>
          )
        })}
      </nav>

      {/* Utilities */}
      <div className="flex-shrink-0 px-2 py-2 space-y-[1px]">
        <Link
          href="/settings"
          className="flex items-center gap-2.5 h-[34px] px-3 rounded text-[13px] transition-colors group"
          style={{ color: 'var(--text-inactive)', backgroundColor: 'transparent', paddingLeft: '12px' }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
            ;(e.currentTarget as HTMLElement).style.backgroundColor = 'var(--bg-card)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.color = 'var(--text-inactive)'
            ;(e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'
          }}
        >
          <Settings size={14} strokeWidth={1.5} style={{ flexShrink: 0 }} />
          <span className="flex-1 truncate">Settings</span>
        </Link>
        <Link
          href="/support"
          className="flex items-center gap-2.5 h-[34px] px-3 rounded text-[13px] transition-colors group"
          style={{ color: 'var(--text-inactive)', backgroundColor: 'transparent', paddingLeft: '12px' }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'
            ;(e.currentTarget as HTMLElement).style.backgroundColor = 'var(--bg-card)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.color = 'var(--text-inactive)'
            ;(e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'
          }}
        >
          <HelpCircle size={14} strokeWidth={1.5} style={{ flexShrink: 0 }} />
          <span className="flex-1 truncate">Support</span>
        </Link>
      </div>

      {/* User + Logout */}
      <div
        className="flex-shrink-0 px-3 py-3"
        style={{ borderTop: '1px solid var(--border-card)' }}
      >
        {/* User info */}
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-[26px] h-[26px] rounded-full flex items-center justify-center text-[11px] font-medium flex-shrink-0 uppercase"
            style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--text-secondary)' }}
          >
            {userInitial}
          </div>
          <span
            className="text-[11px] truncate flex-1"
            style={{ color: 'var(--text-inactive)' }}
          >
            {userEmail}
          </span>
        </div>

        {/* Logout button */}
        <form action={logout}>
          <button
            type="submit"
            className="w-full flex items-center gap-2 h-[30px] px-2 rounded text-[12px] transition-colors"
            style={{ color: 'var(--text-inactive)' }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLElement).style.color = 'var(--danger)'
              ;(e.currentTarget as HTMLElement).style.backgroundColor = 'var(--danger-bg)'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLElement).style.color = 'var(--text-inactive)'
              ;(e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'
            }}
          >
            <LogOut size={12} strokeWidth={1.5} />
            <span>Keluar</span>
          </button>
        </form>
      </div>
    </aside>
  )
}
