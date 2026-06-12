'use client'

import { useState, useEffect, useCallback, useTransition } from 'react'
import { createClient } from '@/backend/supabase/client'
import { addActivity, closeDeal, deleteDeal, deleteActivity } from '@/backend/actions/lead'
import { useToast } from '@/frontend/components/ui/toast-provider'
import type { KanbanDeal } from '@/backend/data/kanban'
import {
  X, Phone, Mail, MessageCircle, Users, FileText, MessageSquare,
  CheckCircle2, XCircle, Loader2, Trash2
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
function ActivityTimeline({ activities, onDelete }: { activities: Activity[], onDelete: (id: string) => void }) {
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
          <div key={activity.id} className="flex gap-3 group">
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
                <button 
                  onClick={() => onDelete(activity.id)}
                  className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded text-[var(--danger)] hover:bg-[var(--bg-hover)]"
                  title="Hapus aktivitas"
                >
                  <Trash2 size={11} />
                </button>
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
        if (res.crossSold) {
          setTimeout(() => toast('🤖 Prospek Cross-Sell Otomatis Dibuat ke Agensi Web!', 'success'), 600)
        }
        onClose()
      } else {
        toast(res.error ?? 'Gagal menutup deal', 'error')
      }
    })
  }

  function handleDeleteDeal() {
    if (!window.confirm('Yakin ingin menghapus lead ini beserta seluruh datanya?')) return
    startTransition(async () => {
      const res = await deleteDeal(deal.id, pipelineSlug)
      if (res.success) {
        toast('Lead berhasil dihapus', 'success')
        onClose()
      } else {
        toast(res.error ?? 'Gagal menghapus lead', 'error')
      }
    })
  }

  function handleDeleteActivity(activityId: string) {
    if (!window.confirm('Hapus aktivitas ini?')) return
    startTransition(async () => {
      const res = await deleteActivity(activityId, pipelineSlug)
      if (res.success) {
        toast('Aktivitas dihapus', 'success')
        setActivities(prev => prev.filter(a => a.id !== activityId))
      } else {
        toast(res.error ?? 'Gagal menghapus aktivitas', 'error')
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
        className="fixed right-0 top-0 h-full z-50 flex flex-col animate-fade-in overflow-hidden w-[440px] max-w-[100vw]"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderLeft: '1px solid var(--border-input)',
        }}
      >
        {/* ── Header ── */}
        <div
          className="flex items-start justify-between px-7 py-5 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border-card)' }}
        >
          <div className="flex flex-col min-w-0">
            <h2 className="text-[16px] font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>
              {loading ? '...' : contact?.nama ?? deal.contact_nama}
            </h2>
            {contact?.business_name && (
              <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {contact.business_name}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              <span className="text-[10px] px-2 py-0.5 rounded-full inline-flex items-center font-medium" style={{ backgroundColor: 'var(--bg-page)', border: `1px solid ${pipelineColor}4D`, color: pipelineColor }}>
                {pipelineName}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full inline-flex items-center font-medium" style={{ backgroundColor: 'var(--bg-page)', border: '1px solid var(--border-card)', color: 'var(--text-inactive)' }}>
                {stageName}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded -mr-2" style={{ color: 'var(--text-inactive)' }}>
            <X size={16} />
          </button>
        </div>

        {/* ── Action Row ── */}
        <div className="px-7 py-3.5 flex flex-wrap gap-1.5 flex-shrink-0" style={{ borderBottom: '1px solid var(--border-card)' }}>
          <a
            href={`https://wa.me/${waPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white h-[30px] px-3 rounded-[5px] text-[12px] font-medium flex items-center gap-1.5 hover:bg-[#20bd5a] transition-colors"
          >
            <MessageCircle size={14} /> WA
          </a>
          <a
            href={`tel:${contact?.phone}`}
            className="bg-transparent border h-[30px] px-3 rounded-[5px] text-[12px] font-medium flex items-center gap-1.5 transition-colors"
            style={{ borderColor: 'var(--border-input)', color: 'var(--text-inactive)' }}
          >
            <Phone size={14} /> Call
          </a>
          {contact?.email && (
            <a
              href={`mailto:${contact.email}`}
              className="bg-transparent border h-[30px] px-3 rounded-[5px] text-[12px] font-medium flex items-center gap-1.5 transition-colors"
              style={{ borderColor: 'var(--border-input)', color: 'var(--text-inactive)' }}
            >
              <Mail size={14} /> Email
            </a>
          )}
          {contact && (
            <button
              onClick={() => onEdit(deal, contact)}
              className="bg-transparent border h-[30px] px-3 rounded-[5px] text-[12px] font-medium flex items-center gap-1.5 transition-colors"
              style={{ borderColor: 'var(--border-input)', color: 'var(--text-inactive)' }}
            >
              <FileText size={14} /> Edit
            </button>
          )}
          <div className="ml-auto flex gap-1.5">
            <button
              onClick={() => handleCloseDeal(true)}
              disabled={isPending}
              className="bg-transparent border h-[30px] px-3 rounded-[5px] text-[12px] font-medium flex items-center gap-1.5 transition-colors"
              style={{ borderColor: 'rgba(61,214,140,0.3)', color: 'var(--success)' }}
            >
              {isPending ? <Loader2 size={12} className="animate-spin" /> : <CheckCircle2 size={14} />} Won
            </button>
            <button
              onClick={() => handleCloseDeal(false)}
              disabled={isPending}
              className="bg-transparent border h-[30px] px-3 rounded-[5px] text-[12px] font-medium flex items-center gap-1.5 transition-colors"
              style={{ borderColor: 'rgba(229,72,77,0.3)', color: 'var(--danger)' }}
            >
              <XCircle size={14} /> Kalah
            </button>
            <button
              onClick={handleDeleteDeal}
              disabled={isPending}
              className="bg-transparent h-[30px] px-2.5 rounded-[5px] flex items-center justify-center transition-colors hover:bg-[var(--bg-hover)]"
              style={{ color: 'var(--danger)' }}
              title="Hapus Deal"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {/* ── Scrollable content ── */}
        <div className="flex-1 overflow-y-auto">

          {/* ── Contact section ── */}
          <div className="px-7 py-5 space-y-2">
            <p className="label-section mb-3.5">KONTAK</p>

            {loading ? (
              <div className="space-y-2 animate-pulse">
                {[1, 2].map(i => (
                  <div key={i} className="h-4 rounded w-48" style={{ backgroundColor: 'var(--bg-hover)' }} />
                ))}
              </div>
            ) : contact ? (
              <div className="flex flex-col">
                <div className="flex justify-between items-center h-[32px]">
                  <span className="text-[12px] w-24" style={{ color: 'var(--text-muted)' }}>Nama</span>
                  <span className="text-[13px]" style={{ color: 'var(--text-primary)' }}>{contact.nama}</span>
                </div>
                {contact.business_name && (
                  <div className="flex justify-between items-center h-[32px]">
                    <span className="text-[12px] w-24" style={{ color: 'var(--text-muted)' }}>Bisnis</span>
                    <span className="text-[13px]" style={{ color: 'var(--text-inactive)' }}>{contact.business_name}</span>
                  </div>
                )}
                <div className="flex justify-between items-center h-[32px]">
                  <span className="text-[12px] w-24" style={{ color: 'var(--text-muted)' }}>Telepon</span>
                  <span className="font-mono text-[13px]" style={{ color: 'var(--text-inactive)' }}>{contact.phone}</span>
                </div>
                {contact.email && (
                  <div className="flex justify-between items-center h-[32px]">
                    <span className="text-[12px] w-24" style={{ color: 'var(--text-muted)' }}>Email</span>
                    <span className="text-[13px]" style={{ color: 'var(--text-inactive)' }}>{contact.email}</span>
                  </div>
                )}
                {contact.alamat && (
                  <div className="flex justify-between items-center h-[32px]">
                    <span className="text-[12px] w-24" style={{ color: 'var(--text-muted)' }}>Alamat</span>
                    <span className="text-[13px] text-right truncate max-w-[200px]" title={contact.alamat} style={{ color: 'var(--text-inactive)' }}>
                      {contact.alamat}
                    </span>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          <Divider />

          {/* ── Deal section ── */}
          <div className="px-7 py-5">
            <p className="label-section mb-3.5">DEAL</p>
            <div className="flex flex-col">
              {[
                { label: 'Judul',    value: deal.title },
                { label: 'Nilai',    value: formatIDR(deal.value), isMono: true },
                { label: 'Stage',    value: stageName },
                { label: 'Pipeline', value: pipelineName },
                {
                  label: 'Target',
                  value: deal.expected_close_date
                    ? new Date(deal.expected_close_date as string).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                    : '—'
                },
              ].map(row => (
                <div key={row.label} className="flex justify-between items-center h-[32px]">
                  <span className="text-[12px] w-24" style={{ color: 'var(--text-muted)' }}>
                    {row.label}
                  </span>
                  <span className={`text-[12px] text-right ${row.isMono ? 'font-mono text-[13px]' : ''}`} style={{ color: row.isMono ? 'var(--text-primary)' : 'var(--text-inactive)' }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Divider />

          {/* ── Add activity ── */}
          <div className="px-7 py-5">
            <p className="label-section mb-3.5">LOG AKTIVITAS BARU</p>
            <AddActivityForm
              dealId={deal.id}
              pipelineSlug={pipelineSlug}
              onSuccess={refetchActivities}
            />
          </div>
          
          <Divider />

          {/* ── Activity timeline ── */}
          <div className="px-7 py-5">
            <div className="flex items-center justify-between mb-3.5">
              <p className="label-section">RIWAYAT ({activities.length})</p>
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
              <ActivityTimeline activities={activities} onDelete={handleDeleteActivity} />
            )}
          </div>

          {/* Bottom padding */}
          <div className="h-6" />
        </div>
      </div>
    </>
  )
}
