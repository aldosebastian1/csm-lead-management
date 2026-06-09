'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

// ─── Add Activity ──────────────────────────────────────────
const AddActivitySchema = z.object({
  deal_id:       z.string().uuid(),
  activity_type: z.enum(['call', 'email', 'whatsapp', 'meeting', 'sms', 'note']),
  subject:       z.string().optional(),
  notes:         z.string().optional(),
  is_outbound:   z.boolean().default(true),
})

export type AddActivityInput = z.infer<typeof AddActivitySchema>

export async function addActivity(input: AddActivityInput, pipelineSlug: string) {
  const supabase = await createClient()

  const { data: authUser } = await supabase
    .from('auth_users').select('id').single()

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
const UpdateDealSchema = z.object({
  deal_id:              z.string().uuid(),
  contact_id:           z.string().uuid(),
  title:                z.string().min(2),
  value:                z.preprocess(v => Number(v) || 0, z.number().min(0)),
  expected_close_date:  z.string().optional(),
  phone:                z.string().min(8),
  email:                z.string().email().optional().or(z.literal('')),
  alamat:               z.string().optional(),
  unit_model:           z.string().optional(),
  project_scope:        z.string().optional(),
})

export type UpdateDealInput = z.infer<typeof UpdateDealSchema>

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

  revalidatePath(`/pipeline/${pipelineSlug}`)
  revalidatePath('/dashboard')
  return { success: true }
}
