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
      className="flex flex-col flex-shrink-0 h-full max-h-full"
      style={{ width: '272px' }}
    >
      {/* Column header */}
      <div className="mb-[10px] label-section font-medium flex items-center justify-between">
        <div className="flex items-center">
          {stage.name} · {deals.length}
          {isLastStage && <div className="w-[4px] h-[4px] rounded-full ml-1" style={{ backgroundColor: 'var(--success)' }}></div>}
        </div>
        
        {onAddClick && (
          <button
            onClick={onAddClick}
            className="w-4 h-4 flex items-center justify-center transition-colors hover:text-[var(--text-primary)]"
            title="Tambah lead"
          >
            <Plus size={12} strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className="flex-1 flex flex-col gap-[8px] overflow-y-auto pr-1 pb-4 transition-colors"
        style={{
          minHeight: '200px',
          backgroundColor: isOver ? 'rgba(255,255,255,0.02)' : 'transparent',
          borderRadius: '5px',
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
              stageName={stage.name}
              onCardClick={onCardClick}
            />
          ))
        )}
      </div>
    </div>
  )
}
