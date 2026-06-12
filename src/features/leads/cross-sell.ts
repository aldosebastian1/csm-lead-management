import { createClient } from '@/backend/supabase/server'

/**
 * Otomatisasi Internal: Memproses Cross-Sell dari Otomotif ke Agensi Web
 * Trigger: Saat Deal di Otomotif berpindah ke stage "Closed Won"
 */
export async function processInternalCrossSell(dealId: string, newStageId?: string) {
  const supabase = await createClient()

  // 1. Dapatkan detail Deal (termasuk nama kontak, pipeline, stage)
  const { data: deal } = await supabase
    .from('deals')
    .select('*, contacts(nama), pipelines(name), stages(name)')
    .eq('id', dealId)
    .single()

  // Jika deal tidak ditemukan, bukan Otomotif, atau sudah pernah di-cross-sell, batalkan
  if (!deal || deal.metadata?.cross_sold || deal.pipelines?.name !== 'Otomotif Chery') {
    return { crossSold: false }
  }

  // 2. Tentukan apakah ini benar-benar "Closed Won"
  let isWon = deal.is_won === true
  
  // Jika belum is_won secara eksplisit, cek dari nama stage barunya (atau stage saat ini)
  if (!isWon) {
    if (newStageId) {
      const { data: stage } = await supabase.from('stages').select('name').eq('id', newStageId).single()
      if (stage?.name === 'Closed Won') isWon = true
    } else {
      if (deal.stages?.name === 'Closed Won') isWon = true
    }
  }

  if (!isWon) return { crossSold: false }

  // 3. Tandai Deal ini sudah di-cross-sell agar tidak ganda
  await supabase
    .from('deals')
    .update({ metadata: { ...(deal.metadata as object), cross_sold: true } })
    .eq('id', dealId)

  // 4. Cari ID Pipeline Agensi Web dan ID Stage Cold Lead
  const { data: agencyPipeline } = await supabase
    .from('pipelines')
    .select('id')
    .eq('name', 'Agensi Web')
    .single()

  if (!agencyPipeline) return { crossSold: false }

  const { data: coldLeadStage } = await supabase
    .from('stages')
    .select('id')
    .eq('pipeline_id', agencyPipeline.id)
    .eq('name', 'Cold Lead')
    .single()

  if (!coldLeadStage) return { crossSold: false }

  // 5. Buat Deal baru di Pipeline Agensi
  const { error } = await supabase
    .from('deals')
    .insert({
      contact_id: deal.contact_id,
      pipeline_id: agencyPipeline.id,
      stage_id: coldLeadStage.id,
      title: `${deal.contacts?.nama || 'Prospek'} - Cross-sell Agensi`,
      value: 0,
      currency: 'IDR',
      metadata: { source: 'Otomatisasi Cross-sell' },
      created_by: deal.created_by,
      assigned_to: deal.assigned_to
    })
    
  return { crossSold: !error }
}
