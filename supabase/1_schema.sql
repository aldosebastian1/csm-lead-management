-- ============================================================
-- FILE 1: SCHEMA ONLY (Tabel + Index + RLS)
-- Paste file ini PERTAMA di SQL Editor → klik Run
-- Tidak perlu edit apapun
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- TABLE: auth_users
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

-- TABLE: contacts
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
CREATE INDEX IF NOT EXISTS idx_contacts_phone             ON public.contacts(phone);
CREATE INDEX IF NOT EXISTS idx_contacts_email             ON public.contacts(email);
CREATE INDEX IF NOT EXISTS idx_contacts_is_business_owner ON public.contacts(is_business_owner);
CREATE INDEX IF NOT EXISTS idx_contacts_created_by        ON public.contacts(created_by);
CREATE INDEX IF NOT EXISTS idx_contacts_created_at        ON public.contacts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_metadata          ON public.contacts USING GIN (metadata);

-- TABLE: pipelines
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

-- TABLE: stages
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

-- TABLE: deals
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
CREATE INDEX IF NOT EXISTS idx_deals_contact_id          ON public.deals(contact_id);
CREATE INDEX IF NOT EXISTS idx_deals_pipeline_id         ON public.deals(pipeline_id);
CREATE INDEX IF NOT EXISTS idx_deals_stage_id            ON public.deals(stage_id);
CREATE INDEX IF NOT EXISTS idx_deals_assigned_to         ON public.deals(assigned_to);
CREATE INDEX IF NOT EXISTS idx_deals_created_by          ON public.deals(created_by);
CREATE INDEX IF NOT EXISTS idx_deals_is_won              ON public.deals(is_won);
CREATE INDEX IF NOT EXISTS idx_deals_created_at          ON public.deals(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_deals_expected_close_date ON public.deals(expected_close_date);
CREATE INDEX IF NOT EXISTS idx_deals_metadata            ON public.deals USING GIN (metadata);

-- TABLE: activities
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

-- RLS
ALTER TABLE public.auth_users  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pipelines   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stages      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deals       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities  ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION get_current_user_id()
RETURNS UUID AS $$
    SELECT id FROM public.auth_users WHERE email = auth.email() LIMIT 1;
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

CREATE POLICY "Users can view their own record"   ON public.auth_users FOR SELECT USING (email = auth.email());
CREATE POLICY "Users can update their own record" ON public.auth_users FOR UPDATE USING (email = auth.email());

CREATE POLICY "Users manage own contacts"
    ON public.contacts FOR ALL
    USING (created_by = get_current_user_id())
    WITH CHECK (created_by = get_current_user_id());

CREATE POLICY "Users manage own pipelines"
    ON public.pipelines FOR ALL
    USING (created_by = get_current_user_id())
    WITH CHECK (created_by = get_current_user_id());

CREATE POLICY "Users manage stages of own pipelines"
    ON public.stages FOR ALL
    USING (pipeline_id IN (SELECT id FROM public.pipelines WHERE created_by = get_current_user_id()));

CREATE POLICY "Users manage own deals"
    ON public.deals FOR ALL
    USING (pipeline_id IN (SELECT id FROM public.pipelines WHERE created_by = get_current_user_id()));

CREATE POLICY "Users manage activities in own deals"
    ON public.activities FOR ALL
    USING (deal_id IN (
        SELECT d.id FROM public.deals d
        JOIN public.pipelines p ON d.pipeline_id = p.id
        WHERE p.created_by = get_current_user_id()
    ));

CREATE OR REPLACE VIEW public.deals_full AS
SELECT
    d.id, d.title, d.value, d.currency, d.is_won,
    d.expected_close_date, d.created_at, d.updated_at,
    d.metadata as deal_metadata,
    c.id as contact_id, c.nama as contact_nama,
    c.phone as contact_phone, c.email as contact_email,
    c.is_business_owner, c.business_name,
    p.id as pipeline_id, p.name as pipeline_name, p.color as pipeline_color,
    s.id as stage_id, s.name as stage_name, s.stage_order, s.sla_hours,
    (SELECT MAX(a.created_at) FROM public.activities a WHERE a.deal_id = d.id) as last_activity_at
FROM public.deals d
JOIN public.contacts c ON d.contact_id = c.id
JOIN public.pipelines p ON d.pipeline_id = p.id
JOIN public.stages s ON d.stage_id = s.id;
