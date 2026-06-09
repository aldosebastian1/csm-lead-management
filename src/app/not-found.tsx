import Link from 'next/link'
import { LayoutDashboard } from 'lucide-react'

export default function NotFound() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen px-6 text-center"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      {/* Code */}
      <div
        className="text-[120px] font-bold leading-none tracking-tighter mb-4"
        style={{ color: 'var(--bg-hover)' }}
      >
        404
      </div>

      {/* Message */}
      <h1 className="text-[18px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
        Halaman Tidak Ditemukan
      </h1>
      <p className="text-[13px] mb-8 max-w-[320px]" style={{ color: 'var(--text-muted)' }}>
        Halaman yang Anda cari tidak ada atau sudah dipindahkan.
      </p>

      {/* CTA */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 h-[36px] px-5 rounded text-[13px] font-medium transition-colors"
        style={{
          backgroundColor: 'var(--text-primary)',
          color: 'var(--text-inverted)',
        }}
      >
        <LayoutDashboard size={14} />
        Kembali ke Dashboard
      </Link>

      {/* Brand */}
      <p className="text-[11px] mt-12" style={{ color: 'var(--text-faint)' }}>
        NexLead CRM
      </p>
    </div>
  )
}
