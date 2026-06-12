'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// 1. Zod Schema untuk Keamanan Klien
const loginSchema = z.object({
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  
  const router = useRouter()
  const supabase = createClient()

  // 2. React Hook Form Integration
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(data: LoginFormValues) {
    setLoading(true)
    setServerError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    })

    if (error) {
      setServerError('Akses Ditolak: Email atau password salah.')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--bg-root)' }}
    >
      {/* Login Card (menggunakan var(--radius) yang lebih rounded) */}
      <div
        className="w-full max-w-[360px] p-[32px] flex flex-col relative"
        style={{
          backgroundColor: 'var(--bg-page)',
          border: '1px solid var(--border-card)',
          borderRadius: 'calc(var(--radius) * 1.5)', // Extra rounded untuk efek friendly
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Wordmark */}
        <div className="mb-[28px] text-center md:text-left">
          <h1
            className="text-[20px] font-semibold tracking-tight mb-2"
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
          className="text-[14px] font-medium mb-[20px] text-center md:text-left"
          style={{ color: 'var(--text-secondary)' }}
        >
          Masuk ke akun Anda
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-[16px]">
          {/* Email field */}
          <div>
            <label htmlFor="email" className="label-section block mb-[5px]">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              placeholder="nama@perusahaan.com"
              className="w-full h-[40px] px-3 text-[13px] outline-none transition-colors duration-200"
              style={{
                backgroundColor: 'var(--bg-sidebar)',
                border: `1px solid ${errors.email ? 'var(--border-error)' : 'var(--border-input)'}`,
                color: 'var(--text-primary)',
                borderRadius: 'var(--radius)',
              }}
              onFocus={(e) => {
                if (!errors.email) e.target.style.borderColor = 'var(--border-focus)'
              }}
              onBlur={(e) => {
                if (!errors.email) e.target.style.borderColor = 'var(--border-input)'
              }}
            />
            {errors.email && (
              <p className="text-[11px] mt-1.5" style={{ color: 'var(--danger)' }}>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password field */}
          <div>
            <label htmlFor="password" className="label-section block mb-[5px]">
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className="w-full h-[40px] px-3 text-[13px] outline-none transition-colors duration-200"
              style={{
                backgroundColor: 'var(--bg-sidebar)',
                border: `1px solid ${errors.password ? 'var(--border-error)' : 'var(--border-input)'}`,
                color: 'var(--text-primary)',
                borderRadius: 'var(--radius)',
              }}
              onFocus={(e) => {
                if (!errors.password) e.target.style.borderColor = 'var(--border-focus)'
              }}
              onBlur={(e) => {
                if (!errors.password) e.target.style.borderColor = 'var(--border-input)'
              }}
            />
            {errors.password && (
              <p className="text-[11px] mt-1.5" style={{ color: 'var(--danger)' }}>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Server Error */}
          {serverError && (
            <div 
              className="p-2.5 rounded flex items-center gap-2" 
              style={{ backgroundColor: 'var(--danger-bg)', border: '1px solid var(--danger-border)' }}
            >
              <p className="text-[11px] font-medium" style={{ color: 'var(--danger)' }}>
                {serverError}
              </p>
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-[40px] text-[13px] font-medium mt-[10px] transition-colors duration-200 disabled:opacity-50 flex items-center justify-center hover:opacity-90"
            style={{
              backgroundColor: 'var(--text-primary)',
              color: 'var(--text-inverted)',
              borderRadius: 'var(--radius)',
            }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 size={14} className="animate-spin" />
                Membuka Brankas...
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
            © 2026 NexLead Security Framework
          </p>
        </div>
      </div>
    </div>
  )
}
