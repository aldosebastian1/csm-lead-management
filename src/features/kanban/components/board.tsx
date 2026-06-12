'use client'

import { useState, useCallback, useEffect } from 'react'
import {
  DndContext, DragOverlay, PointerSensor, useSensor, useSensors,
  type DragStartEvent, type DragEndEvent,
} from '@dnd-kit/core'
import confetti from 'canvas-confetti'
import { moveDeal } from '@/features/kanban/actions'
import type { KanbanData, KanbanDeal } from '@/features/kanban/data'
import KanbanColumn from './column'
import KanbanCard from './card'
import AddLeadModal from './add-lead-modal'
import LeadDetailPanel from '@/features/leads/components/detail-panel'
import EditLeadModal from '@/features/leads/components/edit-lead-modal'
import { useToast } from '@/components/ui/toast-provider'

interface ContactForEdit {
  id:    string
  nama:  string
  phone: string
  email: string | null
  alamat: string | null
}

interface KanbanBoardProps {
  data:         KanbanData
  pipelineSlug: string
}

export default function KanbanBoard({ data, pipelineSlug }: KanbanBoardProps) {
  const { pipeline, stages } = data

  const [dealsByStage, setDealsByStage] = useState(data.dealsByStage)
  const [activeDeal,   setActiveDeal]   = useState<KanbanDeal | null>(null)
  const [showAdd,      setShowAdd]      = useState(false)
  const [detailDeal,   setDetailDeal]   = useState<KanbanDeal | null>(null)
  const [editDeal,     setEditDeal]     = useState<{ deal: KanbanDeal; contact: ContactForEdit } | null>(null)
  const { toast } = useToast()

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  useEffect(() => {
    const handleAdd = () => setShowAdd(true)
    window.addEventListener('open-add-lead-modal', handleAdd)
    return () => window.removeEventListener('open-add-lead-modal', handleAdd)
  }, [])

  function handleDragStart(event: DragStartEvent) {
    setActiveDeal(event.active.data.current?.deal as KanbanDeal)
  }

  async function handleDragEnd(event: DragEndEvent) {
    setActiveDeal(null)
    const { active, over } = event
    if (!over) return
    const deal       = active.data.current?.deal as KanbanDeal
    const newStageId = over.id as string
    if (deal.stage_id === newStageId) return

    setDealsByStage(prev => {
      const next = { ...prev }
      next[deal.stage_id] = next[deal.stage_id].filter(d => d.id !== deal.id)
      next[newStageId]    = [{ ...deal, stage_id: newStageId }, ...(next[newStageId] ?? [])]
      return next
    })

    try {
      const res = await moveDeal(deal.id, newStageId, pipelineSlug)
      if (!res.success) {
        setDealsByStage(data.dealsByStage)
        toast(res.error ?? 'Gagal memindah prospek', 'error')
      } else {
        // Tembakkan konfeti jika ini adalah stage terakhir ("Closed Won")
        const isLastStage = stages[stages.length - 1].id === newStageId
        if (isLastStage) {
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: [pipeline.color, '#FFFFFF', '#FFD700']
          })
          toast('🎉 Deal Berhasil Ditutup!', 'success')
        }

        if (res.crossSold) {
          toast('🔥 Prospek Cross-Sell Otomatis Dibuat ke Agensi Web!', 'success')
        }
      }
    } catch {
      setDealsByStage(data.dealsByStage)
      toast('Terjadi kesalahan jaringan', 'error')
    }
  }

  const handleCardClick = useCallback((deal: KanbanDeal) => {
    setDetailDeal(deal)
  }, [])

  // Find stage name for detail panel
  const detailStage = stages.find(s => s.id === detailDeal?.stage_id)
  const isOtomotif  = pipeline.name.toLowerCase().includes('otomotif')

  return (
    <>
      {/* Kanban board */}
      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex gap-3 pb-4" style={{ minWidth: 'max-content' }}>
          {stages.map((stage, idx) => (
            <KanbanColumn
              key={stage.id}
              stage={stage}
              deals={dealsByStage[stage.id] ?? []}
              pipelineColor={pipeline.color}
              isLastStage={idx === stages.length - 1}
              onCardClick={handleCardClick}
              onAddClick={idx === 0 ? () => setShowAdd(true) : undefined}
            />
          ))}
        </div>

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
      {showAdd && (
        <AddLeadModal
          pipeline={pipeline}
          stages={stages}
          pipelineSlug={pipelineSlug}
          onClose={() => setShowAdd(false)}
        />
      )}

      {/* Lead Detail Panel */}
      {detailDeal && detailStage && (
        <LeadDetailPanel
          deal={detailDeal}
          pipelineColor={pipeline.color}
          pipelineName={pipeline.name}
          pipelineSlug={pipelineSlug}
          stageName={detailStage.name}
          onClose={() => setDetailDeal(null)}
          onEdit={(deal, contact) => {
            setDetailDeal(null)
            setEditDeal({ deal, contact })
          }}
        />
      )}

      {/* Edit Lead Modal */}
      {editDeal && (
        <EditLeadModal
          deal={editDeal.deal}
          contact={editDeal.contact}
          pipelineSlug={pipelineSlug}
          isOtomotif={isOtomotif}
          onClose={() => setEditDeal(null)}
        />
      )}
    </>
  )
}
