'use client'

import { useState, useEffect, useCallback, useTransition } from 'react'
import { createClient } from '@/lib/supabase/client'
import { addActivity, closeDeal } from '@/lib/actions/lead'
import { useToast } from '@/components/ui/toast-provider'
import type { KanbanDeal } from '@/lib/data/kanban'
import {
  X, Phone, Mail, MessageCircle, Users, FileText, MessageSquare,
  ExternalLink, CheckCircle2, XCircle, Loader2,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────
interface Activity {
  id:            string
  activity_type: 'call' | 'email' | 'whatsapp' | 'meeting' | 'sms' | 'note'
  subject:       string | null
  notes:         string | null
  is_outbound:   boolean
  created_at:    string
}

interface ContactDetail {
  id:            string
  nama:          string
  phone:         string
  email:         string | null
  alamat:        string | null
  business_name: string | null
}

// ─── Helpers ──────────────────────────────────────────────────
const ACTIVITY_META: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  call:      { icon: Phone,          color: '#8B7CF6', label: 'Telepon'    },
  email:     { icon: Mail,           color: '#60A5FA', label: 'Email'      },
  whatsapp:  { icon: MessageCircle,  color: '#3DD68C', label: 'WhatsApp'   },
  meeting:   { icon: Users,          color: '#C2955D', label: 'Meeting'    },
  sms:       { icon: MessageSquare,  color: '#A8A8A8', label: 'SMS'        },
  note:      { icon: FileText,       color: '#666666', label: 'Catatan'    },
}

const ACTIVITY_TYPES = ['call', 'whatsapp', 'meeting', 'email', 'note'] as const

function formatIDR(v: number) {
  if (v === 0) return '—'
  if (v >= 1_000_000_000) return `Rp ${(v / 1_000_000_000).toFixed(1)}M`
  if (v >= 1_000_000)     return `Rp ${Math.round(v / 1_000_000)}jt`
  return `Rp ${Math.round(v / 1_000)}rb`
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins  = Math.floor(diff / 60_000)
  const hours = Math.floor(diff / 3_600_000)
  const days  = Math.floor(diff / 86_400_000)
  if (mins  < 1)  return 'baru saja'
  if (hours < 1)  return `${mins}m lalu`
  if (hours < 24) return `${hours}j lalu`
  if (days  < 7)  return `${days}h lalu`
  return `${Math.floor(days / 7)}mg lalu`
}

// ─── Divider ─────────────────────────────────────────────────
function Divider() {
  return <div style={{ height: 1, backgroundColor: 'var(--border-card)' }} />
}

