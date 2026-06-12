'use server'

import { createClient } from '@/backend/supabase/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { processInternalCrossSell } from '@/backend/actions/cross-sell'

// ─── Move Deal (drag-and-drop) ──────────────────────────────
export async function moveDeal(dealId: string, newStageId: string, pipelineSlug: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('deals')
    .update({ stage_id: newStageId })
    .eq('id', dealId)

  if (error) return { success: false, error: error.message }

  // Coba proses cross-sell (Otomatisasi Internal)
  const crossSellResult = await processInternalCrossSell(dealId, newStageId)

  revalidatePath(`/pipeline/${pipelineSlug}`)
  revalidatePath('/dashboard')
  
  return { success: true, crossSold: crossSellResult.crossSold }
}

// ─── Add Lead Schema ────────────────────────────────────────
const AddLeadSchema = z.object({
  // Contact
  nama:     z.string().min(2, 'Nama minimal 2 karakter'),
  phone:    z.string().min(8, 'Nomor tidak valid').max(20),
  email:    z.string().email('Email tidak valid').optional().or(z.literal('')),
  alamat:   z.string().optional(),
  // Deal
  pipeline_id:    z.string().uuid(),
  stage_id:       z.string().uuid(),
  title:          z.string().min(2, 'Judul minimal 2 karakter'),
  value:          z.coerce.number().min(0).default(0),
  // Otomotif metadata
  unit_model:     z.string().optional(),
  // Agensi metadata
  project_scope:  z.string().optional(),
})

export type AddLeadInput = z.infer<typeof AddLeadSchema>

export async function addLead(input: AddLeadInput, pipelineSlug: string) {
  const parsed = AddLeadSchema.safeParse(input)
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Validasi gagal' }
  }

  const data = parsed.data
  const supabase = await createClient()

  // Get current user id
  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) return { success: false, error: 'User tidak ditemukan' }

  // Check if contact with same phone exists
  let contactId: string

  const { data: existingContact } = await supabase
    .from('contacts')
    .select('id')
    .eq('phone', data.phone)
    .single()

  if (existingContact) {
    contactId = existingContact.id
  } else {
    // Create new contact
    const { data: newContact, error: contactError } = await supabase
      .from('contacts')
      .insert({
        nama:       data.nama,
        phone:      data.phone,
        email:      data.email || null,
        alamat:     data.alamat || null,
        created_by: authUser.id,
        metadata:   {},
      })
      .select('id')
      .single()

    if (contactError) return { success: false, error: contactError.message }
    contactId = newContact.id
  }

  // Build metadata based on pipeline
  const metadata: Record<string, unknown> = {}
  if (data.unit_model)    metadata.unit_model    = data.unit_model
  if (data.project_scope) metadata.project_scope = data.project_scope

  // Create deal
  const { error: dealError } = await supabase
    .from('deals')
    .insert({
      contact_id:  contactId,
      pipeline_id: data.pipeline_id,
      stage_id:    data.stage_id,
      title:       data.title,
      value:       data.value,
      currency:    'IDR',
      metadata,
      created_by:  authUser.id,
      assigned_to: authUser.id,
    })

  if (dealError) return { success: false, error: dealError.message }

  revalidatePath(`/pipeline/${pipelineSlug}`)
  revalidatePath('/dashboard')

  return { success: true }
}
