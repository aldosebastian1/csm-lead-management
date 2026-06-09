// ============================================================
// NexLead — TypeScript Types
// Matches exactly with supabase/schema.sql
// ============================================================

// --- Enums ---

export type UserRole = 'sales' | 'admin' | 'manager'

export type ActivityType = 'call' | 'email' | 'whatsapp' | 'meeting' | 'sms' | 'note'

// --- Database Tables ---

export interface AuthUser {
  id: string
  email: string
  display_name: string | null
  role: UserRole
  active: boolean
  created_at: string
  updated_at: string
}

export interface Contact {
  id: string
  nama: string
  email: string | null
  phone: string
  alamat: string | null
  is_business_owner: boolean
  business_name: string | null
  metadata: ContactMetadata
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface Pipeline {
  id: string
  name: string
  description: string | null
  icon: string | null
  color: string | null  // hex color: #C2955D or #8B7CF6
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface Stage {
  id: string
  pipeline_id: string
  name: string
  description: string | null
  stage_order: number
  sla_hours: number | null
  created_at: string
  updated_at: string
}

export interface Deal {
  id: string
  contact_id: string
  pipeline_id: string
  stage_id: string
  title: string
  description: string | null
  value: number
  currency: string
  expected_close_date: string | null
  closed_date: string | null
  is_won: boolean | null
  won_reason: string | null
  metadata: DealMetadata
  assigned_to: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface Activity {
  id: string
  deal_id: string
  activity_type: ActivityType
  subject: string | null
  notes: string | null
  is_outbound: boolean
  metadata: ActivityMetadata
  created_by: string | null
  created_at: string
}

// --- JSONB Metadata Types ---

export interface ContactMetadata {
  kendaraan_minat?: string
  budget?: number
  jam_kerja?: string
  source?: string
  kategori_pembeli?: string
  [key: string]: unknown
}

export interface DealMetadata {
  // Otomotif-specific
  unit_model?: string
  color?: string
  spk_number?: string
  financing?: string
  trade_in?: boolean
  accessories?: string[]
  delivery_date?: string
  // Agensi-specific
  website_url?: string
  project_scope?: string
  num_pages?: number
  features?: string[]
  timeline_weeks?: number
  hosting_provider?: string
  [key: string]: unknown
}

export interface ActivityMetadata {
  duration_minutes?: number
  call_outcome?: string
  [key: string]: unknown
}

// --- Extended / Joined Types ---

export interface DealFull extends Deal {
  contact: Contact
  pipeline: Pipeline
  stage: Stage
  last_activity_at: string | null
}

export interface KanbanColumn {
  stage: Stage
  deals: DealFull[]
}

export interface KanbanBoard {
  pipeline: Pipeline
  columns: KanbanColumn[]
}

// --- Pipeline Constants ---

export const PIPELINE_OTOMOTIF_NAME = 'Otomotif Chery'
export const PIPELINE_AGENSI_NAME = 'Agensi Web'

export const PIPELINE_COLORS = {
  otomotif: '#C2955D',  // Warm Gold
  agensi:   '#8B7CF6',  // Soft Violet
} as const

export const OTOMOTIF_STAGES = [
  'Lead Masuk',
  'Negosiasi',
  'SPK Terima',
  'Closed Won',
] as const

export const AGENSI_STAGES = [
  'Cold Lead',
  'Discovery Call',
  'Proposal',
  'Closed Won',
] as const

// --- SLA Constants ---
export const SLA_OTOMOTIF_DAYS = 5  // days per stage
export const SLA_AGENSI_DAYS   = 7  // days per stage

// --- Form Types ---

export interface CreateLeadForm {
  // Contact fields
  nama: string
  phone: string
  email?: string
  alamat?: string
  business_name?: string
  is_business_owner: boolean
  // Deal fields
  pipeline_id: string
  value?: number
  expected_close_date?: string
  unit_model?: string   // Otomotif only
  project_scope?: string // Agensi only
  description?: string
}

export interface CreateActivityForm {
  deal_id: string
  activity_type: ActivityType
  subject?: string
  notes?: string
  is_outbound: boolean
  metadata?: ActivityMetadata
}

// --- Dashboard Types ---

export interface DashboardMetrics {
  total_leads: number
  active_leads: number
  win_rate: number
  avg_cycle_days: number
  sla_breached_count: number
}