// ─── Activity Timeline ────────────────────────────────────────
function ActivityTimeline({ activities }: { activities: Activity[] }) {
  if (activities.length === 0) {
    return (
      <div className="py-6 text-center">
        <p className="text-[12px]" style={{ color: 'var(--text-faint)' }}>Belum ada aktivitas.</p>
        <p className="text-[11px] mt-1" style={{ color: 'var(--text-faint)' }}>Log aktivitas pertama di bawah.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {activities.map(activity => {
        const meta = ACTIVITY_META[activity.activity_type]
        const Icon = meta.icon
        return (
          <div key={activity.id} className="flex gap-3">
            {/* Icon + line */}
            <div className="flex flex-col items-center gap-1">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${meta.color}18`, border: `1px solid ${meta.color}44` }}
              >
                <Icon size={12} style={{ color: meta.color }} />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 pb-3" style={{ borderBottom: '1px solid var(--border-card)' }}>
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {meta.label}
                  {activity.is_outbound
                    ? <span style={{ color: 'var(--text-faint)' }}> · Keluar</span>
                    : <span style={{ color: 'var(--success)' }}> · Masuk</span>
                  }
                </span>
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {timeAgo(activity.created_at)}
                </span>
              </div>
              {activity.subject && (
                <p className="text-[12px]" style={{ color: 'var(--text-primary)' }}>
                  {activity.subject}
                </p>
              )}
              {activity.notes && (
                <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {activity.notes}
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Add Activity Form ────────────────────────────────────────
function AddActivityForm({
  dealId, pipelineSlug, onSuccess,
}: {
  dealId: string
  pipelineSlug: string
  onSuccess: () => void
}) {
  const [type,    setType]    = useState<typeof ACTIVITY_TYPES[number]>('call')
  const [notes,   setNotes]   = useState('')
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      const res = await addActivity(
        { deal_id: dealId, activity_type: type, notes: notes || undefined, is_outbound: true },
        pipelineSlug
      )
      if (res.success) {
        setNotes('')
        toast('Aktivitas berhasil dicatat', 'success')
        onSuccess()
      } else {
        setError(res.error ?? 'Gagal menyimpan')
        toast(res.error ?? 'Gagal menyimpan aktivitas', 'error')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Type selector */}
      <div className="flex gap-1 flex-wrap">
        {ACTIVITY_TYPES.map(t => {
          const meta = ACTIVITY_META[t]
          const Icon = meta.icon
          const active = type === t
          return (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className="flex items-center gap-1.5 h-[26px] px-2.5 rounded text-[11px] transition-colors"
              style={{
                backgroundColor: active ? `${meta.color}22` : 'var(--bg-hover)',
                border:          `1px solid ${active ? meta.color + '66' : 'var(--border-card)'}`,
                color:           active ? meta.color : 'var(--text-inactive)',
              }}
            >
              <Icon size={10} />
              {meta.label}
            </button>
          )
        })}
      </div>

      {/* Notes */}
      <textarea
        value={notes}
        onChange={e => setNotes(e.target.value)}
        placeholder="Catatan singkat (opsional)..."
        rows={2}
        className="w-full px-3 py-2 text-[12px] rounded outline-none resize-none"
        style={{
          backgroundColor: 'var(--bg-page)',
          border:          '1px solid var(--border-input)',
          color:           'var(--text-primary)',
        }}
      />

      {error && <p className="text-[11px]" style={{ color: 'var(--danger)' }}>{error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="w-full h-[32px] rounded text-[12px] font-medium flex items-center justify-center gap-2 transition-colors"
        style={{
          backgroundColor: isPending ? 'var(--text-secondary)' : 'var(--text-primary)',
          color: 'var(--text-inverted)',
        }}
      >
        {isPending ? <><Loader2 size={11} className="animate-spin" /> Menyimpan...</> : 'Log Aktivitas'}
      </button>
    </form>
  )
}

// ─── Main Panel ───────────────────────────────────────────────
interface LeadDetailPanelProps {
  deal:         KanbanDeal
  pipelineColor: string
  pipelineName:  string
  pipelineSlug:  string
  stageName:     string
  onClose:       () => void
  onEdit:        (deal: KanbanDeal, contact: ContactDetail) => void
}

export default function LeadDetailPanel({
  deal, pipelineColor, pipelineName, pipelineSlug, stageName, onClose, onEdit,
}: LeadDetailPanelProps) {
  const [contact,    setContact]    = useState<ContactDetail | null>(null)
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading,    setLoading]    = useState(true)
  const [isPending,  startTransition] = useTransition()
  const { toast } = useToast()

  const supabase = createClient()



  useEffect(() => {
    let cancelled = false
    async function run() {
      const [contactRes, activitiesRes] = await Promise.all([
        supabase.from('contacts').select('id, nama, phone, email, alamat, business_name').eq('id', deal.contact_id as string).single(),
        supabase.from('activities').select('id, activity_type, subject, notes, is_outbound, created_at').eq('deal_id', deal.id).order('created_at', { ascending: false }),
      ])
      if (cancelled) return
      if (contactRes.data) setContact(contactRes.data as ContactDetail)
      if (activitiesRes.data) setActivities(activitiesRes.data as Activity[])
      setLoading(false)
    }
    run()
    return () => { cancelled = true }
  }, [deal.id, deal.contact_id]) // eslint-disable-line react-hooks/exhaustive-deps

  // Refetch activities after adding new one
  const refetchActivities = useCallback(async () => {
    const { data } = await supabase
      .from('activities')
      .select('id, activity_type, subject, notes, is_outbound, created_at')
      .eq('deal_id', deal.id)
      .order('created_at', { ascending: false })
    if (data) setActivities(data as Activity[])
  }, [deal.id]) // eslint-disable-line

  function handleCloseDeal(isWon: boolean) {
    startTransition(async () => {
      const res = await closeDeal(deal.id, isWon, pipelineSlug)
      if (res.success) {
        toast(isWon ? '🎉 Closed Won — deal berhasil ditutup!' : 'Deal ditutup sebagai Lost', isWon ? 'success' : 'info')
        onClose()
      } else {
        toast(res.error ?? 'Gagal menutup deal', 'error')
      }
    })
  }

  const waPhone = contact?.phone.replace(/\D/g, '')

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="fixed right-0 top-0 h-full z-50 flex flex-col animate-fade-in overflow-hidden"
        style={{
          width: '380px',
          backgroundColor: 'var(--bg-card)',
          borderLeft: '1px solid var(--border-input)',
        }}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border-card)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: pipelineColor }} />
            <span className="text-[13px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
              {loading ? '...' : contact?.nama ?? deal.contact_nama}
            </span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {contact && (
              <button
                onClick={() => onEdit(deal, contact)}
                className="h-[26px] px-2.5 rounded text-[11px] transition-colors"
                style={{
                  backgroundColor: 'var(--bg-hover)',
                  border:          '1px solid var(--border-card)',
                  color:           'var(--text-secondary)',
                }}
              >
                Edit
              </button>
            )}
            <button onClick={onClose} className="p-1 rounded" style={{ color: 'var(--text-inactive)' }}>
              <X size={14} />
            </button>
          </div>
        </div>

        {/* ── Scrollable content ── */}
        <div className="flex-1 overflow-y-auto">

          {/* ── Contact section ── */}
          <div className="px-5 py-4 space-y-2">
            <p className="label-section mb-2">KONTAK</p>

            {loading ? (
              <div className="space-y-2 animate-pulse">
                {[1, 2].map(i => (
                  <div key={i} className="h-4 rounded w-48" style={{ backgroundColor: 'var(--bg-hover)' }} />
                ))}
              </div>
            ) : contact ? (
              <>
                {/* Phone + WA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone size={12} style={{ color: 'var(--text-muted)' }} />
                    <span className="text-[13px] mono" style={{ color: 'var(--text-primary)' }}>
                      {contact.phone}
                    </span>
                  </div>
                  <a
                    href={`https://wa.me/${waPhone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 h-[22px] px-2 rounded text-[11px] transition-colors"
                    style={{
                      backgroundColor: 'var(--success-bg)',
                      border:          '1px solid var(--success-border)',
                      color:           'var(--success)',
                    }}
                  >
                    <MessageCircle size={10} />
                    WhatsApp
                    <ExternalLink size={9} />
                  </a>
                </div>

                {/* Email */}
                {contact.email && (
                  <div className="flex items-center gap-2">
                    <Mail size={12} style={{ color: 'var(--text-muted)' }} />
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[13px]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {contact.email}
                    </a>
                  </div>
                )}

                {/* Alamat */}
                {contact.alamat && (
                  <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    {contact.alamat}
                  </p>
                )}
              </>
            ) : null}
          </div>

          <Divider />

          {/* ── Deal section ── */}
          <div className="px-5 py-4">
            <p className="label-section mb-3">DEAL</p>
            <div className="space-y-2">
              {[
                { label: 'Judul',    value: deal.title },
                { label: 'Nilai',    value: formatIDR(deal.value) },
                { label: 'Stage',    value: stageName },
                { label: 'Pipeline', value: pipelineName },
                {
                  label: 'Estimasi tutup',
                  value: deal.expected_close_date
                    ? new Date(deal.expected_close_date as string).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                    : '—'
                },
              ].map(row => (
                <div key={row.label} className="flex items-start justify-between gap-4">
                  <span className="text-[11px] flex-shrink-0 w-24" style={{ color: 'var(--text-inactive)' }}>
                    {row.label}
                  </span>
                  <span className="text-[12px] text-right" style={{ color: 'var(--text-primary)' }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Close deal buttons */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleCloseDeal(true)}
                disabled={isPending}
                className="flex-1 h-[30px] rounded text-[12px] flex items-center justify-center gap-1.5 transition-colors"
                style={{
                  backgroundColor: 'var(--success-bg)',
                  border:          '1px solid var(--success-border)',
                  color:           'var(--success)',
                }}
              >
                {isPending ? <Loader2 size={11} className="animate-spin" /> : <CheckCircle2 size={11} />}
                Closed Won
              </button>
              <button
                onClick={() => handleCloseDeal(false)}
                disabled={isPending}
                className="flex-1 h-[30px] rounded text-[12px] flex items-center justify-center gap-1.5 transition-colors"
                style={{
                  backgroundColor: 'var(--danger-bg)',
                  border:          '1px solid var(--danger-border)',
                  color:           'var(--danger)',
                }}
              >
                <XCircle size={11} />
                Closed Lost
              </button>
            </div>
          </div>

          <Divider />

          {/* ── Activity timeline ── */}
          <div className="px-5 py-4">
            <div className="flex items-center justify-between mb-3">
              <p className="label-section">AKTIVITAS ({activities.length})</p>
            </div>

            {loading ? (
              <div className="space-y-3 animate-pulse">
                {[1, 2].map(i => (
                  <div key={i} className="flex gap-3">
                    <div className="w-7 h-7 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--bg-hover)' }} />
                    <div className="flex-1">
                      <div className="h-3 w-28 rounded mb-1.5" style={{ backgroundColor: 'var(--bg-hover)' }} />
                      <div className="h-2.5 w-40 rounded" style={{ backgroundColor: 'var(--bg-card)' }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ActivityTimeline activities={activities} />
            )}
          </div>

          <Divider />

          {/* ── Add activity ── */}
          <div className="px-5 py-4">
            <p className="label-section mb-3">LOG AKTIVITAS BARU</p>
            <AddActivityForm
              dealId={deal.id}
              pipelineSlug={pipelineSlug}
              onSuccess={refetchActivities}
            />
          </div>

          {/* Bottom padding */}
          <div className="h-6" />
        </div>
      </div>
    </>
  )
}
