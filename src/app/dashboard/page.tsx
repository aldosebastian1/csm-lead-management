export default function DashboardPage() {
  return (
    <div className="flex-1 p-8" style={{ backgroundColor: 'var(--bg-page)' }}>
      {/* Header */}
      <div
        className="fixed top-0 left-[216px] right-0 h-[52px] flex items-center px-8 z-10"
        style={{
          backgroundColor: 'var(--bg-root)',
          borderBottom: '1px solid var(--border-card)',
        }}
      >
        <h1 className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
          Dashboard
        </h1>
      </div>

      {/* Content — offset for fixed header */}
      <div className="mt-[52px] pt-8">
        {/* Metrics placeholder */}
        <div className="flex gap-10 mb-12">
          {[
            { value: '—', label: 'TOTAL LEAD', trend: 'Belum ada data' },
            { value: '—', label: 'WIN RATE',   trend: 'Belum ada data' },
            { value: '—', label: 'AVG CYCLE',  trend: 'Belum ada data' },
          ].map((m) => (
            <div key={m.label}>
              <div className="text-[40px] font-bold leading-none" style={{ color: 'var(--text-primary)' }}>
                {m.value}
              </div>
              <div className="label-section mt-1.5">{m.label}</div>
              <div className="text-[12px] mt-2" style={{ color: 'var(--text-muted)' }}>
                {m.trend}
              </div>
            </div>
          ))}
        </div>

        {/* Setup reminder */}
        <div
          className="rounded p-4 max-w-lg"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
          }}
        >
          <p className="label-section mb-3">LANGKAH SELANJUTNYA</p>
          <ol className="space-y-2 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
            <li>1. Buat project di <strong style={{ color: 'var(--text-primary)' }}>supabase.com</strong></li>
            <li>2. Jalankan <code className="mono text-[11px] px-1 rounded" style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--gold)' }}>supabase/schema.sql</code> di SQL Editor</li>
            <li>3. Copy URL + Anon Key → buat <code className="mono text-[11px] px-1 rounded" style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--gold)' }}>.env.local</code></li>
            <li>4. <code className="mono text-[11px] px-1 rounded" style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--gold)' }}>npm run dev</code> → coba login dengan magic link</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
