import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="h-full flex" style={{ backgroundColor: 'var(--bg-page)' }}>
      {/* Sidebar placeholder — will be replaced with full Sidebar component in Week 2 */}
      <aside
        className="w-[216px] flex-shrink-0 flex flex-col h-screen sticky top-0"
        style={{ backgroundColor: 'var(--bg-sidebar)' }}
      >
        {/* Logo */}
        <div
          className="h-[52px] flex items-center px-4"
          style={{ borderBottom: '1px solid var(--border-card)' }}
        >
          <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            NexLead
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-2 space-y-[1px]">
          {[
            { label: 'Dashboard', href: '/dashboard', active: true },
            { label: 'Otomotif', href: '/pipeline/otomotif', dot: 'gold' },
            { label: 'Agensi', href: '/pipeline/agensi', dot: 'violet' },
            { label: 'Semua Kontak', href: '/contacts' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 h-[34px] px-3 rounded text-[13px] transition-colors"
              style={{
                color: item.active ? 'var(--text-primary)' : 'var(--text-inactive)',
                backgroundColor: 'transparent',
                borderLeft: item.active ? '2px solid var(--text-primary)' : '2px solid transparent',
                paddingLeft: item.active ? '10px' : '12px',
              }}
            >
              <span className="flex-1">{item.label}</span>
              {item.dot === 'gold' && <span className="dot-gold" />}
              {item.dot === 'violet' && <span className="dot-violet" />}
            </a>
          ))}
        </nav>

        {/* User */}
        <div
          className="px-3 py-3"
          style={{ borderTop: '1px solid var(--border-card)' }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-[26px] h-[26px] rounded-full flex items-center justify-center text-[11px] flex-shrink-0"
              style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--text-muted)' }}
            >
              {user.email?.charAt(0).toUpperCase()}
            </div>
            <span
              className="text-[11px] truncate flex-1"
              style={{ color: 'var(--text-inactive)' }}
            >
              {user.email}
            </span>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-auto">
        {children}
      </div>
    </div>
  )
}
