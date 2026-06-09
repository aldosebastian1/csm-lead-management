'use client'

import { useDroppable } from '@dnd-kit/core'
import type { KanbanStage, KanbanDeal } from '@/lib/data/kanban'
import KanbanCard from './card'
import { Plus } from 'lucide-react'

interface KanbanColumnProps {
  stage: KanbanStage
  deals: KanbanDeal[]
  pipelineColor: string
  isLastStage: boolean
  onCardClick: (deal: KanbanDeal) => void
  onAddClick?: () => void
}

function formatIDR(value: number): string {
  if (value === 0) return 'Rp 0'
  if (value >= 1_000_000_000) return `Rp ${(value / 1_000_000_000).toFixed(1)}M`
  if (value >= 1_000_000) return `Rp ${Math.round(value / 1_000_000)}jt`
  return `Rp ${Math.round(value / 1_000)}rb`
}

export default function KanbanColumn({
  stage, deals, pipelineColor, isLastStage, onCardClick, onAddClick
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.id })

  const totalValue = deals.reduce((sum, d) => sum + d.value, 0)

  return (
    <div
      className="flex flex-col flex-shrink-0"
      style={{ width: '272px' }}
    >
      {/* Column header */}
      <div
        className="flex items-center justify-between px-3 py-2.5 rounded-t"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-card)',
          borderBottom: 'none',
        }}
      >
        <div className="flex items-center gap-2">
          {/* Accent dot */}
          <div
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: isLastStage ? pipelineColor : 'var(--border-input)' }}
          />
          <span
            className="text-[12px] font-medium"
            style={{ color: isLastStage ? pipelineColor : 'var(--text-secondary)' }}
          >
            {stage.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Deal count badge */}
          <span
            className="text-[11px] mono min-w-[18px] h-[18px] flex items-center justify-center rounded"
            style={{
              backgroundColor: deals.length > 0 ? `${pipelineColor}22` : 'var(--bg-hover)',
              color: deals.length > 0 ? pipelineColor : 'var(--text-muted)',
            }}
          >
            {deals.length}
          </span>

          {/* Add button — only on first column */}
          {onAddClick && (
            <button
              onClick={onAddClick}
              className="w-[18px] h-[18px] flex items-center justify-center rounded transition-colors"
              style={{ color: 'var(--text-inactive)' }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLElement).style.backgroundColor = 'var(--bg-hover)'
                ;(e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'
                ;(e.currentTarget as HTMLElement).style.color = 'var(--text-inactive)'
              }}
              title="Tambah lead"
            >
              <Plus size={12} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      {/* Value row */}
      {deals.length > 0 && (
        <div
          className="px-3 py-1.5"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderLeft: '1px solid var(--border-card)',
            borderRight: '1px solid var(--border-card)',
          }}
        >
          <span className="text-[10px] mono" style={{ color: 'var(--text-muted)' }}>
            {formatIDR(totalValue)}
          </span>
        </div>
      )}

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className="flex-1 rounded-b p-2 transition-colors"
        style={{
          backgroundColor: isOver ? 'rgba(255,255,255,0.03)' : 'transparent',
          border: `1px solid ${isOver ? 'var(--border-input)' : 'var(--border-card)'}`,
          borderTop: 'none',
          minHeight: '200px',
        }}
      >
        {deals.length === 0 ? (
          <div
            className="flex items-center justify-center h-20 rounded text-[11px]"
            style={{
              color: 'var(--text-faint)',
              border: `1px dashed ${isOver ? 'var(--border-focus)' : 'var(--border-card)'}`,
            }}
          >
            {isOver ? 'Lepaskan di sini' : 'Tidak ada lead'}
          </div>
        ) : (
          deals.map(deal => (
            <KanbanCard
              key={deal.id}
              deal={deal}
              pipelineColor={pipelineColor}
              slaHours={stage.sla_hours}
              onCardClick={onCardClick}
            />
          ))
        )}
      </div>
    </div>
  )
}
