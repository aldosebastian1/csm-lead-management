'use client'

import { useEffect } from 'react'
import { RefreshCcw, AlertTriangle } from 'lucide-react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[NexLead Error]', error)
  }, [error])

  return (
    <html lang="id">
      <body
        style={{
          backgroundColor: '#0A0A0A',
          color: '#F5F5F5',
          fontFamily: 'Inter, system-ui, sans-serif',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          margin: 0,
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '400px', padding: '0 24px' }}>
          <div style={{ color: '#E5484D', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
            <AlertTriangle size={32} />
          </div>
          <h1 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
            Terjadi Kesalahan
          </h1>
          <p style={{ fontSize: '13px', color: '#666', marginBottom: '24px', lineHeight: 1.5 }}>
            {error.message || 'Sesuatu tidak berjalan dengan benar. Coba muat ulang halaman.'}
          </p>
          {error.digest && (
            <p style={{ fontSize: '11px', color: '#404040', marginBottom: '20px', fontFamily: 'monospace' }}>
              Error ID: {error.digest}
            </p>
          )}
          <button
            onClick={reset}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              height: '36px',
              padding: '0 20px',
              borderRadius: '6px',
              backgroundColor: '#F5F5F5',
              color: '#0A0A0A',
              fontSize: '13px',
              fontWeight: 500,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <RefreshCcw size={14} />
            Coba Lagi
          </button>
        </div>
      </body>
    </html>
  )
}
