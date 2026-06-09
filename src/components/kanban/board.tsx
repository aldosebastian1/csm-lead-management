'use client'

import { useState, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core'
import { moveDeal } from '@/lib/actions/kanban'
import type { KanbanData, KanbanDeal } from '@/lib/data/kanban'
import KanbanColumn from './column'
import KanbanCard from './card'
import AddLeadModal from './add-lead-modal'

interface KanbanBoardProps {
  data:         KanbanData
  pipelineSlug: string
}

export default function KanbanBoard({ data, pipelineSlug }: KanbanBoardProps) {
  const { pipeline, stages } = data

  // Local optimistic state for deals
  const [dealsByStage, setDealsByStage] = useState(data.dealsByStage)
  const [activeDeal,   setActiveDeal]   = useState<KanbanDeal | null>(null)
  const [showModal,    setShowModal]    = useState(false)
  const [selectedDeal, setSelectedDeal] = useState<KanbanDeal | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  function handleDragStart(event: DragStartEvent) {
    const deal = event.active.data.current?.deal as KanbanDeal
    setActiveDeal(deal)
  }

  async function handleDragEnd(event: DragEndEvent) {
    setActiveDeal(null)
    const { active, over } = event
    if (!over || active.id === over.id) return

    const deal      = active.data.current?.deal as KanbanDeal
    const newStageId = over.id as string

    // Skip if same stage
    if (deal.stage_id === newStageId) return

    // Optimistic update
    setDealsByStage(prev => {
      const next = { ...prev }
      // Remove from old stage
      next[deal.stage_id] = next[deal.stage_id].filter(d => d.id !== deal.id)
      // Add to new stage
      const updated = { ...deal, stage_id: newStageId }
      next[newStageId] = [updated, ...(next[newStageId] ?? [])]
      return next
    })

    // Persist to DB
    try {
      await moveDeal(deal.id, newStageId, pipelineSlug)
    } catch {
      // Rollback on error
      setDealsByStage(data.dealsByStage)
    }
  }

  const handleCardClick = useCallback((deal: KanbanDeal) => {
    setSelectedDeal(deal)
    // Week 4: open Lead Detail panel
    // For now, show quick info
    console.log('Lead clicked:', deal)
  }, [])

  return (
    <>
      {/* Kanban board */}
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-3 pb-4 overflow-x-auto" style={{ minWidth: 'max-content' }}>
          {stages.map((stage, idx) => (
            <KanbanColumn
              key={stage.id}
              stage={stage}
              deals={dealsByStage[stage.id] ?? []}
              pipelineColor={pipeline.color}
              isLastStage={idx === stages.length - 1}
              onCardClick={handleCardClick}
              onAddClick={idx === 0 ? () => setShowModal(true) : undefined}
            />
          ))}
        </div>

        {/* Drag overlay — ghost card while dragging */}
        <DragOverlay>
          {activeDeal ? (
            <div style={{ transform: 'rotate(2deg)', opacity: 0.95 }}>
              <KanbanCard
                deal={activeDeal}
                pipelineColor={pipeline.color}
                slaHours={null}
                onCardClick={() => {}}
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Add Lead Modal */}
      {showModal && (
        <AddLeadModal
          pipeline={pipeline}
          stages={stages}
          pipelineSlug={pipelineSlug}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}
