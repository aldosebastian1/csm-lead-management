'use client'

import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import type { KanbanDeal } from '@/features/kanban/data'

interface KanbanCardProps {
  deal: KanbanDeal
  pipelineColor: string
  slaHours: number | null
  stageName?: string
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

export default function KanbanCard({ deal, pipelineColor, slaHours, stageName, onCardClick }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: deal.id,
    data: { deal },
  })

  const breached = isSlaBreached(deal, slaHours)

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    opacity:   isDragging ? 0.92 : 1,
    cursor:    isDragging ? 'grabbing' : 'grab',
    zIndex:    isDragging ? 999 : undefined,
  }

  const activeBg = isDragging ? 'var(--bg-hover)' : 'var(--bg-card)'
  const activeBorder = isDragging ? 'var(--border-focus)' : (breached ? 'var(--danger)' : 'var(--border-card)')

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        backgroundColor: activeBg,
        border: `1px solid ${activeBorder}`,
        borderLeft: breached ? '2px solid var(--danger)' : `1px solid ${activeBorder}`,
        borderRadius: '5px',
        padding: '14px 16px',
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
      <div className="flex items-center justify-between mb-1">
        <div
          className="text-[13px] font-medium leading-tight truncate"
          style={{ color: 'var(--text-primary)' }}
        >
          {deal.contact_nama}
        </div>
      </div>

      {/* Deal title */}
      <div
        className="text-[11px] mb-1 truncate"
        style={{ color: 'var(--text-muted)' }}
      >
        {deal.title}
      </div>

      {/* Phone */}
      <div
        className="text-[11px] mb-3 mono truncate"
        style={{ color: 'var(--text-inactive)' }}
      >
        {deal.contact_phone || '—'}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          <div className="w-[4px] h-[4px] rounded-full" style={{ backgroundColor: pipelineColor }}></div>
          {breached ? (
            <div 
              className="px-1.5 py-0.5 rounded-[2px] leading-none animate-pulse text-[10px]"
              style={{ backgroundColor: 'rgba(229,72,77,0.1)', color: 'var(--danger)', border: '1px solid rgba(229,72,77,0.3)' }}
            >
              SLA Breach
            </div>
          ) : (
            <div 
              className="px-1.5 py-0.5 rounded-[2px] leading-none text-[10px]"
              style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-inactive)', border: '1px solid var(--border-card)' }}
            >
              {stageName || 'Aktif'}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Time */}
          <span
            className="text-[10px]"
            style={{ color: breached ? 'var(--danger)' : 'var(--text-inactive)' }}
          >
            {timeAgo(deal.last_activity_at ?? deal.created_at)}
          </span>

          {/* Value */}
          {deal.value > 0 && (
            <span
              className="text-[10px] font-medium mono"
              style={{ color: 'var(--text-inactive)' }}
            >
              {formatIDR(deal.value)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
