# 📊 CRM OMNI-PIPELINE DATABASE DOCUMENTATION

## Table of Contents
1. [Overview](#overview)
2. [Table Descriptions](#table-descriptions)
3. [Data Types & JSONB Fields](#data-types--jsonb-fields)
4. [Relationships & Constraints](#relationships--constraints)
5. [Row-Level Security (RLS)](#row-level-security)
6. [How to Deploy to Supabase](#deployment-guide)
7. [Testing Checklist](#testing-checklist)

---

## Overview

This schema supports a **dual-pipeline CRM** for managing:
- **B2C:** Automotive sales (Chery vehicle units)
- **B2B Micro:** Web agency services (Phoenix Stack)

### Design Principles
- ✅ **Single Source of Truth:** Contacts are separated from Deals
- ✅ **Flexible Metadata:** JSONB columns allow custom fields per pipeline
- ✅ **Data Privacy:** Row-Level Security (RLS) enforces data isolation
- ✅ **Automated Tracking:** Triggers auto-update timestamps
- ✅ **Performance Optimized:** Strategic indexes on common queries

---

## Table Descriptions

### 1. **auth_users** (User Management)

| Column | Type | Purpose |
|--------|------|---------|
| `id` | UUID (PK) | Unique user identifier |
| `email` | VARCHAR | Login email (unique) |
| `display_name` | VARCHAR | User's full name |
| `role` | VARCHAR | 'sales', 'admin', 'manager' |
| `active` | BOOLEAN | Account status |
| `created_at` | TIMESTAMP | Account creation date |
| `updated_at` | TIMESTAMP | Last modification date |

**Purpose:** Store user accounts for multi-user support in Phase 2.
**MVP Note:** Will be seeded with your email as `admin`.

---

### 2. **contacts** (Prospek/Klien)

| Column | Type | Purpose | Example |
|--------|------|---------|---------|
| `id` | UUID (PK) | Unique contact ID | Auto-generated |
| `nama` | VARCHAR | Full name | "Budi Santoso" |
| `email` | VARCHAR | Email address | "budi@example.com" |
| `phone` | VARCHAR (UNIQUE) | WhatsApp number | "+6281234567890" |
| `alamat` | TEXT | Address | "Jl. Merdeka No. 123, Medan" |
| `is_business_owner` | BOOLEAN | ⭐ Cross-sell flag | true / false |
| `business_name` | VARCHAR | Company name (B2B) | "PT. Maju Jaya Trading" |
| `metadata` | JSONB | Custom fields | See JSONB section |
| `created_by` | UUID (FK) | Creator user ID | Supabase auth.uid() |
| `created_at` | TIMESTAMP | Record creation | Auto |
| `updated_at` | TIMESTAMP | Last update | Auto (trigger) |

**Constraints:**
- `phone` must be unique and non-empty (ensures no duplicate WhatsApp contacts)
- `created_by` references `auth_users(id)` with CASCADE delete

**Key Feature:** `is_business_owner` flag triggers **automatic cross-sell** from automotive → web agency pipeline when a deal is closed as "Won".

**Indexes:**
```
idx_contacts_phone          → Fast lookup by WhatsApp number
idx_contacts_email          → Fast lookup by email
idx_contacts_is_business_owner → Query for cross-sell opportunities
idx_contacts_created_by     → Filter by creator
idx_contacts_created_at     → Timeline queries
idx_contacts_metadata       → JSONB search (GIN)
```

---

### 3. **pipelines** (Sales Channels)

| Column | Type | Purpose | Example |
|--------|------|---------|---------|
| `id` | UUID (PK) | Pipeline unique ID | Auto-generated |
| `name` | VARCHAR | Pipeline name | "Otomotif Chery" / "Agensi Web" |
| `description` | TEXT | Pipeline details | "Penjualan unit kendaraan..." |
| `icon` | VARCHAR | Display emoji/icon | "🚗" / "💻" |
| `color` | VARCHAR(7) | Kanban color (hex) | "#2563EB" (blue) |
| `created_by` | UUID (FK) | Owner (user) | UUID of sales manager |
| `created_at` | TIMESTAMP | Creation date | Auto |
| `updated_at` | TIMESTAMP | Last update | Auto (trigger) |

**Constraints:**
- Unique constraint: `(created_by, name)` → Each user can't duplicate pipeline names
- `created_by` references `auth_users(id)` with CASCADE delete

**MVP Seed Data:**
```
Pipeline 1: "Otomotif Chery" (Blue #2563EB)
Pipeline 2: "Agensi Web" (Green #10B981)
```

**Use Case:** Isolate deals by business line while managing the same database.

---

### 4. **stages** (Pipeline Stages)

| Column | Type | Purpose | Example |
|--------|------|---------|---------|
| `id` | UUID (PK) | Stage unique ID | Auto-generated |
| `pipeline_id` | UUID (FK) | Parent pipeline | FK to pipelines(id) |
| `name` | VARCHAR | Stage name | "Lead Qualification" |
| `description` | TEXT | What happens here | "Initial contact & needs assessment" |
| `stage_order` | INT | Display order (Kanban) | 0, 1, 2, 3, ... |
| `sla_hours` | INT | Follow-up SLA window | 24, 48, 72 |
| `created_at` | TIMESTAMP | Creation date | Auto |
| `updated_at` | TIMESTAMP | Last update | Auto (trigger) |

**Constraints:**
- Unique constraint: `(pipeline_id, stage_order)` → Each stage order is unique within a pipeline
- FK cascade: Deleting a pipeline deletes all its stages

**MVP Seed Data for "Otomotif Chery":**
```
Stage 0: Lead Masuk (24-hour SLA)
Stage 1: Negosiasi (48-hour SLA)
Stage 2: SPK Terima (72-hour SLA)
Stage 3: Closed Won (no SLA)
```

**MVP Seed Data for "Agensi Web":**
```
Stage 0: Cold Lead (24-hour SLA) ← Auto-created from Automotive "Closed Won"
Stage 1: Discovery Call (48-hour SLA)
Stage 2: Proposal (72-hour SLA)
Stage 3: Closed Won (no SLA)
```

**Kanban Implementation:** Order stages by `stage_order` when rendering the Kanban board.

---

### 5. **deals** (Opportunities / Prospek)

| Column | Type | Purpose | Example |
|--------|------|---------|---------|
| `id` | UUID (PK) | Deal unique ID | Auto-generated |
| `contact_id` | UUID (FK) | Related contact | FK to contacts(id) |
| `pipeline_id` | UUID (FK) | Which pipeline | "Otomotif" or "Agency" |
| `stage_id` | UUID (FK) | Current stage | FK to stages(id) |
| `title` | VARCHAR | Deal name (searchable) | "Chery Tiggo 7 Pro - Budi Santoso" |
| `description` | TEXT | Notes/summary | "Prospek dari referral teman" |
| `value` | DECIMAL(15,2) | Transaction amount | 500000000 (IDR) |
| `currency` | VARCHAR(3) | Currency code | "IDR" |
| `expected_close_date` | TIMESTAMP | Target closing date | 2026-06-30 |
| `closed_date` | TIMESTAMP | Actual close (if won) | 2026-06-28 |
| `is_won` | BOOLEAN | Deal outcome | true / false |
| `won_reason` | VARCHAR | Reason for outcome | "Unit sudah diterima" |
| `metadata` | JSONB | Pipeline-specific data | See section below |
| `assigned_to` | UUID (FK) | Sales rep | FK to auth_users(id) |
| `created_by` | UUID (FK) | Deal creator | UUID of user |
| `created_at` | TIMESTAMP | Creation timestamp | Auto |
| `updated_at` | TIMESTAMP | Last modification | Auto (trigger) |

**Constraints:**
- `value >= 0` (non-negative amounts)
- `contact_id` cascade delete
- `pipeline_id` cascade delete
- `stage_id` restrict delete (can't delete stage if deals exist)

**Indexes:**
```
idx_deals_contact_id        → Fast lookup by contact
idx_deals_pipeline_id       → Filter by pipeline
idx_deals_stage_id          → Filter by stage (Kanban board)
idx_deals_assigned_to       → Filter by sales rep
idx_deals_created_by        → Filter by creator
idx_deals_is_won            → Query won/lost deals
idx_deals_created_at        → Timeline sorting
idx_deals_expected_close_date → Forecast queries
idx_deals_metadata          → JSONB search
```

**Automation Trigger:**
When `is_won = true` AND `contact.is_business_owner = true`:
→ **n8n webhook** auto-creates a new Deal in "Agensi Web" pipeline with stage "Cold Lead"

---

### 6. **activities** (Interaction Log)

| Column | Type | Purpose | Example |
|--------|------|---------|---------|
| `id` | UUID (PK) | Activity unique ID | Auto-generated |
| `deal_id` | UUID (FK) | Related deal | FK to deals(id) |
| `activity_type` | VARCHAR | Interaction type | "call", "email", "whatsapp", "meeting", "sms", "note" |
| `subject` | VARCHAR | Activity subject | "Follow-up call - minggu depan" |
| `notes` | TEXT | Detailed notes | "Prospect interested, waiting for finance approval" |
| `is_outbound` | BOOLEAN | Direction | true = we reached out |
| `metadata` | JSONB | Extra data | `{"duration_minutes": 15, "call_outcome": "interested"}` |
| `created_by` | UUID (FK) | Who logged it | UUID of user |
| `created_at` | TIMESTAMP | When it happened | Auto |

**Constraints:**
- `activity_type` must be one of: call, email, whatsapp, meeting, sms, note
- `deal_id` cascade delete

**Indexes:**
```
idx_activities_deal_id      → Timeline view per deal
idx_activities_activity_type → Filter by type
idx_activities_created_by   → Filter by user
idx_activities_created_at   → Sort chronologically
```

**Use Cases:**
- Log WhatsApp chats (activity_type = 'whatsapp')
- Record phone calls (activity_type = 'call' + metadata with duration)
- Add meeting notes (activity_type = 'meeting')
- Email tracking (activity_type = 'email')

---

## Data Types & JSONB Fields

### JSONB (Flexible Metadata)

JSONB allows custom fields **per pipeline** without altering the schema. This is key for supporting different data structures.

#### Example 1: Contacts metadata (Otomotif perspective)
```json
{
  "kendaraan_minat": "SUV",
  "budget": 500000000,
  "jam_kerja": "9-17",
  "source": "referral",
  "kategori_pembeli": "keluarga"
}
```

#### Example 2: Deals metadata (Otomotif)
```json
{
  "unit_model": "Tiggo 7 Pro",
  "color": "Putih Pearl",
  "spk_number": "SPK-001-2026",
  "financing": "KMF (Kredit Mobil Finance)",
  "trade_in": false,
  "accessories": ["Floor mat", "Roof rack"],
  "delivery_date": "2026-07-15"
}
```

#### Example 3: Deals metadata (Web Agency)
```json
{
  "website_url": "www.example.com",
  "project_scope": "Website + CMS",
  "num_pages": 15,
  "features": ["Blog", "E-commerce", "Contact Form"],
  "timeline_weeks": 8,
  "hosting_provider": "Cloudflare"
}
```

### Query JSONB in SQL

```sql
-- Find all Tiggo 7 Pro prospects
SELECT * FROM deals
WHERE metadata->>'unit_model' = 'Tiggo 7 Pro'
  AND is_won = false;

-- Find contacts interested in SUVs
SELECT * FROM contacts
WHERE metadata->>'kendaraan_minat' = 'SUV'
  AND is_business_owner = true;

-- Find web projects above 10 pages
SELECT * FROM deals
WHERE (metadata->>'num_pages')::INT > 10;
```

### JSONB Advantages
✅ Add new fields without migrations
✅ Different data per pipeline
✅ Maintains strong relational structure for main fields
✅ Queryable with GIN indexes for performance

---

## Relationships & Constraints

### Entity Relationships

```
auth_users
    ├─ 1:N ──→ pipelines (created_by)
    ├─ 1:N ──→ contacts (created_by)
    ├─ 1:N ──→ deals (created_by / assigned_to)
    └─ 1:N ──→ activities (created_by)

pipelines
    ├─ 1:N ──→ stages
    └─ 1:N ──→ deals

contacts
    └─ 1:N ──→ deals

stages
    └─ 1:N ──→ deals

deals
    └─ 1:N ──→ activities
```

### Delete Cascades

- **Delete user** → All their contacts, deals, activities deleted (CASCADE)
- **Delete pipeline** → All stages & deals deleted (CASCADE)
- **Delete contact** → All related deals deleted (CASCADE)
- **Delete deal** → All activities deleted (CASCADE)
- **Delete stage** → Prevented if deals exist (RESTRICT)

---

## Row-Level Security

### RLS Policies Implemented

All tables have RLS enabled to ensure **data isolation per user**.

**Contact RLS:**
```sql
Users can only view/create/update contacts they created (created_by = auth.uid())
```

**Deal RLS:**
```sql
Users can only view/create deals in pipelines they own (pipeline.created_by = auth.uid())
```

**Activity RLS:**
```sql
Users can only view activities in deals they own (deal.pipeline.created_by = auth.uid())
```

### Security Benefit
- ✅ User A cannot see User B's contacts/deals
- ✅ No raw SQL injection possible
- ✅ Multi-tenant ready for Phase 2
- ✅ Enforced at database level (not just frontend)

---

## Deployment Guide

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click **"New Project"**
3. Fill in:
   - Project name: `crm-omni-pipeline`
   - Database password: Generate secure password
   - Region: Closest to your location (e.g., Singapore)
4. Click **"Create new project"** (wait 2-3 minutes)

### Step 2: Access SQL Editor

1. Click your project
2. Go to **"SQL Editor"** (left sidebar)
3. Click **"New Query"**

### Step 3: Execute Schema Script

1. **Copy the entire SQL from `crm_schema.sql`**
2. Paste into the SQL editor
3. **⚠️ IMPORTANT:** Find this line and replace with YOUR email:
   ```sql
   INSERT INTO auth_users (id, email, display_name, role)
   VALUES (
       '550e8400-e29b-41d4-a716-446655440000'::uuid,
       'you@example.com',  ← CHANGE THIS
       'Your Name',
       'admin'
   )
   ```
4. Click **"Run"** (executes entire script)

### Step 4: Verify Tables

1. Go to **"Database"** → **"Tables"** (left sidebar)
2. Verify these tables exist:
   - ✅ auth_users
   - ✅ contacts
   - ✅ pipelines
   - ✅ stages
   - ✅ deals
   - ✅ activities

### Step 5: Check Sample Data

1. Click **"contacts"** table
2. Verify sample contact "Budi Santoso" exists
3. Click **"pipelines"** table
4. Verify 2 pipelines: "Otomotif Chery" & "Agensi Web"

### Step 6: Get Connection Strings

1. Go to **"Settings"** (left sidebar)
2. Click **"Database"**
3. Copy:
   - `Project Ref` (you'll need this for API)
   - `Project URL` (for Next.js)
   - `Anon Key` (for public queries)
   - `Service Role Key` (keep secret!)

4. Create `.env.local` file in your Next.js project:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
   SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_KEY
   ```

### Step 7: Test RLS Policies

1. Go back to **SQL Editor**
2. Run this query:
   ```sql
   -- Test: View deals with RLS active
   SELECT id, title, value FROM deals;
   ```
3. Should return 0 rows (because RLS checks `created_by = auth.uid()` and you're not authenticated yet)
4. In Phase 2 (Next.js frontend), this will work correctly with authenticated users

---

## Testing Checklist

### ✅ Schema Verification

```sql
-- 1. Check table count
SELECT COUNT(*) FROM information_schema.tables 
WHERE table_schema = 'public';
-- Expected: 6 tables + views

-- 2. Check indexes created
SELECT schemaname, tablename, indexname 
FROM pg_indexes 
WHERE schemaname = 'public';
-- Expected: 30+ indexes

-- 3. Verify RLS enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';
-- Expected: all true
```

### ✅ Sample Data Verification

```sql
-- Check user was inserted
SELECT COUNT(*) FROM auth_users;
-- Expected: 1

-- Check pipelines
SELECT name FROM pipelines ORDER BY created_at;
-- Expected: "Otomotif Chery", "Agensi Web"

-- Check stages per pipeline
SELECT p.name, COUNT(s.id) as stage_count
FROM pipelines p
LEFT JOIN stages s ON p.id = s.pipeline_id
GROUP BY p.id, p.name;
-- Expected: Otomotif=4 stages, Agensi=4 stages

-- Check sample contact
SELECT nama, phone, is_business_owner FROM contacts;
-- Expected: "Budi Santoso", "+6281234567890", true
```

### ✅ JSONB Queries

```sql
-- Query JSONB metadata
SELECT 
    c.nama,
    c.metadata->>'kendaraan_minat' as kendaraan,
    c.metadata->>'budget' as budget
FROM contacts c
WHERE c.metadata ? 'kendaraan_minat';
-- Expected: Shows custom field values
```

### ✅ Performance Test

```sql
-- Index usage verification
EXPLAIN (ANALYZE) 
SELECT * FROM contacts 
WHERE phone = '+6281234567890';
-- Expected: Should use idx_contacts_phone index

EXPLAIN (ANALYZE)
SELECT * FROM deals 
WHERE is_won = true 
ORDER BY created_at DESC 
LIMIT 10;
-- Expected: Should use idx_deals_is_won and idx_deals_created_at
```

### ✅ Relationships Test

```sql
-- Verify foreign keys work
INSERT INTO stages (pipeline_id, name, stage_order)
VALUES ((SELECT id FROM pipelines LIMIT 1), 'Test Stage', 99);
-- Expected: Success (FK valid)

-- Try invalid FK (should fail)
INSERT INTO stages (pipeline_id, name, stage_order)
VALUES ('00000000-0000-0000-0000-000000000000'::uuid, 'Bad', 99);
-- Expected: Error (FK constraint violation)
```

---

## Next Steps

Once schema is deployed and verified:

1. **✅ Database:** Complete (you are here)
2. **→ Next:** Create TypeScript types matching these tables
3. **→ Then:** Build Next.js Server Actions for CRUD
4. **→ Finally:** Build React UI components for Kanban board

See **Development Phase 2** in the main planning document.

---

## Reference Documentation

### Official Docs
- [Supabase Getting Started](https://supabase.com/docs/guides/getting-started)
- [PostgreSQL JSONB](https://www.postgresql.org/docs/current/datatype-json.html)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

### Common Queries

**Get all deals for a contact:**
```sql
SELECT d.* FROM deals d
JOIN contacts c ON d.contact_id = c.id
WHERE c.phone = '+6281234567890'
ORDER BY d.created_at DESC;
```

**Calculate win rate by pipeline:**
```sql
SELECT 
    p.name,
    COUNT(d.id) as total_deals,
    COUNT(CASE WHEN d.is_won THEN 1 END) as won_deals,
    ROUND(100.0 * COUNT(CASE WHEN d.is_won THEN 1 END) / COUNT(d.id), 2) as win_rate_pct
FROM deals d
JOIN pipelines p ON d.pipeline_id = p.id
GROUP BY p.id, p.name;
```

**Find contacts with business owner flag for cross-sell:**
```sql
SELECT c.id, c.nama, c.phone, 
    COUNT(DISTINCT CASE WHEN d.is_won THEN d.id END) as won_deals,
    COUNT(DISTINCT CASE WHEN NOT d.is_won THEN d.id END) as open_deals
FROM contacts c
LEFT JOIN deals d ON c.id = d.contact_id
WHERE c.is_business_owner = true
GROUP BY c.id
ORDER BY c.created_at DESC;
```

---

**Document Version:** 1.0
**Last Updated:** June 2026
**Status:** MVP Ready ✅
