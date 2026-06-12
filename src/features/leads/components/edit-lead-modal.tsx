'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Loader2 } from 'lucide-react'
import { updateDeal } from '@/backend/actions/lead'
import { useToast } from '@/frontend/components/ui/toast-provider'
import type { KanbanDeal } from '@/backend/data/kanban'
import { createClient } from '@/backend/supabase/client'
import { useEffect } from 'react'

const schema = z.object({
  title:               z.string().min(2, 'Judul minimal 2 karakter'),
  value:               z.preprocess(v => Number(v) || 0, z.number().min(0)),
  expected_close_date: z.string().optional(),
  phone:               z.string().min(8, 'Nomor tidak valid'),
  email:               z.string().email('Email tidak valid').optional().or(z.literal('')),
  alamat:              z.string().optional(),
  unit_model:          z.string().optional(),
  project_scope:       z.string().optional(),
})

type FormData = {
  title: string
  value: number
  expected_close_date?: string
  phone: string
  email?: string
  alamat?: string
  unit_model?: string
  project_scope?: string
}

interface Contact {
  id:    string
  nama:  string
  phone: string
  email: string | null
  alamat: string | null
}

interface EditLeadModalProps {
  deal:          KanbanDeal
  contact:       Contact
  pipelineSlug:  string
  isOtomotif:    boolean
  onClose:       () => void
}

// Minimal Field helper to avoid repetition for full-width fields
function Field({
  label, error, children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">{label}</label>
      {children}
      {error && <p className="text-[10px] text-[var(--danger)] font-medium">{error}</p>}
    </div>
  )
}

const inputCls = "h-[34px] w-full bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[5px] px-3 text-[13px] text-[var(--text-primary)] focus:border-[var(--border-default)] transition-colors outline-none"
const inputStyle = (hasError?: boolean): React.CSSProperties => ({
  borderColor: hasError ? 'var(--danger)' : undefined,
})

