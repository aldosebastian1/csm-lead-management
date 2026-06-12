'use server'

import { createClient } from '@/backend/supabase/server'

export interface KanbanStage {
  id: string
  name: string
  stage_order: number
  sla_hours: number | null
}

export interface KanbanDeal {
  id:                   string
  title:                string
  value:                number
  contact_id:           string
  contact_nama:         string
  contact_phone:        string
  stage_id:             string
  pipeline_id:          string
  created_at:           string
  last_activity_at:     string | null
  expected_close_date:  string | null
  is_won:               boolean | null
  metadata:             Record<string, unknown>
}

export interface KanbanPipeline {
  id: string
  name: string
  color: string
  icon: string
}

export interface KanbanData {
  pipeline: KanbanPipeline
  stages: KanbanStage[]
  dealsByStage: Record<string, KanbanDeal[]>
}

const PIPELINE_SLUGS: Record<string, string> = {
  otomotif: 'otomotif',
  agensi:   'agensi',
}

export async function getKanbanData(slug: string): Promise<KanbanData | null> {
  const supabase = await createClient()
  const pipelineName = PIPELINE_SLUGS[slug]
  if (!pipelineName) return null

  // Fetch pipeline
  const { data: pipeline, error } = await supabase
    .from('pipelines')
    .select('id, name, color, icon')
    .ilike('name', `%${pipelineName}%`)
    .limit(1)
    .single()

  if (error) console.error('PIPELINE FETCH ERROR:', error)

  if (!pipeline) return null

  // Fetch stages + deals in parallel
  const [stagesResult, dealsResult] = await Promise.all([
    supabase
      .from('stages')
      .select('id, name, stage_order, sla_hours')
      .eq('pipeline_id', pipeline.id)
      .order('stage_order'),
    supabase
      .from('deals_full')
      .select('*')
      .eq('pipeline_id', pipeline.id)
      .is('is_won', null)  // only active deals
      .order('created_at', { ascending: false }),
  ])

  const stages = (stagesResult.data ?? []) as KanbanStage[]
  const deals  = dealsResult.data ?? []

  // Group deals by stage
  const dealsByStage: Record<string, KanbanDeal[]> = {}
  stages.forEach(s => { dealsByStage[s.id] = [] })

  deals.forEach(d => {
    const deal: KanbanDeal = {
      id:                  d.id,
      title:               d.title,
      value:               Number(d.value) || 0,
      contact_id:          d.contact_id,
      contact_nama:        d.contact_nama,
      contact_phone:       d.contact_phone,
      stage_id:            d.stage_id,
      pipeline_id:         d.pipeline_id,
      created_at:          d.created_at,
      last_activity_at:    d.last_activity_at,
      expected_close_date: d.expected_close_date ?? null,
      is_won:              d.is_won,
      metadata:            (d.deal_metadata as Record<string, unknown>) ?? {},
    }
    if (dealsByStage[d.stage_id]) {
      dealsByStage[d.stage_id].push(deal)
    }
  })

  return {
    pipeline: { id: pipeline.id, name: pipeline.name, color: pipeline.color, icon: pipeline.icon },
    stages,
    dealsByStage,
  }
}
