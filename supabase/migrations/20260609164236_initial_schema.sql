-- ============================================================
-- NexLead CRM — Supabase Schema v1.0
-- Run this entire file in Supabase SQL Editor
-- ============================================================

-- ============================================================
-- EXTENSIONS
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- HELPER: Auto-update updated_at trigger
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- TABLE 1: auth_users
-- Custom user table (linked to Supabase Auth)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.auth_users (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email       VARCHAR(255) NOT NULL UNIQUE,
    display_name VARCHAR(100),
    role        VARCHAR(20) NOT NULL DEFAULT 'sales' CHECK (role IN ('sales', 'admin', 'manager')),
    active      BOOLEAN NOT NULL DEFAULT true,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER update_auth_users_updated_at
    BEFORE UPDATE ON public.auth_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE 2: contacts
-- Single source of truth for all prospects/clients
-- ============================================================
CREATE TABLE IF NOT EXISTS public.contacts (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nama                VARCHAR(100) NOT NULL,
    email               VARCHAR(255),
    phone               VARCHAR(20) NOT NULL UNIQUE,
    alamat              TEXT,
    is_business_owner   BOOLEAN NOT NULL DEFAULT false,
    business_name       VARCHAR(100),
    metadata            JSONB DEFAULT '{}',
    created_by          UUID REFERENCES public.auth_users(id) ON DELETE CASCADE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER update_contacts_updated_at
    BEFORE UPDATE ON public.contacts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_contacts_phone           ON public.contacts(phone);
CREATE INDEX IF NOT EXISTS idx_contacts_email           ON public.contacts(email);
CREATE INDEX IF NOT EXISTS idx_contacts_is_business_owner ON public.contacts(is_business_owner);
CREATE INDEX IF NOT EXISTS idx_contacts_created_by      ON public.contacts(created_by);
CREATE INDEX IF NOT EXISTS idx_contacts_created_at      ON public.contacts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_metadata        ON public.contacts USING GIN (metadata);

-- ============================================================
-- TABLE 3: pipelines
-- Sales channels (Otomotif & Agensi)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.pipelines (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(100) NOT NULL,
    description TEXT,
    icon        VARCHAR(10) DEFAULT '📋',
    color       VARCHAR(7) DEFAULT '#F5F5F5',
    created_by  UUID REFERENCES public.auth_users(id) ON DELETE CASCADE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (created_by, name)
);

CREATE TRIGGER update_pipelines_updated_at
    BEFORE UPDATE ON public.pipelines
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE 4: stages
-- Kanban columns per pipeline
-- ============================================================
CREATE TABLE IF NOT EXISTS public.stages (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pipeline_id UUID NOT NULL REFERENCES public.pipelines(id) ON DELETE CASCADE,
    name        VARCHAR(100) NOT NULL,
    description TEXT,
    stage_order INT NOT NULL DEFAULT 0,
    sla_hours   INT DEFAULT 48,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (pipeline_id, stage_order)
);

CREATE TRIGGER update_stages_updated_at
    BEFORE UPDATE ON public.stages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_stages_pipeline_id ON public.stages(pipeline_id);
CREATE INDEX IF NOT EXISTS idx_stages_stage_order  ON public.stages(pipeline_id, stage_order);

-- ============================================================
-- TABLE 5: deals
-- Opportunities (one contact can have multiple deals)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.deals (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    contact_id          UUID NOT NULL REFERENCES public.contacts(id) ON DELETE CASCADE,
    pipeline_id         UUID NOT NULL REFERENCES public.pipelines(id) ON DELETE CASCADE,
    stage_id            UUID NOT NULL REFERENCES public.stages(id) ON DELETE RESTRICT,
    title               VARCHAR(255) NOT NULL,
    description         TEXT,
    value               DECIMAL(15,2) DEFAULT 0 CHECK (value >= 0),
    currency            VARCHAR(3) DEFAULT 'IDR',
    expected_close_date TIMESTAMPTZ,
    closed_date         TIMESTAMPTZ,
    is_won              BOOLEAN,
    won_reason          VARCHAR(255),
    metadata            JSONB DEFAULT '{}',
    assigned_to         UUID REFERENCES public.auth_users(id) ON DELETE SET NULL,
    created_by          UUID REFERENCES public.auth_users(id) ON DELETE CASCADE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER update_deals_updated_at
    BEFORE UPDATE ON public.deals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_deals_contact_id           ON public.deals(contact_id);
CREATE INDEX IF NOT EXISTS idx_deals_pipeline_id          ON public.deals(pipeline_id);
CREATE INDEX IF NOT EXISTS idx_deals_stage_id             ON public.deals(stage_id);
CREATE INDEX IF NOT EXISTS idx_deals_assigned_to          ON public.deals(assigned_to);
CREATE INDEX IF NOT EXISTS idx_deals_created_by           ON public.deals(created_by);
CREATE INDEX IF NOT EXISTS idx_deals_is_won               ON public.deals(is_won);
CREATE INDEX IF NOT EXISTS idx_deals_created_at           ON public.deals(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_deals_expected_close_date  ON public.deals(expected_close_date);
CREATE INDEX IF NOT EXISTS idx_deals_metadata             ON public.deals USING GIN (metadata);

-- ============================================================
-- TABLE 6: activities
-- Interaction log per deal
-- ============================================================
CREATE TABLE IF NOT EXISTS public.activities (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    deal_id         UUID NOT NULL REFERENCES public.deals(id) ON DELETE CASCADE,
    activity_type   VARCHAR(20) NOT NULL CHECK (
                        activity_type IN ('call', 'email', 'whatsapp', 'meeting', 'sms', 'note')
                    ),
    subject         VARCHAR(255),
    notes           TEXT,
    is_outbound     BOOLEAN NOT NULL DEFAULT true,
    metadata        JSONB DEFAULT '{}',
    created_by      UUID REFERENCES public.auth_users(id) ON DELETE SET NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activities_deal_id       ON public.activities(deal_id);
CREATE INDEX IF NOT EXISTS idx_activities_activity_type ON public.activities(activity_type);
CREATE INDEX IF NOT EXISTS idx_activities_created_by    ON public.activities(created_by);
CREATE INDEX IF NOT EXISTS idx_activities_created_at    ON public.activities(created_at DESC);

-- ============================================================
-- ROW-LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE public.auth_users  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pipelines   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stages      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deals       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities  ENABLE ROW LEVEL SECURITY;

-- Helper function: get current user's UUID from auth_users table
CREATE OR REPLACE FUNCTION get_current_user_id()
RETURNS UUID AS $$
    SELECT id FROM public.auth_users
    WHERE email = auth.email()
    LIMIT 1;
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- RLS: auth_users
CREATE POLICY "Users can view their own record"
    ON public.auth_users FOR SELECT
    USING (email = auth.email());

CREATE POLICY "Users can update their own record"
    ON public.auth_users FOR UPDATE
    USING (email = auth.email());

-- RLS: contacts (created_by = current user)
CREATE POLICY "Users manage own contacts"
    ON public.contacts FOR ALL
    USING (created_by = get_current_user_id())
    WITH CHECK (created_by = get_current_user_id());

-- RLS: pipelines
CREATE POLICY "Users manage own pipelines"
    ON public.pipelines FOR ALL
    USING (created_by = get_current_user_id())
    WITH CHECK (created_by = get_current_user_id());

-- RLS: stages (via pipeline ownership)
CREATE POLICY "Users manage stages of own pipelines"
    ON public.stages FOR ALL
    USING (
        pipeline_id IN (
            SELECT id FROM public.pipelines
            WHERE created_by = get_current_user_id()
        )
    );

-- RLS: deals (via pipeline ownership)
CREATE POLICY "Users manage own deals"
    ON public.deals FOR ALL
    USING (
        pipeline_id IN (
            SELECT id FROM public.pipelines
            WHERE created_by = get_current_user_id()
        )
    );

-- RLS: activities (via deal → pipeline ownership)
CREATE POLICY "Users manage activities in own deals"
    ON public.activities FOR ALL
    USING (
        deal_id IN (
            SELECT d.id FROM public.deals d
            JOIN public.pipelines p ON d.pipeline_id = p.id
            WHERE p.created_by = get_current_user_id()
        )
    );

-- ============================================================
-- SEED DATA — Run AFTER deploying schema
-- ⚠️ CHANGE: 'bastian@email.com' → your actual email
-- ⚠️ CHANGE: 'Bastian' → your actual name
-- ============================================================

-- Step 1: Insert user (use your Supabase Auth UUID here)
-- Get your UUID from: Supabase Dashboard → Auth → Users → copy your UUID
INSERT INTO public.auth_users (id, email, display_name, role)
VALUES (
    '00000000-0000-0000-0000-000000000001'::uuid,  -- ← REPLACE with your actual Supabase Auth UUID
    'bastian@email.com',                            -- ← REPLACE with your actual email
    'Bastian',
    'admin'
)
ON CONFLICT (email) DO NOTHING;

-- Step 2: Insert pipelines
INSERT INTO public.pipelines (id, name, description, icon, color, created_by)
VALUES
    (
        '00000000-0000-0000-0000-000000000010'::uuid,
        'Otomotif Chery',
        'Pipeline penjualan unit kendaraan Chery — Tiggo, Omoda, dan lini lainnya',
        '🚗',
        '#C2955D',  -- Warm Gold
        '00000000-0000-0000-0000-000000000001'::uuid
    ),
    (
        '00000000-0000-0000-0000-000000000020'::uuid,
        'Agensi Web',
        'Pipeline layanan web agency — website, CMS, e-commerce, dan digital marketing',
        '💻',
        '#8B7CF6',  -- Soft Violet
        '00000000-0000-0000-0000-000000000001'::uuid
    )
ON CONFLICT DO NOTHING;

-- Step 3: Insert stages — Otomotif (4 stages)
INSERT INTO public.stages (pipeline_id, name, description, stage_order, sla_hours)
VALUES
    ('00000000-0000-0000-0000-000000000010'::uuid, 'Lead Masuk',  'Prospek baru masuk, belum ada kontak',           0, 24),
    ('00000000-0000-0000-0000-000000000010'::uuid, 'Negosiasi',   'Dalam proses negosiasi harga dan spesifikasi',   1, 48),
    ('00000000-0000-0000-0000-000000000010'::uuid, 'SPK Terima',  'Surat Pesanan Kendaraan sudah diterima',          2, 72),
    ('00000000-0000-0000-0000-000000000010'::uuid, 'Closed Won',  'Unit sudah diserahkan, deal selesai',             3, NULL)
ON CONFLICT DO NOTHING;

-- Step 4: Insert stages — Agensi Web (4 stages)
INSERT INTO public.stages (pipeline_id, name, description, stage_order, sla_hours)
VALUES
    ('00000000-0000-0000-0000-000000000020'::uuid, 'Cold Lead',       'Prospek awal, belum ada engagement',         0, 24),
    ('00000000-0000-0000-0000-000000000020'::uuid, 'Discovery Call',  'Diskusi kebutuhan dan scope project',         1, 48),
    ('00000000-0000-0000-0000-000000000020'::uuid, 'Proposal',        'Proposal harga & timeline sudah dikirim',    2, 72),
    ('00000000-0000-0000-0000-000000000020'::uuid, 'Closed Won',      'Kontrak ditandatangani, project dimulai',    3, NULL)
ON CONFLICT DO NOTHING;

-- ============================================================
-- VIEWS (optional, for easier queries)
-- ============================================================

-- View: deals with full contact and stage info
CREATE OR REPLACE VIEW public.deals_full AS
SELECT
    d.id,
    d.title,
    d.value,
    d.currency,
    d.is_won,
    d.expected_close_date,
    d.created_at,
    d.updated_at,
    d.metadata as deal_metadata,
    c.id as contact_id,
    c.nama as contact_nama,
    c.phone as contact_phone,
    c.email as contact_email,
    c.is_business_owner,
    c.business_name,
    c.metadata as contact_metadata,
    p.id as pipeline_id,
    p.name as pipeline_name,
    p.color as pipeline_color,
    s.id as stage_id,
    s.name as stage_name,
    s.stage_order,
    s.sla_hours,
    (
        SELECT MAX(a.created_at)
        FROM public.activities a
        WHERE a.deal_id = d.id
    ) as last_activity_at
FROM public.deals d
JOIN public.contacts c ON d.contact_id = c.id
JOIN public.pipelines p ON d.pipeline_id = p.id
JOIN public.stages s ON d.stage_id = s.id;

-- ============================================================
-- VERIFY (run these after seeding to confirm)
-- ============================================================
-- SELECT COUNT(*) FROM public.auth_users;    -- Expected: 1
-- SELECT name FROM public.pipelines;         -- Expected: 2 rows
-- SELECT COUNT(*) FROM public.stages;        -- Expected: 8 rows (4+4)