export default function EditLeadModal({
  deal, contact, pipelineSlug, isOtomotif, onClose
}: EditLeadModalProps) {
  const [isPending, startTransition] = useTransition()
  const [serverError, setServerError] = useState<string | null>(null)
  const { toast } = useToast()

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title:               deal.title,
      value:               deal.value,
      expected_close_date: (deal.expected_close_date as string | null)?.split('T')[0] ?? '',
      phone:               contact.phone,
      email:               contact.email ?? '',
      alamat:              contact.alamat ?? '',
      unit_model:          (deal.metadata?.unit_model as string) ?? '',
      project_scope:       (deal.metadata?.project_scope as string) ?? '',
    },
  })

  const phoneVal = watch('phone')
  const [phoneWarning, setPhoneWarning] = useState<string | null>(null)

  useEffect(() => {
    if (!phoneVal || phoneVal === contact.phone || phoneVal.length < 8) {
      setPhoneWarning(null)
      return
    }
    let cancelled = false
    const checkDuplicate = async () => {
      const supabase = createClient()
      const { data } = await supabase.from('contacts').select('id, nama').eq('phone', phoneVal).neq('id', contact.id).maybeSingle()
      if (cancelled) return
      if (data) {
        setPhoneWarning(`⚠️ Nomor ini sudah dipakai oleh: ${data.nama}`)
      } else {
        setPhoneWarning(null)
      }
    }
    const timer = setTimeout(checkDuplicate, 500)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [phoneVal, contact.id, contact.phone])

  function onSubmit(raw: unknown) {
    const data = raw as FormData
    setServerError(null)
    startTransition(async () => {
      const res = await updateDeal(
        {
          deal_id:             deal.id,
          contact_id:          contact.id,
          title:               data.title,
          value:               data.value,
          expected_close_date: data.expected_close_date || undefined,
          phone:               data.phone,
          email:               data.email || undefined,
          alamat:              data.alamat || undefined,
          unit_model:          data.unit_model || undefined,
          project_scope:       data.project_scope || undefined,
        },
        pipelineSlug
      )
      if (res.success) {
        toast('Lead berhasil diperbarui', 'success')
        onClose()
      } else {
        setServerError(res.error ?? 'Gagal menyimpan')
      }
    })
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="w-[540px] rounded-[7px] flex flex-col shadow-2xl animate-fade-in"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {/* Header */}
        <div className="px-[28px] pt-[24px] pb-[16px] flex flex-col gap-1 relative border-b border-[var(--border-faint)]">
          <button
            onClick={onClose}
            className="absolute top-[24px] right-[28px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors h-6 w-6 flex items-center justify-center rounded hover:bg-[var(--bg-elevated)]"
          >
            <X size={18} />
          </button>
          <h2 className="text-[16px] font-semibold text-[#F5F5F5]">Edit Lead — {contact.nama}</h2>
          <p className="text-[12px] text-[var(--text-muted)]">Perbarui informasi kontak dan detail deal.</p>
        </div>

        {/* Scrollable form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          <div className="px-[28px] py-[20px] overflow-y-auto max-h-[calc(100vh-200px)] space-y-5">
            {/* Contact info */}
            <div className="flex flex-col gap-[16px]">
              <h3 className="text-[9px] uppercase tracking-[0.08em] font-medium text-[var(--text-faint)] mb-[-4px]">Kontak</h3>
              
              <div className="flex gap-4 w-full">
                <div className="flex flex-col gap-1.5 w-1/2">
                  <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Nomor WhatsApp *</label>
                  <input
                    {...register('phone')}
                    onChange={(e) => {
                      let val = e.target.value
                      if (val.startsWith('0')) val = '+62' + val.slice(1)
                      val = val.replace(/[^\d+]/g, '')
                      e.target.value = val
                      register('phone').onChange(e)
                    }}
                    className={`${inputCls} font-mono`}
                    style={inputStyle(!!errors.phone)}
                  />
                  {errors.phone ? (
                    <p className="text-[10px] text-[var(--danger)] font-medium">{errors.phone.message}</p>
                  ) : phoneWarning ? (
                    <p className="text-[10px] text-[var(--warning)] font-medium">{phoneWarning}</p>
                  ) : null}
                </div>
                <div className="flex flex-col gap-1.5 w-1/2">
                  <div className="flex items-center gap-2">
                    <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Email</label>
                    <span className="px-[4px] py-[1px] border border-[var(--border-faint)] rounded-[3px] text-[8px] text-[var(--text-faint)] uppercase font-medium">Opsional</span>
                  </div>
                  <input {...register('email')} type="email" className={inputCls} style={inputStyle(!!errors.email)} />
                  {errors.email && <p className="text-[10px] text-[var(--danger)] font-medium">{errors.email.message}</p>}
                </div>
              </div>

              <Field label="ALAMAT (opsional)" error={errors.alamat?.message as string}>
                <textarea {...register('alamat')} className={`${inputCls} min-h-[64px] py-2 resize-none`} style={inputStyle(!!errors.alamat)} />
              </Field>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-[var(--border-faint)]" />

            {/* Deal info */}
            <div className="flex flex-col gap-[16px]">
              <h3 className="text-[9px] uppercase tracking-[0.08em] font-medium text-[var(--text-faint)] mb-[-4px]">Detail Deal</h3>
              
              <Field label="JUDUL LEAD *" error={errors.title?.message as string}>
                <input {...register('title')} className={inputCls} style={inputStyle(!!errors.title)} />
              </Field>

              <div className="flex gap-4 w-full">
                <div className="flex flex-col gap-1.5 w-1/2">
                  <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Nilai Deal (IDR)</label>
                  <input {...register('value')} type="number" min="0" className={`${inputCls} font-mono`} style={inputStyle(!!errors.value)} />
                  {errors.value && <p className="text-[10px] text-[var(--danger)] font-medium">{errors.value.message}</p>}
                </div>
                <div className="flex flex-col gap-1.5 w-1/2">
                  <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Estimasi Tutup</label>
                  <input {...register('expected_close_date')} type="date" className={inputCls} style={inputStyle(!!errors.expected_close_date)} />
                </div>
              </div>

              {isOtomotif && (
                <Field label="MODEL UNIT">
                  <input {...register('unit_model')} placeholder="Chery Tiggo 5x Pro" className={inputCls} style={inputStyle()} />
                </Field>
              )}
              {!isOtomotif && (
                <Field label="SCOPE PROJECT">
                  <input {...register('project_scope')} placeholder="Website company profile" className={inputCls} style={inputStyle()} />
                </Field>
              )}
            </div>

            {serverError && (
              <p className="text-[12px] px-3 py-2 rounded mt-2" style={{ color: 'var(--danger)', backgroundColor: 'var(--danger-bg)' }}>
                {serverError}
              </p>
            )}
          </div>

          {/* Footer Area */}
          <div className="px-[28px] py-[16px] border-t border-[var(--border-faint)] flex justify-end items-center gap-3 bg-[var(--bg-surface)] rounded-b-[7px]">
            <button
              type="button"
              onClick={onClose}
              className="h-[32px] px-4 rounded border border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] text-[13px] hover:text-[var(--text-primary)] hover:border-[var(--border-default)] transition-colors outline-none"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="h-[32px] px-4 rounded bg-[#F5F5F5] text-[#0A0A0A] text-[13px] font-medium hover:bg-white transition-colors flex items-center justify-center gap-1.5 outline-none"
            >
              {isPending ? <Loader2 size={13} className="animate-spin" /> : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
