'use client'

import { useState, useMemo, useEffect } from 'react'
import { MessageCircle, ChevronUp, ChevronDown, ChevronsUpDown, Edit2 } from 'lucide-react'
import type { ContactRow, ContactDeal } from '@/features/contacts/data'
import EditContactDialog from './edit-contact-dialog'
import { useToast } from '@/components/ui/toast-provider'

// ─── Helpers ──────────────────────────────────────────────────
function formatIDR(v: number) {
  if (v === 0) return '—'
  if (v >= 1_000_000_000) return `Rp ${(v / 1_000_000_000).toFixed(1)}M`
  if (v >= 1_000_000) return `Rp ${Math.round(v / 1_000_000)}jt`
  return `Rp ${Math.round(v / 1_000)}rb`
}

function timeAgo(dateStr: string | null) {
  if (!dateStr) return '—'
  const diff  = Date.now() - new Date(dateStr).getTime()
  const hours = Math.floor(diff / 3_600_000)
  const days  = Math.floor(diff / 86_400_000)
  if (hours < 1)  return 'baru saja'
  if (hours < 24) return `${hours}j lalu`
  if (days  < 7)  return `${days}h lalu`
  return `${Math.floor(days / 7)}mg lalu`
}

type SortKey = 'nama' | 'total_value' | 'active_deals' | 'last_activity' | 'created_at'
type SortDir = 'asc' | 'desc'
type FilterPipeline = 'all' | 'otomotif' | 'agensi'
type FilterStatus   = 'all' | 'active' | 'won' | 'lost'

// ─── Sort icon ────────────────────────────────────────────────
function SortIcon({ col, sortKey, dir }: { col: SortKey; sortKey: SortKey; dir: SortDir }) {
  if (col !== sortKey) return <ChevronsUpDown size={11} style={{ color: 'var(--text-faint)' }} />
  return dir === 'asc'
    ? <ChevronUp   size={11} style={{ color: 'var(--text-primary)' }} />
    : <ChevronDown size={11} style={{ color: 'var(--text-primary)' }} />
}

// ─── Deal badges ──────────────────────────────────────────────
function DealBadges({ deals }: { deals: ContactDeal[] }) {
  if (deals.length === 0) return <span style={{ color: 'var(--text-faint)' }} className="text-[12px]">—</span>

  const top = deals.slice(0, 2)
  const rest = deals.length - top.length

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {top.map(d => (
        <span
          key={d.id}
          className="flex items-center gap-1 h-[20px] px-2 rounded-full text-[10px] max-w-[120px] truncate"
          style={{
            backgroundColor: `${d.pipeline_color}15`,
            border:          `1px solid ${d.pipeline_color}40`,
            color:           d.pipeline_color,
          }}
          title={`${d.title} — ${d.stage_name}`}
        >
          <span className="truncate">{d.pipeline_name.split(' ')[0]}</span>
          <span style={{ color: 'var(--text-faint)' }}>·</span>
          <span className="truncate" style={{ color: 'var(--text-muted)' }}>{d.stage_name}</span>
        </span>
      ))}
      {rest > 0 && (
        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>+{rest}</span>
      )}
    </div>
  )
}

// ─── Filter bar ───────────────────────────────────────────────
interface FilterBarProps {
  search:        string
  setSearch:     (v: string) => void
  pipeline:      FilterPipeline
  setPipeline:   (v: FilterPipeline) => void
  status:        FilterStatus
  setStatus:     (v: FilterStatus) => void
  total:         number
  filtered:      number
}

