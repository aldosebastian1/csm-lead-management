'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Loader2 } from 'lucide-react'
import { updateDeal } from '@/lib/actions/lead'
import { useToast } from '@/components/ui/toast-provider'
import type { KanbanDeal } from '@/lib/data/kanban'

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
  pipelineColor: string
  pipelineName:  string
  pipelineSlug:  string
  isOtomotif:    boolean
  onClose:       () => void
}

function Field({
  label, error, children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="label-section block mb-1">{label}</label>
      {children}
      {error && <p className="text-[11px] mt-1" style={{ color: 'var(--danger)' }}>{error}</p>}
    </div>
  )
}

const inputCls = "w-full h-[34px] px-3 text-[13px] rounded outline-none transition-colors"
const inputStyle = (hasError?: boolean): React.CSSProperties => ({
  backgroundColor: 'var(--bg-page)',
  border: `1px solid ${hasError ? 'var(--danger)' : 'var(--border-input)'}`,
  color: 'var(--text-primary)',
})

export default function EditLeadModal({
  deal, contact, pipelineColor, pipelineName, pipelineSlug, isOtomotif, onClose
}: EditLeadModalProps) {
  const [isPending, startTransition] = useTransition()
  const [serverError, setServerError] = useState<string | null>(null)
  const { toast } = useToast()

  const { register, handleSubmit, formState: { errors } } = useForm({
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
        className="w-[460px] max-h-[90vh] flex flex-col rounded-md shadow-2xl animate-fade-in"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-input)' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border-card)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: pipelineColor }} />
            <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              Edit Lead — {contact.nama}
            </span>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-inactive)' }}>
            <X size={14} />
          </button>
        </div>

        {/* Scrollable form */}
        <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto flex-1 px-5 py-5 space-y-5">

          {/* Deal info */}
          <div>
            <p className="label-section mb-3">DETAIL DEAL</p>
            <div className="space-y-3">
              <Field label="JUDUL *" error={errors.title?.message as string}>
                <input {...register('title')} className={inputCls} style={inputStyle(!!errors.title)} />
              </Field>
              <Field label="NILAI (IDR)">
                <input {...register('value')} type="number" min="0" className={`${inputCls} mono`} style={inputStyle()} />
              </Field>
              <Field label="ESTIMASI TUTUP">
                <input {...register('expected_close_date')} type="date" className={inputCls} style={inputStyle()} />
              </Field>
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
          </div>

          {/* Divider */}
          <div style={{ height: 1, backgroundColor: 'var(--border-card)' }} />

          {/* Contact info */}
          <div>
            <p className="label-section mb-3">INFORMASI KONTAK</p>
            <div className="space-y-3">
              <Field label="NO. HP *" error={errors.phone?.message as string}>
                <input {...register('phone')} className={`${inputCls} mono`} style={inputStyle(!!errors.phone)} />
              </Field>
              <Field label="EMAIL (opsional)">
                <input {...register('email')} type="email" className={inputCls} style={inputStyle()} />
              </Field>
              <Field label="ALAMAT (opsional)">
                <input {...register('alamat')} className={inputCls} style={inputStyle()} />
              </Field>
            </div>
          </div>

          {serverError && (
            <p className="text-[12px] px-3 py-2 rounded" style={{ color: 'var(--danger)', backgroundColor: 'var(--danger-bg)' }}>
              {serverError}
            </p>
          )}
        </form>

        {/* Footer */}
        <div
          className="flex gap-2 px-5 py-4 flex-shrink-0"
          style={{ borderTop: '1px solid var(--border-card)' }}
        >
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-[36px] rounded text-[13px] transition-colors"
            style={{ backgroundColor: 'var(--bg-page)', border: '1px solid var(--border-input)', color: 'var(--text-secondary)' }}
          >
            Batal
          </button>
          <button
            onClick={handleSubmit(onSubmit)}
            disabled={isPending}
            className="flex-1 h-[36px] rounded text-[13px] font-medium flex items-center justify-center gap-2 transition-colors"
            style={{ backgroundColor: isPending ? 'var(--text-secondary)' : 'var(--text-primary)', color: 'var(--text-inverted)' }}
          >
            {isPending ? <><Loader2 size={13} className="animate-spin" /> Menyimpan...</> : 'Simpan Perubahan'}
          </button>
        </div>
      </div>
    </div>
  )
}
