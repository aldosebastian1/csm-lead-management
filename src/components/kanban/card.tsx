'use client'

import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import type { KanbanDeal } from '@/lib/data/kanban'

interface KanbanCardProps {
  deal: KanbanDeal
  pipelineColor: string
  slaHours: number | null
  onCardClick: (deal: KanbanDeal) => void
}

function formatIDR(value: number): string {
  if (value === 0) return ''
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}M`
  if (value >= 1_000_000) return `${Math.round(value / 1_000_000)}jt`
  return `${Math.round(value / 1_000)}rb`
}

function isSlaBreached(deal: KanbanDeal, slaHours: number | null): boolean {
  if (!slaHours) return false
  const ref = deal.last_activity_at ?? deal.created_at
  const hours = (Date.now() - new Date(ref).getTime()) / 3_600_000
  return hours > slaHours
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hours = Math.floor(diff / 3_600_000)
  if (hours < 1) return 'baru saja'
  if (hours < 24) return `${hours}j lalu`
  const days = Math.floor(hours / 24)
  return `${days}h lalu`
}

export default function KanbanCard({ deal, pipelineColor, slaHours, onCardClick }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: deal.id,
    data: { deal },
  })

  const breached = isSlaBreached(deal, slaHours)

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    opacity:   isDragging ? 0.4 : 1,
    cursor:    isDragging ? 'grabbing' : 'grab',
    zIndex:    isDragging ? 999 : undefined,
  }

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        backgroundColor: 'var(--bg-card)',
        border: `1px solid ${breached ? 'var(--danger)' : 'var(--border-card)'}`,
        borderLeft: `2px solid ${breached ? 'var(--danger)' : pipelineColor}`,
        borderRadius: 'var(--radius)',
        padding: '12px 14px',
        marginBottom: '6px',
        transition: 'border-color 150ms, background-color 150ms',
        userSelect: 'none',
      }}
      {...attributes}
      {...listeners}
      onClick={() => onCardClick(deal)}
      onMouseEnter={e => {
        if (!isDragging) {
          (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--bg-hover)'
          ;(e.currentTarget as HTMLElement).style.borderColor = breached ? 'var(--danger)' : 'var(--border-input)'
        }
      }}
      onMouseLeave={e => {
        if (!isDragging) {
          (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--bg-card)'
          ;(e.currentTarget as HTMLElement).style.borderColor = breached ? 'var(--danger)' : 'var(--border-card)'
        }
      }}
    >
      {/* Contact name */}
      <div
        className="text-[13px] font-medium leading-tight truncate"
        style={{ color: 'var(--text-primary)' }}
      >
        {deal.contact_nama}
      </div>

      {/* Deal title */}
      <div
        className="text-[11px] mt-0.5 truncate"
        style={{ color: 'var(--text-muted)' }}
      >
        {deal.title}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-2.5">
        {/* Value */}
        <span
          className="text-[11px] font-medium mono"
          style={{ color: deal.value > 0 ? 'var(--text-secondary)' : 'var(--text-faint)' }}
        >
          {deal.value > 0 ? formatIDR(deal.value) : '—'}
        </span>

        <div className="flex items-center gap-2">
          {/* SLA breach badge */}
          {breached && (
            <span className="badge-sla">SLA</span>
          )}

          {/* Time */}
          <span
            className="text-[10px]"
            style={{ color: 'var(--text-muted)' }}
          >
            {timeAgo(deal.last_activity_at ?? deal.created_at)}
          </span>
        </div>
      </div>
    </div>
  )
}
