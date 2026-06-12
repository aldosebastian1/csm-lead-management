'use server'

import { createClient } from '@/backend/supabase/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { processInternalCrossSell } from '@/backend/actions/cross-sell'

// ─── Add Activity ──────────────────────────────────────────
export type AddActivityInput = {
  deal_id:       string
  activity_type: 'call' | 'email' | 'whatsapp' | 'meeting' | 'sms' | 'note'
  subject?:      string
  notes?:        string
  is_outbound:   boolean
}

export async function addActivity(input: AddActivityInput, pipelineSlug: string) {
  const supabase = await createClient()

  const parsed = z.object({
    deal_id:       z.string().uuid(),
    activity_type: z.enum(['call', 'email', 'whatsapp', 'meeting', 'sms', 'note']),
    subject:       z.string().optional(),
    notes:         z.string().optional(),
    is_outbound:   z.boolean().default(true),
  }).safeParse(input)

  if (!parsed.success) return { success: false, error: 'Invalid input' }

  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) return { success: false, error: 'User tidak ditemukan' }

  const { error } = await supabase
    .from('activities')
    .insert({ ...input, created_by: authUser.id })

  if (error) return { success: false, error: error.message }

  revalidatePath(`/pipeline/${pipelineSlug}`)
  revalidatePath('/dashboard')
  return { success: true }
}

// ─── Update Deal ───────────────────────────────────────────
export type UpdateDealInput = {
  deal_id:             string
  contact_id:          string
  title:               string
  value:               number
  expected_close_date?: string
  phone:               string
  email?:              string
  alamat?:             string
  unit_model?:         string
  project_scope?:      string
}

export async function updateDeal(input: UpdateDealInput, pipelineSlug: string) {
  const supabase = await createClient()

  // Build deal metadata
  const metadata: Record<string, unknown> = {}
  if (input.unit_model)    metadata.unit_model    = input.unit_model
  if (input.project_scope) metadata.project_scope = input.project_scope

  const [dealRes, contactRes] = await Promise.all([
    supabase.from('deals').update({
      title:               input.title,
      value:               input.value,
      expected_close_date: input.expected_close_date || null,
      metadata,
    }).eq('id', input.deal_id),
    supabase.from('contacts').update({
      phone: input.phone,
      email: input.email || null,
      alamat: input.alamat || null,
    }).eq('id', input.contact_id),
  ])

  if (dealRes.error)    return { success: false, error: dealRes.error.message }
  if (contactRes.error) return { success: false, error: contactRes.error.message }

  revalidatePath(`/pipeline/${pipelineSlug}`)
  revalidatePath('/dashboard')
  return { success: true }
}

// ─── Close Deal ────────────────────────────────────────────
export async function closeDeal(
  dealId: string,
  isWon: boolean,
  pipelineSlug: string
) {
  const supabase = await createClient()

  const { error } = await supabase.from('deals').update({
    is_won:      isWon,
    closed_date: new Date().toISOString(),
  }).eq('id', dealId)

  if (error) return { success: false, error: error.message }

  // Coba proses cross-sell jika isWon = true
  let crossSellResult = { crossSold: false }
  if (isWon) {
    crossSellResult = await processInternalCrossSell(dealId)
  }

  revalidatePath(`/pipeline/${pipelineSlug}`)
  revalidatePath('/dashboard')
  return { success: true, crossSold: crossSellResult.crossSold }
}

// ─── Delete Deal ────────────────────────────────────────────
export async function deleteDeal(dealId: string, pipelineSlug: string) {
  const supabase = await createClient()

  // Due to ON DELETE CASCADE on deals -> activities, this will also delete activities
  const { error } = await supabase.from('deals').delete().eq('id', dealId)

  if (error) return { success: false, error: error.message }

  revalidatePath(`/pipeline/${pipelineSlug}`)
  revalidatePath('/dashboard')
  revalidatePath('/contacts')
  
  return { success: true }
}

// ─── Delete Activity ────────────────────────────────────────
export async function deleteActivity(activityId: string, pipelineSlug: string) {
  const supabase = await createClient()

  const { error } = await supabase.from('activities').delete().eq('id', activityId)

  if (error) return { success: false, error: error.message }

  revalidatePath(`/pipeline/${pipelineSlug}`)
  revalidatePath('/dashboard')
  
  return { success: true }
}
