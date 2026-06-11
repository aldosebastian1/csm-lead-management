import Header from '@/frontend/components/layout/header'

export default function SupportPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Support" />
      <div className="flex-1 px-4 md:px-8 py-5 md:py-8 space-y-6 md:space-y-8 max-w-[1200px] w-full mx-auto">
        <div className="rounded-md p-8 text-center" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-card)' }}>
          <h2 className="text-[16px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Pusat Bantuan</h2>
          <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
            Silakan hubungi administrator sistem untuk mendapatkan bantuan terkait NexLead.
          </p>
        </div>
      </div>
    </div>
  )
}
