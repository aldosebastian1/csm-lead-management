'use server'

import { createClient } from '@/lib/supabase/server'

export interface ContactDeal {
  id:             string
  title:          string
  value:          number
  pipeline_name:  string
  pipeline_color: string
  stage_name:     string
  is_won:         boolean | null
  created_at:     string
  last_activity_at: string | null
}

export interface ContactRow {
  id:            string
  nama:          string
  phone:         string
  email:         string | null
  alamat:        string | null
  is_business_owner: boolean | null
  business_name: string | null
  created_at:    string
  deals:         ContactDeal[]
  active_deals:  number
  total_value:   number
  last_activity: string | null
}

export async function getAllContacts(): Promise<ContactRow[]> {
  const supabase = await createClient()

  const [contactsRes, dealsRes] = await Promise.all([
    supabase
      .from('contacts')
      .select('id, nama, phone, email, alamat, is_business_owner, business_name, created_at')
      .order('created_at', { ascending: false }),
    supabase
      .from('deals_full')
      .select('id, contact_id, title, value, pipeline_name, pipeline_color, stage_name, is_won, created_at, last_activity_at')
      .order('created_at', { ascending: false }),
  ])

  const contacts = contactsRes.data ?? []
  const deals    = dealsRes.data ?? []

  // Group deals by contact_id
  const dealsByContact: Record<string, ContactDeal[]> = {}
  for (const d of deals) {
    if (!dealsByContact[d.contact_id]) dealsByContact[d.contact_id] = []
    dealsByContact[d.contact_id].push({
      id:              d.id,
      title:           d.title,
      value:           Number(d.value) || 0,
      pipeline_name:   d.pipeline_name,
      pipeline_color:  d.pipeline_color,
      stage_name:      d.stage_name,
      is_won:          d.is_won,
      created_at:      d.created_at,
      last_activity_at: d.last_activity_at,
    })
  }

  return contacts.map(c => {
    const contactDeals  = dealsByContact[c.id] ?? []
    const activeDeals   = contactDeals.filter(d => d.is_won === null)
    const lastActivities = contactDeals.map(d => d.last_activity_at).filter(Boolean) as string[]
    const lastActivity   = lastActivities.length > 0
      ? lastActivities.sort().at(-1)!
      : null

    return {
      id:           c.id,
      nama:         c.nama,
      phone:        c.phone,
      email:        c.email,
      alamat:       c.alamat,
      is_business_owner: c.is_business_owner,
      business_name: c.business_name,
      created_at:   c.created_at,
      deals:        contactDeals,
      active_deals: activeDeals.length,
      total_value:  contactDeals.reduce((s, d) => s + d.value, 0),
      last_activity: lastActivity,
    }
  })
}