function FilterBar({ search, setSearch, pipeline, setPipeline, status, setStatus, total, filtered }: FilterBarProps) {
  const pipelineOpts: { value: FilterPipeline; label: string }[] = [
    { value: 'all',      label: 'Semua Pipeline' },
    { value: 'otomotif', label: '🚗 Otomotif'   },
    { value: 'agensi',   label: '💻 Agensi'     },
  ]
  const statusOpts: { value: FilterStatus; label: string }[] = [
    { value: 'all',    label: 'Semua Status' },
    { value: 'active', label: 'Active'       },
    { value: 'won',    label: 'Closed Won'   },
    { value: 'lost',   label: 'Closed Lost'  },
  ]

  const selectCls = "h-[30px] px-2.5 rounded text-[12px] outline-none transition-colors appearance-none cursor-pointer"
  const selectStyle: React.CSSProperties = {
    backgroundColor: 'var(--bg-hover)',
    border:          '1px solid var(--border-card)',
    color:           'var(--text-secondary)',
  }

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Cari nama, nomor, email..."
        className="h-[30px] px-3 rounded text-[12px] outline-none"
        style={{
          width: '220px',
          backgroundColor: 'var(--bg-hover)',
          border: '1px solid var(--border-card)',
          color: 'var(--text-primary)',
        }}
      />

      {/* Pipeline filter */}
      <select value={pipeline} onChange={e => setPipeline(e.target.value as FilterPipeline)} className={selectCls} style={selectStyle}>
        {pipelineOpts.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>

      {/* Status filter */}
      <select value={status} onChange={e => setStatus(e.target.value as FilterStatus)} className={selectCls} style={selectStyle}>
        {statusOpts.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>

      {/* Result count */}
      <span className="text-[12px] ml-auto" style={{ color: 'var(--text-muted)' }}>
        {filtered === total ? `${total} kontak` : `${filtered} dari ${total} kontak`}
      </span>
    </div>
  )
}

// ─── Main Table ───────────────────────────────────────────────
export default function ContactsTable({ contacts }: { contacts: ContactRow[] }) {
  const [search,   setSearch]   = useState('')
  const [pipeline, setPipeline] = useState<FilterPipeline>('all')
  const [status,   setStatus]   = useState<FilterStatus>('all')
  const [sortKey,  setSortKey]  = useState<SortKey>('created_at')
  const [sortDir,  setSortDir]  = useState<SortDir>('desc')
  const [page,     setPage]     = useState(0)
  const [editingContact, setEditingContact] = useState<ContactRow | null>(null)
  const { toast } = useToast()
  const PAGE_SIZE = 25

  // Restore Save View
  useEffect(() => {
    try {
      const saved = localStorage.getItem('contacts_view_prefs')
      if (saved) {
        const p = JSON.parse(saved)
        // eslint-disable-next-line
        if (p.pipeline) setPipeline(p.pipeline)
        // eslint-disable-next-line
        if (p.status) setStatus(p.status)
        // eslint-disable-next-line
        if (p.sortKey) setSortKey(p.sortKey)
        // eslint-disable-next-line
        if (p.sortDir) setSortDir(p.sortDir)
      }
    } catch {}
  }, [])

  // Persist Save View
  useEffect(() => {
    localStorage.setItem('contacts_view_prefs', JSON.stringify({ pipeline, status, sortKey, sortDir }))
  }, [pipeline, status, sortKey, sortDir])

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
    setPage(0)
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()

    return contacts
      .filter(c => {
        // Search filter
        if (q) {
          const match = c.nama.toLowerCase().includes(q)
            || c.phone.includes(q)
            || (c.email?.toLowerCase().includes(q) ?? false)
            || c.deals.some(d => d.title.toLowerCase().includes(q))
          if (!match) return false
        }

        // Pipeline filter
        if (pipeline !== 'all') {
          const hasPipeline = c.deals.some(d =>
            d.pipeline_name.toLowerCase().includes(pipeline === 'otomotif' ? 'otomotif' : 'agensi')
          )
          if (!hasPipeline) return false
        }

        // Status filter
        if (status !== 'all') {
          const hasStatus = c.deals.some(d => {
            if (status === 'active') return d.is_won === null
            if (status === 'won')    return d.is_won === true
            if (status === 'lost')   return d.is_won === false
            return true
          })
          if (!hasStatus) return false
        }

        return true
      })
      .sort((a, b) => {
        let va: string | number
        let vb: string | number

        switch (sortKey) {
          case 'nama':         va = a.nama;         vb = b.nama;         break
          case 'total_value':  va = a.total_value;  vb = b.total_value;  break
          case 'active_deals': va = a.active_deals; vb = b.active_deals; break
          case 'last_activity': va = a.last_activity ?? ''; vb = b.last_activity ?? ''; break
          case 'created_at':   va = a.created_at;   vb = b.created_at;   break
          default:             va = a.created_at;   vb = b.created_at;
        }

        const cmp = typeof va === 'string'
          ? va.localeCompare(vb as string)
          : (va as number) - (vb as number)
        return sortDir === 'asc' ? cmp : -cmp
      })
  }, [contacts, search, pipeline, status, sortKey, sortDir])

  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)

  if (contacts.length === 0) {
    return (
      <div
        className="rounded-md p-12 text-center"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-card)' }}
      >
        <p className="text-[24px] mb-3">📋</p>
        <p className="text-[14px] font-medium" style={{ color: 'var(--text-secondary)' }}>Belum ada kontak</p>
        <p className="text-[13px] mt-1" style={{ color: 'var(--text-muted)' }}>
          Tambah lead pertama di pipeline Otomotif atau Agensi.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Filter bar */}
      <FilterBar
        search={search} setSearch={v => { setSearch(v); setPage(0) }}
        pipeline={pipeline} setPipeline={v => { setPipeline(v); setPage(0) }}
        status={status} setStatus={v => { setStatus(v); setPage(0) }}
        total={contacts.length} filtered={filtered.length}
      />

      {/* Table */}
      {/* Table container with horizontal scroll */}
      <div className="overflow-x-auto relative rounded-md" style={{ border: '1px solid var(--border-card)', backgroundColor: 'var(--bg-app)' }}>
        {/* Header */}
        <div
          className="grid text-left sticky top-0 z-10"
          style={{
            gridTemplateColumns: '240px 140px minmax(200px, 1fr) 120px 100px 80px',
            backgroundColor: 'var(--bg-root)',
            borderBottom: '1px solid var(--border-card)',
            minWidth: '900px',
          }}
        >
          {[
            { key: 'nama'        as SortKey, label: 'NAMA',        sort: true  },
            { key: 'created_at'  as SortKey, label: 'NO HP',        sort: false },
            { key: 'active_deals'as SortKey, label: 'PIPELINE',     sort: true  },
            { key: 'total_value' as SortKey, label: 'TOTAL NILAI',  sort: true  },
            { key: 'last_activity' as SortKey, label: 'AKTIVITAS',  sort: true  },
            { key: 'created_at'  as SortKey, label: 'AKSI',         sort: false },
          ].map(col => (
            <div
              key={`${col.key}-${col.label}`}
              className="px-4 py-2 flex items-center gap-1 group transition-colors hover:text-[var(--text-primary)]"
              onClick={() => col.sort && handleSort(col.key)}
              style={{ cursor: col.sort ? 'pointer' : 'default' }}
            >
              <span className="text-[10px] font-medium tracking-widest uppercase text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                {col.label}
              </span>
              {col.sort && <SortIcon col={col.key} sortKey={sortKey} dir={sortDir} />}
            </div>
          ))}
        </div>

        {/* Body */}
        {filtered.length === 0 ? (
          <div
            className="px-6 py-10 text-center"
            style={{ backgroundColor: 'var(--bg-card)' }}
          >
            <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
              Tidak ada kontak yang cocok dengan filter.
            </p>
          </div>
        ) : (
          paginated.map((contact, idx) => {
            const waPhone = contact.phone.replace(/\D/g, '')
            return (
              <div
                key={contact.id}
                className="grid transition-colors group h-[44px] items-center"
                style={{
                  gridTemplateColumns: '240px 140px minmax(200px, 1fr) 120px 100px 80px',
                  backgroundColor: 'var(--bg-app)',
                  borderBottom: idx < paginated.length - 1 ? '1px solid var(--border-faint)' : undefined,
                  minWidth: '900px',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--bg-hover)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--bg-app)' }}
              >
                {/* Nama */}
                <div className="px-4 flex flex-col justify-center min-w-0">
                  <p className="text-[13px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    {contact.nama}
                  </p>
                  {contact.email && (
                    <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                      {contact.email}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="px-4 flex items-center">
                  <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {contact.phone}
                  </span>
                </div>

                {/* Pipeline deals */}
                <div className="px-4 flex items-center min-w-0">
                  <DealBadges deals={contact.deals} />
                </div>

                {/* Total value */}
                <div className="px-4 flex items-center">
                  <span
                    className="text-[11px] font-mono"
                    style={{ color: contact.total_value > 0 ? 'var(--text-muted)' : 'var(--text-faint)' }}
                  >
                    {formatIDR(contact.total_value)}
                  </span>
                </div>

                {/* Last activity */}
                <div className="px-4 flex items-center">
                  <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    {timeAgo(contact.last_activity)}
                  </span>
                </div>

                {/* Actions */}
                <div className="px-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditingContact(contact)}
                    title="Edit Kontak"
                    className="w-[26px] h-[26px] rounded-[3px] flex items-center justify-center transition-colors text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                  >
                    <Edit2 size={13} />
                  </button>
                  <a
                    href={`https://wa.me/${waPhone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Buka WhatsApp"
                    className="w-[26px] h-[26px] rounded-[3px] flex items-center justify-center transition-colors text-[var(--text-muted)] hover:text-[var(--success)] hover:bg-[var(--bg-elevated)]"
                  >
                    <MessageCircle size={14} />
                  </a>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
            Halaman {page + 1} dari {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="h-[28px] px-3 rounded text-[12px] transition-colors"
              style={{
                backgroundColor: 'var(--bg-hover)',
                border:          '1px solid var(--border-card)',
                color:           page === 0 ? 'var(--text-faint)' : 'var(--text-secondary)',
                cursor:          page === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              ← Sebelumnya
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="h-[28px] px-3 rounded text-[12px] transition-colors"
              style={{
                backgroundColor: 'var(--bg-hover)',
                border:          '1px solid var(--border-card)',
                color:           page >= totalPages - 1 ? 'var(--text-faint)' : 'var(--text-secondary)',
                cursor:          page >= totalPages - 1 ? 'not-allowed' : 'pointer',
              }}
            >
              Berikutnya →
            </button>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingContact && (
        <EditContactDialog
          contact={editingContact}
          open={!!editingContact}
          onClose={() => setEditingContact(null)}
          onSuccess={() => {
            setEditingContact(null)
            toast('Kontak berhasil diperbarui', 'success')
          }}
        />
      )}
    </div>
  )
}
