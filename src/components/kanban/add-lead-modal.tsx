'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Loader2 } from 'lucide-react'
import { addLead } from '@/lib/actions/kanban'
import { useToast } from '@/components/ui/toast-provider'
import type { KanbanStage, KanbanPipeline } from '@/lib/data/kanban'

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

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { value: 0 },
  })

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
        className="w-[440px] rounded-md shadow-2xl animate-fade-in"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-input)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid var(--border-card)' }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: pipeline.color }}
            />
            <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              Tambah Lead — {pipeline.name}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded transition-colors"
            style={{ color: 'var(--text-inactive)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-inactive)' }}
          >
            <X size={14} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-5 py-5 space-y-4">

          {/* Section: Kontak */}
          <div>
            <p className="label-section mb-3">INFORMASI KONTAK</p>
            <div className="space-y-3">
              {/* Nama */}
              <div>
                <label className="label-section block mb-1">NAMA *</label>
                <input
                  {...register('nama')}
                  placeholder="Budi Santoso"
                  className="w-full h-[36px] px-3 text-[13px] rounded outline-none transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    border: `1px solid ${errors.nama ? 'var(--danger)' : 'var(--border-input)'}`,
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.nama && <p className="text-[11px] mt-1" style={{ color: 'var(--danger)' }}>{errors.nama.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="label-section block mb-1">NO. HP *</label>
                <input
                  {...register('phone')}
                  placeholder="08123456789"
                  className="w-full h-[36px] px-3 text-[13px] rounded outline-none transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    border: `1px solid ${errors.phone ? 'var(--danger)' : 'var(--border-input)'}`,
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.phone && <p className="text-[11px] mt-1" style={{ color: 'var(--danger)' }}>{errors.phone.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="label-section block mb-1">EMAIL (opsional)</label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="budi@email.com"
                  className="w-full h-[36px] px-3 text-[13px] rounded outline-none transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    border: `1px solid ${errors.email ? 'var(--danger)' : 'var(--border-input)'}`,
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', backgroundColor: 'var(--border-card)' }} />

          {/* Section: Deal */}
          <div>
            <p className="label-section mb-3">
              DETAIL LEAD — MASUK KE <span style={{ color: pipeline.color }}>{firstStage?.name}</span>
            </p>
            <div className="space-y-3">
              {/* Title */}
              <div>
                <label className="label-section block mb-1">JUDUL LEAD *</label>
                <input
                  {...register('title')}
                  placeholder={otomotif ? 'Minat Chery Tiggo 5x' : 'Website Company Profile'}
                  className="w-full h-[36px] px-3 text-[13px] rounded outline-none"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    border: `1px solid ${errors.title ? 'var(--danger)' : 'var(--border-input)'}`,
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.title && <p className="text-[11px] mt-1" style={{ color: 'var(--danger)' }}>{errors.title.message}</p>}
              </div>

              {/* Value */}
              <div>
                <label className="label-section block mb-1">ESTIMASI NILAI (IDR)</label>
                <input
                  {...register('value')}
                  type="number"
                  placeholder="300000000"
                  min="0"
                  className="w-full h-[36px] px-3 text-[13px] rounded outline-none mono"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    border: '1px solid var(--border-input)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              {/* Pipeline-specific fields */}
              {otomotif && (
                <div>
                  <label className="label-section block mb-1">MODEL UNIT</label>
                  <input
                    {...register('unit_model')}
                    placeholder="Chery Tiggo 5x Pro"
                    className="w-full h-[36px] px-3 text-[13px] rounded outline-none"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      border: '1px solid var(--border-input)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              )}

              {!otomotif && (
                <div>
                  <label className="label-section block mb-1">SCOPE PROJECT</label>
                  <input
                    {...register('project_scope')}
                    placeholder="Website company profile + CMS"
                    className="w-full h-[36px] px-3 text-[13px] rounded outline-none"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      border: '1px solid var(--border-input)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Server error */}
          {serverError && (
            <p className="text-[12px] px-3 py-2 rounded" style={{ color: 'var(--danger)', backgroundColor: 'var(--danger-bg)' }}>
              {serverError}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-[36px] rounded text-[13px] transition-colors"
              style={{
                backgroundColor: 'var(--bg-page)',
                border: '1px solid var(--border-input)',
                color: 'var(--text-secondary)',
              }}
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 h-[36px] rounded text-[13px] font-medium transition-colors flex items-center justify-center gap-2"
              style={{
                backgroundColor: isPending ? 'var(--text-secondary)' : 'var(--text-primary)',
                color: 'var(--text-inverted)',
              }}
            >
              {isPending ? (
                <><Loader2 size={13} className="animate-spin" /> Menyimpan...</>
              ) : (
                'Simpan Lead'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
