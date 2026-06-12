'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Loader2 } from 'lucide-react'
import { addLead } from '@/backend/actions/kanban'
import { useToast } from '@/frontend/components/ui/toast-provider'
import type { KanbanStage, KanbanPipeline } from '@/backend/data/kanban'
import { createClient } from '@/backend/supabase/client'
import { useEffect } from 'react'

const schema = z.object({
  nama:          z.string().min(2, 'Nama minimal 2 karakter'),
  phone:         z.string().min(8, 'Nomor tidak valid'),
  email:         z.string().email('Email tidak valid').optional().or(z.literal('')),
  title:         z.string().min(2, 'Judul minimal 2 karakter'),
  value:         z.preprocess(v => Number(v) || 0, z.number().min(0)),
  unit_model:    z.string().optional(),
  project_scope: z.string().optional(),
})

type FormData = {
  nama: string
  phone: string
  email?: string
  title: string
  value: number
  unit_model?: string
  project_scope?: string
}

interface AddLeadModalProps {
  pipeline:     KanbanPipeline
  stages:       KanbanStage[]
  pipelineSlug: string
  onClose:      () => void
}

// Determine if pipeline is Otomotif by name/color
function isOtomotif(pipeline: KanbanPipeline) {
  return pipeline.name.toLowerCase().includes('otomotif')
}

export default function AddLeadModal({ pipeline, stages, pipelineSlug, onClose }: AddLeadModalProps) {
  const [isPending, startTransition] = useTransition()
  const [serverError, setServerError] = useState<string | null>(null)
  const { toast } = useToast()

  const firstStage = stages[0]
  const otomotif = isOtomotif(pipeline)

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { value: 0, phone: '' },
  })

  const phoneVal = watch('phone')
  const [phoneWarning, setPhoneWarning] = useState<string | null>(null)

  useEffect(() => {
    if (!phoneVal || phoneVal.length < 8) {
      setPhoneWarning(null)
      return
    }
    let cancelled = false
    const checkDuplicate = async () => {
      const supabase = createClient()
      const { data } = await supabase.from('contacts').select('id, nama').eq('phone', phoneVal).maybeSingle()
      if (cancelled) return
      if (data) {
        setPhoneWarning(`⚠️ Kontak sudah ada: ${data.nama} (Akan digabungkan)`)
      } else {
        setPhoneWarning(null)
      }
    }
    const timer = setTimeout(checkDuplicate, 500)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [phoneVal])

  function onSubmit(raw: unknown) {
    const data = raw as FormData
    setServerError(null)
    startTransition(async () => {
      const result = await addLead(
        {
          ...data,
          pipeline_id: pipeline.id,
          stage_id:    firstStage.id,
          email:       data.email || undefined,
        },
        pipelineSlug
      )
      if (result.success) {
        toast(`Lead berhasil ditambahkan ke ${firstStage?.name}`, 'success')
        onClose()
      } else {
        setServerError(result.error ?? 'Gagal menyimpan lead')
      }
    })
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      {/* Modal */}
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
          <h2 className="text-[16px] font-semibold text-[#F5F5F5]">Tambah Lead Baru</h2>
          <p className="text-[12px] text-[var(--text-muted)]">Prospek masuk ke {firstStage?.name} pada pipeline {pipeline.name}.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          <div className="px-[28px] py-[20px] overflow-y-auto max-h-[calc(100vh-200px)] space-y-5">
            
            {/* Section: Kontak */}
            <div className="flex flex-col gap-[16px]">
              <h3 className="text-[9px] uppercase tracking-[0.08em] font-medium text-[var(--text-faint)] mb-[-4px]">Kontak</h3>
              
              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Nama Lengkap *</label>
                <input
                  {...register('nama')}
                  placeholder="Masukkan nama lengkap"
                  className="h-[34px] w-full bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[5px] px-3 text-[13px] text-[var(--text-primary)] focus:border-[var(--border-default)] transition-colors outline-none"
                />
                {errors.nama && <p className="text-[10px] text-[var(--danger)] font-medium">{errors.nama.message}</p>}
              </div>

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
                    placeholder="+628123456789"
                    className="h-[34px] w-full bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[5px] px-3 font-mono text-[13px] text-[var(--text-primary)] focus:border-[var(--border-default)] transition-colors outline-none"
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
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="email@contoh.com"
                    className="h-[34px] w-full bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[5px] px-3 text-[13px] text-[var(--text-primary)] focus:border-[var(--border-default)] transition-colors outline-none"
                  />
                  {errors.email && <p className="text-[10px] text-[var(--danger)] font-medium">{errors.email.message}</p>}
                </div>
              </div>
            </div>

            <div className="w-full h-px bg-[var(--border-faint)]" />

            {/* Section: Deal */}
            <div className="flex flex-col gap-[16px]">
              <h3 className="text-[9px] uppercase tracking-[0.08em] font-medium text-[var(--text-faint)] mb-[-4px]">Detail Deal</h3>

              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Judul Lead *</label>
                <input
                  {...register('title')}
                  placeholder={otomotif ? 'Minat Chery Tiggo 5x' : 'Website Company Profile'}
                  className="h-[34px] w-full bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[5px] px-3 text-[13px] text-[var(--text-primary)] focus:border-[var(--border-default)] transition-colors outline-none"
                />
                {errors.title && <p className="text-[10px] text-[var(--danger)] font-medium">{errors.title.message}</p>}
              </div>

              <div className="flex gap-4 w-full">
                <div className="flex flex-col gap-1.5 w-1/2">
                  <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Nilai Deal (IDR)</label>
                  <input
                    {...register('value')}
                    type="number"
                    placeholder="0"
                    min="0"
                    className="h-[34px] w-full bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[5px] px-3 font-mono text-[13px] text-[var(--text-primary)] focus:border-[var(--border-default)] transition-colors outline-none"
                  />
                  {errors.value && <p className="text-[10px] text-[var(--danger)] font-medium">{errors.value.message}</p>}
                </div>
                <div className="flex flex-col gap-1.5 w-1/2">
                  {otomotif ? (
                    <>
                      <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Model Unit</label>
                      <input
                        {...register('unit_model')}
                        placeholder="Chery Tiggo 5x Pro"
                        className="h-[34px] w-full bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[5px] px-3 text-[13px] text-[var(--text-primary)] focus:border-[var(--border-default)] transition-colors outline-none"
                      />
                    </>
                  ) : (
                    <>
                      <label className="text-[10px] tracking-[0.08em] font-medium text-[var(--text-muted)] uppercase">Scope Project</label>
                      <input
                        {...register('project_scope')}
                        placeholder="Website company profile"
                        className="h-[34px] w-full bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[5px] px-3 text-[13px] text-[var(--text-primary)] focus:border-[var(--border-default)] transition-colors outline-none"
                      />
                    </>
                  )}
                </div>
              </div>
              
              {/* Server error */}
              {serverError && (
                <p className="text-[12px] px-3 py-2 rounded mt-2" style={{ color: 'var(--danger)', backgroundColor: 'var(--danger-bg)' }}>
                  {serverError}
                </p>
              )}
            </div>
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
              {isPending ? <Loader2 size={13} className="animate-spin" /> : 'Simpan Lead'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
