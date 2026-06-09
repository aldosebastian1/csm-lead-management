import Sidebar from '@/components/layout/sidebar'

interface AppShellProps {
  children: React.ReactNode
  userEmail: string
  userInitial: string
}

export default function AppShell({ children, userEmail, userInitial }: AppShellProps) {
  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--bg-page)' }}>
      <Sidebar userEmail={userEmail} userInitial={userInitial} />
      <main className="flex-1 flex flex-col min-h-0 overflow-auto">
        {children}
      </main>
    </div>
  )
}
