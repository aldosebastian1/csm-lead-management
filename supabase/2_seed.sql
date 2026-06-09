-- ============================================================
-- FILE 2: SEED DATA
-- Paste file ini KEDUA setelah File 1 berhasil
-- ⚠️ WAJIB ganti 2 nilai di bawah dengan milik Anda
-- ============================================================

-- ⚠️ GANTI: isi UUID Anda dari Authentication → Users
-- ⚠️ GANTI: isi email Anda yang dipakai login
INSERT INTO public.auth_users (id, email, display_name, role)
VALUES (
    'c8a81463-b751-475f-bc62-30963c140de9'::uuid,
    'cherymedan.bastian@gmail.com',
    'Bastian',
    'admin'
)
ON CONFLICT (email) DO NOTHING;

-- Pipeline 1: Otomotif (menggunakan UUID yang sama di atas)
INSERT INTO public.pipelines (id, name, description, icon, color, created_by)
VALUES (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid,
    'Otomotif Chery',
    'Pipeline penjualan unit kendaraan Chery',
    '🚗',
    '#C2955D',
    'c8a81463-b751-475f-bc62-30963c140de9'::uuid
)
ON CONFLICT DO NOTHING;

-- Pipeline 2: Agensi Web
INSERT INTO public.pipelines (id, name, description, icon, color, created_by)
VALUES (
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid,
    'Agensi Web',
    'Pipeline layanan web agency dan digital marketing',
    '💻',
    '#8B7CF6',
    'c8a81463-b751-475f-bc62-30963c140de9'::uuid
)
ON CONFLICT DO NOTHING;

-- Stages Otomotif (4 tahap)
INSERT INTO public.stages (pipeline_id, name, stage_order, sla_hours) VALUES
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 'Lead Masuk',  0, 24),
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 'Negosiasi',   1, 48),
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 'SPK Terima',  2, 72),
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid, 'Closed Won',  3, NULL)
ON CONFLICT DO NOTHING;

-- Stages Agensi Web (4 tahap)
INSERT INTO public.stages (pipeline_id, name, stage_order, sla_hours) VALUES
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid, 'Cold Lead',      0, 24),
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid, 'Discovery Call', 1, 48),
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid, 'Proposal',       2, 72),
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid, 'Closed Won',     3, NULL)
ON CONFLICT DO NOTHING;

-- Verifikasi (hasil ini akan muncul di bawah setelah Run)
SELECT 'auth_users'  as tabel, COUNT(*) as jumlah FROM public.auth_users
UNION ALL
SELECT 'pipelines',  COUNT(*) FROM public.pipelines
UNION ALL
SELECT 'stages',     COUNT(*) FROM public.stages;
-- Expected: auth_users=1, pipelines=2, stages=8
