'use client'

import { useState } from 'react'
import { createClient } from '@/backend/supabase/client'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError('Email atau password salah.')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: 'var(--bg-root)' }}
    >
      {/* Login Card */}
      <div
        className="w-[360px] rounded-lg p-[32px] flex flex-col relative"
        style={{
          backgroundColor: 'var(--bg-page)',
          border: '1px solid var(--border-card)',
        }}
      >
        {/* Wordmark */}
        <div className="mb-[28px] text-left">
          <h1
            className="text-[18px] font-semibold tracking-tight mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            NexLead
          </h1>
          <p className="text-[12px] leading-relaxed" style={{ color: 'var(--text-inactive)' }}>
            Satu Dashboard. Dua Bisnis. Nol Fragmentasi.
          </p>
        </div>

        {/* Heading */}
        <h2
          className="text-[14px] font-medium mb-[20px]"
          style={{ color: 'var(--text-secondary)' }}
        >
          Masuk ke akun Anda
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-[16px]">
          {/* Email field */}
          <div>
            <label
              htmlFor="email"
              className="label-section block mb-[5px]"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@perusahaan.com"
              required
              className="w-full h-[38px] px-3 rounded-[5px] text-[13px] outline-none transition-colors duration-200"
              style={{
                backgroundColor: 'var(--bg-sidebar)',
                border: '1px solid var(--border-input)',
                color: 'var(--text-primary)',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--border-focus)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-input)'
              }}
            />
          </div>

          {/* Password field */}
          <div>
            <label
              htmlFor="password"
              className="label-section block mb-[5px]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full h-[38px] px-3 rounded-[5px] text-[13px] outline-none transition-colors duration-200"
              style={{
                backgroundColor: 'var(--bg-sidebar)',
                border: '1px solid var(--border-input)',
                color: 'var(--text-primary)',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--border-focus)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-input)'
              }}
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-[12px]" style={{ color: 'var(--danger)' }}>
              {error}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading || !email || !password}
            className="w-full h-[38px] rounded-[5px] text-[13px] font-medium mt-[10px] transition-colors duration-200 disabled:opacity-20 hover:bg-[#E5E5E5] disabled:hover:bg-[var(--text-primary)] flex items-center justify-center"
            style={{
              backgroundColor: loading ? 'var(--text-secondary)' : 'var(--text-primary)',
              color: 'var(--text-inverted)',
            }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 size={13} className="animate-spin" />
                Memverifikasi...
              </span>
            ) : (
              'Masuk'
            )}
          </button>
        </form>

        {/* Footer */}
        <div
          className="mt-[28px] pt-[20px] flex justify-center"
          style={{ borderTop: '1px solid var(--border-card)' }}
        >
          <p className="text-[10px]" style={{ color: 'var(--text-inactive)' }}>
            © 2026 NexLead
          </p>
        </div>
      </div>
    </div>
  )
}

