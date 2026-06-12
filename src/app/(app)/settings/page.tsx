import Header from '@/frontend/components/layout/header'
import { createClient } from '@/backend/supabase/server'
import { User } from 'lucide-react'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Profil Pribadi" />
      <div className="flex-1 px-4 md:px-8 py-5 md:py-8 space-y-6 md:space-y-8 max-w-[1200px] w-full mx-auto">
        <div className="rounded-md p-8" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-card)' }}>
          <div className="flex items-center gap-4 mb-6 pb-6" style={{ borderBottom: '1px solid var(--border-faint)' }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--bg-hover)' }}>
              <User size={32} style={{ color: 'var(--text-secondary)' }} />
            </div>
            <div>
              <h2 className="text-[18px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Akun Solo
              </h2>
              <p className="text-[14px]" style={{ color: 'var(--text-muted)' }}>
                Administrator Tunggal CRM
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[12px] font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
                Email
              </label>
              <div className="px-3 py-2 rounded text-[14px]" style={{ backgroundColor: 'var(--bg-root)', color: 'var(--text-primary)', border: '1px solid var(--border-faint)' }}>
                {user?.email || 'Memuat...'}
              </div>
            </div>
            <p className="text-[12px] mt-4" style={{ color: 'var(--text-muted)' }}>
              Ini adalah CRM khusus pengguna tunggal. Seluruh data prospek dan saluran bersifat privat dan hanya dapat diakses oleh Anda.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
