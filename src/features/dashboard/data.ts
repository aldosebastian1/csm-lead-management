'use server'

import { createClient } from '@/lib/supabase/server'

export interface DashboardMetrics {
  totalLeads: number
  activeLeads: number
  wonDeals: number
  winRate: number
  totalValue: number
  slaBreached: number
}

export interface PipelineSummary {
  id: string
  name: string
  color: string
  icon: string
  stages: {
    id: string
    name: string
    stage_order: number
    count: number
    value: number
  }[]
  totalDeals: number
  totalValue: number
}

export interface RecentLead {
  id: string
  title: string
  contact_nama: string
  contact_phone: string
  pipeline_name: string
  pipeline_color: string
  stage_name: string
  value: number
  created_at: string
  last_activity_at: string | null
}

async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const supabase = await createClient()

  const { data: deals } = await supabase
    .from('deals')
    .select('id, is_won, value, created_at, stage_id')

  if (!deals || deals.length === 0) {
    return { totalLeads: 0, activeLeads: 0, wonDeals: 0, winRate: 0, totalValue: 0, slaBreached: 0 }
  }

  const totalLeads = deals.length
  const wonDeals = deals.filter(d => d.is_won === true).length
  const activeLeads = deals.filter(d => d.is_won === null || d.is_won === undefined).length
  const closedDeals = deals.filter(d => d.is_won !== null && d.is_won !== undefined).length
  const winRate = closedDeals > 0 ? Math.round((wonDeals / closedDeals) * 100) : 0
  const totalValue = deals
    .filter(d => d.is_won === true)
    .reduce((sum, d) => sum + (Number(d.value) || 0), 0)

  // SLA breached: fetch deals with stage sla_hours and check last activity
  const { data: slaData } = await supabase
    .from('deals')
    .select(`
      id,
      created_at,
      stage:stages(sla_hours),
      activities(created_at)
    `)
    .is('is_won', null)

  let slaBreached = 0
  if (slaData) {
    const now = new Date()
    for (const deal of slaData) {
      const stage = deal.stage as unknown as { sla_hours: number | null }
      if (!stage?.sla_hours) continue
      const activities = deal.activities as unknown as { created_at: string }[]
      const lastActivity = activities?.length > 0
        ? new Date(Math.max(...activities.map(a => new Date(a.created_at).getTime())))
        : null
      const referenceDate = lastActivity || new Date(deal.created_at)
      const hoursSince = (now.getTime() - referenceDate.getTime()) / 1000 / 3600
      if (hoursSince > stage.sla_hours) slaBreached++
    }
  }

  return { totalLeads, activeLeads, wonDeals, winRate, totalValue, slaBreached }
}

async function getPipelineSummaries(): Promise<PipelineSummary[]> {
  const supabase = await createClient()

  const { data: pipelines } = await supabase
    .from('pipelines')
    .select(`
      id, name, color, icon,
      stages(id, name, stage_order, sla_hours)
    `)
    .order('created_at')

  if (!pipelines) return []

  const { data: deals } = await supabase
    .from('deals')
    .select('id, pipeline_id, stage_id, value, is_won')

  const summaries: PipelineSummary[] = pipelines.map(pipeline => {
    const stages = (pipeline.stages || []) as unknown as { id: string; name: string; stage_order: number }[]
    const pipelineDeals = (deals || []).filter(d => d.pipeline_id === pipeline.id)

    const stagesWithCount = stages
      .sort((a, b) => a.stage_order - b.stage_order)
      .map(stage => {
        const stageDeals = pipelineDeals.filter(d => d.stage_id === stage.id)
        return {
          ...stage,
          count: stageDeals.length,
          value: stageDeals.reduce((sum, d) => sum + (Number(d.value) || 0), 0),
        }
      })

    return {
      id: pipeline.id,
      name: pipeline.name,
      color: pipeline.color || '#666',
      icon: pipeline.icon || '📋',
      stages: stagesWithCount,
      totalDeals: pipelineDeals.length,
      totalValue: pipelineDeals.reduce((sum, d) => sum + (Number(d.value) || 0), 0),
    }
  })

  return summaries
}

async function getRecentLeads(limit = 5): Promise<RecentLead[]> {
  const supabase = await createClient()

  const { data } = await supabase
    .from('deals_full')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)

  if (!data) return []

  return data.map(d => ({
    id: d.id,
    title: d.title,
    contact_nama: d.contact_nama,
    contact_phone: d.contact_phone,
    pipeline_name: d.pipeline_name,
    pipeline_color: d.pipeline_color,
    stage_name: d.stage_name,
    value: Number(d.value) || 0,
    created_at: d.created_at,
    last_activity_at: d.last_activity_at,
  }))
}

export { getDashboardMetrics, getPipelineSummaries, getRecentLeads }
