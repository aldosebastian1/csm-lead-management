# 📐 ARCHITECTURE Document
## CRM OmniPipeline - System Design & Technical Architecture

**Version:** 1.0  
**Last Updated:** June 2026  
**Status:** Design Phase  

---

## Table of Contents

1. [System Overview](#system-overview)
2. [Architecture Diagram](#architecture-diagram)
3. [Technology Stack Details](#technology-stack-details)
4. [Database Schema](#database-schema)
5. [API Design](#api-design)
6. [Authentication & Security](#authentication--security)
7. [Data Flow](#data-flow)
8. [Component Architecture](#component-architecture)
9. [Deployment Architecture](#deployment-architecture)
10. [Scalability Strategy](#scalability-strategy)

---

## System Overview

**CRM OmniPipeline** is a web-based customer relationship management system built with modern cloud-native architecture. The system follows a **3-tier architecture**:

```
┌─────────────────────────────────────────────────┐
│  PRESENTATION LAYER (Frontend)                  │
│  Next.js App Router + React + TypeScript        │
│  Hosted on: Vercel                              │
└─────────────────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────┐
│  APPLICATION LAYER (Backend)                    │
│  Next.js Server Actions + Node.js Runtime       │
│  Hosted on: Vercel (Serverless Functions)       │
└─────────────────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────┐
│  DATA LAYER (Database & Storage)                │
│  PostgreSQL via Supabase                        │
│  Auth: Supabase Auth Service                    │
│  Real-time: Supabase Realtime Subscriptions     │
└─────────────────────────────────────────────────┘
```

---

## Architecture Diagram

### High-Level System Architecture

```
                    ┌──────────────────────────┐
                    │   User Browser / Mobile  │
                    │   (Chrome, Safari, etc)  │
                    └────────────┬─────────────┘
                                 │
                                 │ HTTPS
                                 ↓
┌─────────────────────────────────────────────────────────┐
│                  VERCEL (Global CDN)                    │
│  ┌───────────────────────────────────────────────────┐  │
│  │         PRESENTATION LAYER                       │  │
│  │  • Next.js App Router (Pages & Components)      │  │
│  │  • React Hooks & Context API                    │  │
│  │  • Shadcn/ui Components                         │  │
│  │  • Tailwind CSS Styling                         │  │
│  └───────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────┐  │
│  │      APPLICATION LAYER (Serverless)              │  │
│  │  • Next.js Server Actions                       │  │
│  │  • Route Handlers (/api/*)                      │  │
│  │  • Business Logic & Validation                  │  │
│  │  • Authentication Middleware                    │  │
│  └───────────────────────────────────────────────────┘  │
└────────────────┬──────────────────────────────────────┬──┘
                 │                                      │
                 │ HTTPS/REST                           │ WebSocket
                 ↓                                      ↓
        ┌────────────────────┐              ┌──────────────────────┐
        │  SUPABASE CLOUD    │              │  SUPABASE REALTIME   │
        │  ┌────────────────┐│              │  (WebSocket)         │
        │  │ PostgreSQL DB  ││              │  • Live subscriptions │
        │  │ • Contacts     ││              │  • Real-time updates  │
        │  │ • Pipelines    ││              └──────────────────────┘
        │  │ • Stages       ││
        │  │ • Deals        ││
        │  │ • Activities   ││
        │  └────────────────┘│
        │  ┌────────────────┐│
        │  │ Auth Service   ││
        │  │ • JWT tokens   ││
        │  │ • Magic links  ││
        │  │ • Sessions     ││
        │  └────────────────┘│
        │  ┌────────────────┐│
        │  │ Storage        ││
        │  │ (Files)        ││
        │  └────────────────┘│
        └────────────────────┘
                 ↑
                 │
                 └── Row-Level Security (RLS) Policies
```

### Request Flow Example: Create Lead

```
1. USER SUBMITS FORM
   ┌─────────────────────────┐
   │ Lead Creation Form      │
   │ Name, Phone, Email      │
   └────────────┬────────────┘
                │
2. CLIENT-SIDE VALIDATION
   ├─ Zod schema validation
   ├─ Format checks
   └─ UX feedback (errors)
                │
3. SERVER ACTION CALL
   └─ submitNewLead(formData)
                │
4. SERVER-SIDE PROCESSING
   ├─ Authentication check
   ├─ Authorization check
   ├─ Business validation
   │  ├─ Unique phone check
   │  └─ Data sanitization
   └─ INSERT into contacts table
                │
5. DATABASE TRIGGER (Optional)
   ├─ Auto-set created_at
   ├─ Auto-generate UUID
   └─ Trigger activity log
                │
6. RESPONSE BACK TO CLIENT
   ├─ Success: new lead ID
   └─ Error: validation message
                │
7. CLIENT STATE UPDATE
   ├─ Update Kanban board
   ├─ Show toast notification
   └─ Clear form
```

---

## Technology Stack Details

### Frontend Technologies

#### Framework & Language
- **Next.js 14+** (App Router)
  - Server Components for data fetching
  - Server Actions for form submissions
  - Built-in optimization (image, font loading)
  - File-based routing with /app directory
  
- **TypeScript** (Strict Mode)
  - Prevents runtime errors
  - Better IDE autocomplete
  - Self-documenting code

#### Styling & UI
- **Tailwind CSS**
  - Utility-first CSS framework
  - Responsive design (mobile-first)
  - Dark mode support
  
- **Shadcn/ui**
  - Pre-built accessible components
  - Based on Radix UI
  - Fully customizable
  - Components: Button, Card, Modal, Input, Select, etc.

#### State Management & Forms
- **React Hooks** (useState, useEffect, useContext)
  - No external state library for MVP
  - Simple and sufficient
  
- **React Hook Form**
  - Performant form handling
  - Minimal re-renders
  - Built-in validation integration
  
- **Zod**
  - Schema validation (client + server)
  - Type inference from schema
  - Clear error messages

#### UI Libraries
- **Recharts**
  - Dashboard charts (bar, line, pie)
  - Responsive charts
  - Lightweight (bundled size)

- **react-beautiful-dnd** or **@dnd-kit/core**
  - Kanban drag-drop functionality
  - Smooth animations
  - Accessible

### Backend Technologies

#### Server Runtime
- **Node.js 18+** (via Vercel)
  - ES2020+ syntax support
  - Fast execution
  - Excellent package ecosystem

#### Framework & Server Actions
- **Next.js Server Actions**
  - No separate API layer needed (for MVP)
  - Type-safe client-server communication
  - Automatic JSON serialization
  - CSRF protection built-in

#### Database
- **Supabase (PostgreSQL)**
  - Managed PostgreSQL database
  - No ops overhead
  - Built-in backup & replication
  
  **Key Features Used:**
  - Row-Level Security (RLS) for authorization
  - Realtime subscriptions (WebSocket)
  - Built-in authentication
  - Easy-to-use REST API (when needed)

#### Authentication
- **Supabase Auth**
  - Email + Magic Link flow
  - JWT tokens (HttpOnly cookies)
  - Session management
  - PKCE OAuth support (Phase 2)

#### Validation
- **Zod** (client + server)
  - Schema-first validation
  - Compile-time type safety
  - Runtime type checking

### DevOps & Infrastructure

#### Hosting
- **Vercel**
  - Automatic deployment from GitHub
  - Serverless functions (zero-cost idle)
  - Global CDN for static assets
  - Preview URLs for PRs
  
- **Supabase Cloud**
  - Managed PostgreSQL
  - Free tier: 500MB storage, 2 concurrent connections
  - Automatic backups
  - Monitoring & alerting

#### Version Control
- **GitHub**
  - Repository hosting
  - CI/CD integration with Vercel
  - PR reviews & discussions

#### Monitoring & Logging
- **Sentry** (Optional, free tier)
  - Error tracking
  - Performance monitoring
  - Release tracking
  
- **Supabase Logs**
  - Database query logs
  - API logs
  - Auth logs
  
- **Vercel Analytics**
  - Real User Monitoring (RUM)
  - Web Vitals (CLS, LCP, FID)
  - Deployment history

#### Backup & Recovery
- **Supabase Backups**
  - Daily automatic snapshots
  - Point-in-time recovery
  - 7-day retention (free tier)

---

## Database Schema

### Overview

```
┌─────────────────────────────────┐
│        CONTACTS                 │
│  (People/Prospective Customers) │
└────────────────┬────────────────┘
                 │
        ┌────────┴────────┬──────────────┐
        │                 │              │
        ↓                 ↓              ↓
    ┌────────┐      ┌─────────┐   ┌────────────┐
    │ DEALS  │      │PIPELINES│   │ STAGES     │
    │(Opport │      │(Channels)   │(Steps)     │
    │ unity) │      └─────────┘   └────────────┘
    └───┬────┘
        │
        ↓
    ┌──────────┐
    │ACTIVITIES│
    │(Logs)    │
    └──────────┘
```

### Table: CONTACTS

**Purpose:** Store lead/prospective customer information

```sql
CREATE TABLE contacts (
  -- Identifiers
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Basic Info
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL UNIQUE,
  email VARCHAR(255),
  address TEXT,
  
  -- Metadata
  metadata JSONB DEFAULT '{}'::jsonb,
  -- Example: {"vehicle_interest": "Chery Tiggo", "budget": 200000000}
  
  -- Flags
  is_business_owner BOOLEAN DEFAULT FALSE,
  is_deleted BOOLEAN DEFAULT FALSE,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Indexes
  CONSTRAINT valid_phone CHECK (phone ~ '^\+?[0-9]{10,15}$')
);

CREATE INDEX idx_contacts_user_id ON contacts(user_id);
CREATE INDEX idx_contacts_phone ON contacts(phone);
CREATE INDEX idx_contacts_created_at ON contacts(created_at);
CREATE INDEX idx_contacts_is_business_owner ON contacts(is_business_owner);
```

**Rationale:**
- `metadata` JSONB: Flexible for custom fields per business
- `is_business_owner`: Flag for cross-sell automation
- `is_deleted`: Soft delete (preserve audit trail)
- Unique phone: Prevents duplicates

---

### Table: PIPELINES

**Purpose:** Define sales channels (Automotive, Agency)

```sql
CREATE TABLE pipelines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  name VARCHAR(100) NOT NULL,
  description TEXT,
  
  -- Config
  sla_days INT DEFAULT 5,
  currency VARCHAR(3) DEFAULT 'IDR',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT unique_pipeline_per_user UNIQUE(user_id, name)
);

CREATE INDEX idx_pipelines_user_id ON pipelines(user_id);
```

**Sample Data:**
```
| id | name | sla_days |
|----|------|----------|
| ... | Otomotif | 5 |
| ... | Agensi | 7 |
```

---

### Table: STAGES

**Purpose:** Define steps within each pipeline

```sql
CREATE TABLE stages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pipeline_id UUID NOT NULL REFERENCES pipelines(id) ON DELETE CASCADE,
  
  name VARCHAR(100) NOT NULL,
  description TEXT,
  order_index INT NOT NULL,
  
  color VARCHAR(7),  -- Hex color for Kanban
  is_final BOOLEAN DEFAULT FALSE,  -- Closed Won?
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT unique_stage_per_pipeline UNIQUE(pipeline_id, name)
);

CREATE INDEX idx_stages_pipeline_id ON stages(pipeline_id);
CREATE INDEX idx_stages_order ON stages(pipeline_id, order_index);
```

**Sample Data (Automotive):**
```
| name | order_index | is_final |
|------|-------------|----------|
| Qualified | 1 | FALSE |
| Negosiasi | 2 | FALSE |
| SPK | 3 | FALSE |
| Delivery | 4 | FALSE |
| Closed Won | 5 | TRUE |
```

---

### Table: DEALS

**Purpose:** Link contact + opportunity within a pipeline + stage

```sql
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  pipeline_id UUID NOT NULL REFERENCES pipelines(id),
  stage_id UUID NOT NULL REFERENCES stages(id),
  
  value INT,  -- In native currency (IDR, etc)
  expected_close_date DATE,
  
  status VARCHAR(20) DEFAULT 'OPEN',
  -- OPEN, CLOSED_WON, CLOSED_LOST
  
  metadata JSONB DEFAULT '{}'::jsonb,
  -- Example: {"vehicle_model": "Tiggo 7", "trade_in_value": 100000000}
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT unique_contact_pipeline UNIQUE(contact_id, pipeline_id)
  -- One deal per contact per pipeline
);

CREATE INDEX idx_deals_contact_id ON deals(contact_id);
CREATE INDEX idx_deals_pipeline_id ON deals(pipeline_id);
CREATE INDEX idx_deals_stage_id ON deals(stage_id);
CREATE INDEX idx_deals_status ON deals(status);
CREATE INDEX idx_deals_created_at ON deals(created_at);
```

---

### Table: ACTIVITIES

**Purpose:** Log all interactions with a deal/contact

```sql
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  
  type VARCHAR(50) NOT NULL,
  -- 'CALL', 'EMAIL', 'WHATSAPP', 'MEETING', 'NOTE'
  
  notes TEXT,
  duration_minutes INT,  -- Optional for call/meeting
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT valid_type CHECK (type IN ('CALL', 'EMAIL', 'WHATSAPP', 'MEETING', 'NOTE'))
);

CREATE INDEX idx_activities_deal_id ON activities(deal_id);
CREATE INDEX idx_activities_created_at ON activities(created_at);
CREATE INDEX idx_activities_type ON activities(type);
```

**Note:** Activities are immutable (no updates) for audit purposes.

---

### Table: WEBHOOKS (Optional, Phase 2)

```sql
CREATE TABLE webhooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  
  event VARCHAR(50) NOT NULL,
  -- 'DEAL_CLOSED_WON', 'DEAL_CLOSED_LOST', 'FOLLOW_UP_DUE'
  
  url TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## API Design

### Server Actions (Not Traditional REST API)

Server Actions are Next.js functions that run on the server and can be called from client components. This eliminates the need for separate API routes for MVP.

#### Contacts API

```typescript
// app/actions/contacts.ts

// CREATE
export async function createContact(
  data: z.infer<typeof contactSchema>
): Promise<{ id: string; error?: string }>;

// READ (single)
export async function getContact(id: string): Promise<Contact | null>;

// READ (list with filters)
export async function listContacts(filters: {
  pipelineId?: string;
  search?: string;
  limit?: number;
  offset?: number;
}): Promise<{ contacts: Contact[]; total: number }>;

// UPDATE
export async function updateContact(
  id: string,
  data: Partial<Contact>
): Promise<{ success: boolean; error?: string }>;

// DELETE (soft)
export async function deleteContact(id: string): Promise<{ success: boolean }>;
```

#### Deals API

```typescript
// app/actions/deals.ts

// CREATE
export async function createDeal(
  data: z.infer<typeof dealSchema>
): Promise<{ id: string; error?: string }>;

// MOVE TO STAGE (Kanban drag-drop)
export async function moveDealToStage(
  dealId: string,
  stageId: string
): Promise<{ success: boolean; error?: string }>;

// READ
export async function getDeal(id: string): Promise<Deal | null>;

// LIST by pipeline
export async function listDealsByPipeline(
  pipelineId: string
): Promise<Deal[]>;

// UPDATE status
export async function updateDealStatus(
  dealId: string,
  status: 'OPEN' | 'CLOSED_WON' | 'CLOSED_LOST'
): Promise<{ success: boolean; triggerWebhook?: boolean }>;
```

#### Activities API

```typescript
// app/actions/activities.ts

// CREATE
export async function logActivity(
  dealId: string,
  data: z.infer<typeof activitySchema>
): Promise<{ id: string; error?: string }>;

// READ (timeline)
export async function getActivityTimeline(dealId: string): Promise<Activity[]>;

// Real-time subscription (Phase 2)
export function subscribeToActivities(dealId: string): Subscription;
```

#### Dashboard API

```typescript
// app/actions/dashboard.ts

export async function getDashboardMetrics(): Promise<{
  totalLeads: number;
  winRate: number;
  avgCycleTime: number;
  leads_by_stage: Record<string, number>;
}>;

export async function getRecentActivities(
  limit?: number
): Promise<Activity[]>;
```

---

## Authentication & Security

### Auth Flow

```
USER ENTERS EMAIL
       ↓
SYSTEM CHECKS: Email exists in auth.users?
       ├─ YES: Generate magic link
       └─ NO: Create user + generate magic link
       ↓
EMAIL SENT to user (via Supabase)
       ↓
USER CLICKS LINK (valid 24 hours)
       ↓
SYSTEM: Verifies JWT token
       ├─ Valid: Create session (JWT in HttpOnly cookie)
       └─ Invalid: Redirect to login
       ↓
USER LOGGED IN
       ↓
SUBSEQUENT REQUESTS: Include JWT in Authorization header
       ↓
SERVER: Validates JWT + checks RLS policies
       ├─ Authorized: Execute query
       └─ Forbidden: Return 403 error
```

### Row-Level Security (RLS) Policies

```sql
-- Enable RLS on contacts table
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Users can only access their own contacts
CREATE POLICY contacts_user_access
  ON contacts
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Similar policies for pipelines, stages, deals, activities
```

### Sensitive Data Handling

| Data | Protection | Implementation |
|------|-----------|-----------------|
| **Phone numbers** | Encrypted at rest | Supabase encryption |
| **Email** | PII protection | RLS + access control |
| **Session tokens** | JWT + HttpOnly | Supabase default |
| **Passwords** | Not stored | Magic link auth only |
| **API keys** | Environment variables | .env.local (gitignored) |

---

## Data Flow

### Create Lead Flow

```
┌──────────────┐
│ Form Submit  │
└──────┬───────┘
       │
       ├─ Validate (Zod)
       │
       ├─ Sanitize input
       │
       └─→ Server Action: createContact()
           │
           ├─ Check auth (JWT)
           │
           ├─ Check unique phone
           │
           ├─ INSERT into contacts table
           │
           ├─ Trigger: Create activity log
           │   "Lead created"
           │
           └─→ Return {id, success}
               │
               ├─ Update local state
               │
               ├─ Refresh Kanban
               │
               └─ Show toast notification
```

### Move Deal to Stage Flow (Kanban)

```
┌──────────────────────────────────┐
│ User drags card to new stage     │
└──────────────┬───────────────────┘
               │
               └─→ Server Action: moveDealToStage()
                   │
                   ├─ Validate permission
                   │
                   ├─ UPDATE deals.stage_id
                   │
                   ├─ INSERT activity log
                   │   "Lead moved to {stage}"
                   │
                   ├─ Check if moved to "Closed Won"?
                   │
                   └─→ YES: Trigger webhook
                       │
                       └─ n8n: Check is_business_owner
                           │
                           ├─ YES: Create Agency lead
                           │   with status "Cold Lead"
                           │
                           └─ NO: End
```

---

## Component Architecture

### Page Structure

```
app/
├── (auth)/
│   ├── login/
│   │   └── page.tsx          # Login page
│   └── callback/
│       └── route.ts          # Magic link callback
│
├── (dashboard)/
│   ├── layout.tsx            # Main layout (header, sidebar)
│   ├── page.tsx              # Dashboard (home)
│   ├── pipeline/
│   │   └── [id]/
│   │       └── page.tsx      # Pipeline Kanban view
│   ├── leads/
│   │   ├── page.tsx          # Leads list/table view
│   │   └── [id]/
│   │       └── page.tsx      # Lead detail view
│   └── settings/
│       └── page.tsx          # Settings (Phase 2)
│
└── api/                       # Route handlers (if needed)
    └── webhooks/
        └── route.ts          # Webhook receiver
```

### Component Hierarchy

```
Layout
├── Header
│   ├── Logo
│   ├── Navigation
│   └── UserMenu
├── Sidebar
│   ├── PipelineList
│   ├── AnalyticsLinks
│   └── SettingsLink
└── MainContent
    ├── Dashboard
    │   ├── MetricsCards
    │   ├── PipelineTabs
    │   │   ├── KanbanBoard (Automotive)
    │   │   └── KanbanBoard (Agency)
    │   └── RecentActivityFeed
    │
    └── DetailView (modal/side panel)
        ├── ContactInfo
        ├── ActivityTimeline
        │   └── ActivityItem (repeating)
        ├── AddActivityForm
        └── QuickActions
            ├── WhatsApp button
            ├── Call button
            └── Email button
```

---

## Deployment Architecture

### Local Development

```
Developer Machine
├── Node.js 18+
├── Git
├── .env.local (Supabase credentials)
└── npm run dev
    │
    └─→ http://localhost:3000
        │
        └─ Connected to Supabase Dev/Stage database
```

### Staging Environment

```
GitHub Branch: develop
       │
       ├─ Push to develop
       │
       ├─ Vercel preview deployment
       │
       └─ URL: https://{branch}.crm.vercel.app
           │
           └─ Connected to Supabase Staging DB
```

### Production Environment

```
GitHub Branch: main
       │
       ├─ Create pull request
       │
       ├─ Code review
       │
       ├─ Merge to main
       │
       ├─ Vercel auto-deploy
       │
       └─ URL: https://crm-omni.vercel.app
           │
           └─ Connected to Supabase Production DB
               │
               ├─ Daily backups
               ├─ Monitoring
               └─ Alerts on errors
```

---

## Scalability Strategy

### Horizontal Scaling (Database)

```
MVP (Now)
├─ Supabase Free Tier
├─ 500MB storage
├─ 2 concurrent connections
└─ 1,000 leads max

Phase 2 (Months 3-6)
├─ Supabase Pro Tier
├─ 50GB storage
├─ Unlimited connections
└─ 100,000 leads
    
Phase 3 (Months 6+)
├─ Dedicated PostgreSQL
├─ Read replicas
├─ Connection pooling (PgBouncer)
└─ 1M+ leads with sharding
```

### Vertical Scaling (Compute)

```
MVP: Vercel Hobby (shared)
Phase 2: Vercel Pro (with priority)
Phase 3: Self-hosted Node.js + load balancer
```

### Performance Optimization

| Layer | Strategy |
|-------|----------|
| **Database** | Indexes on frequently queried columns |
| **Queries** | Pagination (limit 50 per page) |
| **Caching** | ISR (Incremental Static Regeneration) |
| **Frontend** | Code splitting, lazy loading images |
| **CDN** | Vercel global CDN for static assets |

---

## Integration Points

### Phase 1 (MVP)
- ✅ WhatsApp (wa.me link only, no API)
- ✅ Email (links only, no sending)
- ✅ Supabase Auth

### Phase 2
- ⬜ Webhook (Zapier / n8n integration)
- ⬜ Email sending (Resend / SendGrid)
- ⬜ SMS (optional)

### Phase 3
- ⬜ Shopify integration
- ⬜ Accounting software (SAP, QuickBooks)
- ⬜ Calendar sync (Google Calendar)
- ⬜ Google Workspace

---

**END OF ARCHITECTURE DOCUMENT**
