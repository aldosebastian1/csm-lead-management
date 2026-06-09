# 📋 Product Requirements Document (PRD)
## NexLead - Lead Management System

**Version:** 1.0  
**Date:** June 2026  
**Owner:** Bastian (Business Owner)  
**Status:** 🔄 Development Phase — Week 1  

---

## 📑 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Problem Statement](#problem-statement)
3. [Target Users & Personas](#target-users--personas)
4. [Product Vision & Goals](#product-vision--goals)
5. [Functional Requirements](#functional-requirements)
6. [Non-Functional Requirements](#non-functional-requirements)
7. [User Stories & Acceptance Criteria](#user-stories--acceptance-criteria)
8. [User Flows](#user-flows)
9. [Technical Stack](#technical-stack)
10. [Success Metrics](#success-metrics)
11. [Release Phases](#release-phases)
12. [Constraints & Assumptions](#constraints--assumptions)

---

## Executive Summary

**NexLead** adalah sistem manajemen prospek terpadu yang mengelola dua channel penjualan berbeda (Otomotif Chery dan Agensi Digital Phoenix Stack) dalam satu database terpentralisasi. Sistem ini dirancang untuk **menghilangkan fragmentasi data**, **mengotomatiskan follow-up**, dan **mengidentifikasi peluang cross-sell** antara dua lini bisnis.

### Key Facts
- **Primary User:** Bastian (solo business owner)
- **Secondary Users:** Tim sales (Phase 2)
- **MVP Timeline:** 4-6 minggu
- **Initial Budget:** Rp 0 (gratis via free tiers)
- **Target Launch:** Q3 2026

---

## Problem Statement

### Current Challenges

| Masalah | Impact | Severity |
|---------|--------|----------|
| **Fragmentasi Data** | Prospek tersebar di WhatsApp, spreadsheet, buku | 🔴 Critical |
| **Tidak Ada Automated Follow-up** | Prospek hilang karena lupa follow-up | 🔴 Critical |
| **Peluang Cross-sell Hilang** | Pembeli mobil tidak ditawarkan layanan agensi | 🟠 High |
| **Tidak Ada Visibility** | Sulit track progress pipeline dan KPI | 🟠 High |
| **Untrackable Activities** | Tidak ada log kapan/bagaimana interaksi terjadi | 🟡 Medium |

### Root Causes
1. Mengandalkan tools consumer-grade (WhatsApp, Excel)
2. Dua bisnis dengan workflow berbeda namun tanpa integrasi
3. Tidak ada sistem notification untuk reminder
4. Database manual di spreadsheet → rawan error & duplikasi

---

## Target Users & Personas

### Persona 1: Bastian (Business Owner)
- **Role:** Owner & Primary Sales Manager
- **Goals:**
  - Satu dashboard untuk melihat semua prospek
  - Automated reminder untuk follow-up
  - Identify cross-sell opportunities
  - Data-driven decision making
- **Pain Points:**
  - Time-constrained (operasional + akademik)
  - Perlu system yang mudah digunakan
  - No coding overhead untuk maintenance

### Persona 2: Sales Team (Phase 2)
- **Role:** Sales Executive (Automotive & Agency)
- **Goals:**
  - Quick lead entry & status update
  - Track own pipeline progress
  - Receive notifications untuk follow-up
- **Pain Points:**
  - Mobile usage (field work)
  - Need real-time collaboration

### Persona 3: Admin/Support (Future)
- **Role:** CRM Administrator
- **Goals:**
  - Manage users & permissions
  - Monitor system health
  - Generate reports

---

## Product Vision & Goals

### Vision Statement
> Menjadi sistem CRM terpadu yang memungkinkan Bastian & timnya mengelola dua lini bisnis berbeda dengan satu database terpusat, otomatis trigger cross-sell opportunities, dan memberikan visibility penuh terhadap pipeline performance.

### Strategic Goals

**S1: Consolidation** (MVP)
- Single source of truth untuk semua prospek
- Eliminate data silos

**S2: Automation** (Phase 2)
- Auto follow-up reminders
- Auto cross-sell triggering (Closed Won Automotive → Cold Lead Agency)

**S3: Intelligence** (Phase 3)
- Predictive lead scoring
- Advanced reporting & analytics

### OKRs (Objectives & Key Results)

| Quarter | Objective | Key Results |
|---------|-----------|------------|
| Q3 2026 | Launch MVP CRM | • All automotive leads migrated<br>• Dashboard live & functional<br>• 100% data accuracy<br>• Zero data loss |
| Q4 2026 | Increase Close Rate | • 20% improvement in follow-up velocity<br>• 5+ cross-sell deals/month<br>• Team adoption 100% |
| Q1 2027 | Scale Operations | • Support 10+ team members<br>• Add agency pipeline features<br>• Mobile app launch |

---

## Functional Requirements

### F1: Lead Management (Core)

#### F1.1 Lead Creation
- **Requirement:** User dapat membuat lead baru dalam < 30 detik
- **Input Fields:**
  - Name (required)
  - Phone (required, validated)
  - Email (optional)
  - Address (optional)
  - Vehicle Interest (optional, untuk automotive)
  - Business Owner? (checkbox, untuk cross-sell flag)
  - Notes (WYSIWYG text field)
- **Validation:**
  - Phone format: Indonesian standard (62xxx)
  - Email format: RFC 5322
  - No duplicate phone numbers (soft warning)
- **Output:**
  - Lead created with auto-generated ID
  - Assigned to default stage (Qualified)
  - Activity log: "Lead created by {user}"

#### F1.2 Lead View & Management
- **List View:**
  - Table dengan columns: Name, Phone, Pipeline, Stage, Last Activity, Value
  - Sortable by any column
  - Filterable by Pipeline, Stage, Created Date
  - Search by Name/Phone/Email
- **Detail View:**
  - All lead information
  - Activity timeline (chronological)
  - Related deals (if any)
  - Quick actions: Call, WhatsApp, Email, Edit
- **Edit:**
  - Change any field except ID & created_at
  - History tracking (audit log)

#### F1.3 Pipeline Management

**Two Pipelines:**

**A) Otomotif (Automotive)**
- Stages: Qualified → Negosiasi → SPK → Delivery → Closed Won
- Lead fields: Vehicle Model, Budget, Trade-in, Condition
- KPI tracked: Win Rate, Avg Cycle Time

**B) Agensi (Agency)**
- Stages: Cold Lead → Discovery → Audit Digital → Proposal → Closed Won
- Lead fields: Business Type, Website Status, Current Agency
- KPI tracked: Win Rate, Project Value

#### F1.4 Stage Management
- Kanban board view (drag-drop cards between stages)
- Each card shows: Lead name, phone, last activity date
- Click card → Detail view / Edit modal
- Add new lead button → Form modal

### F2: Activity Tracking

#### F2.1 Activity Log
- **Types:** Call, Email, WhatsApp, Meeting, Note
- **Fields:**
  - Type (dropdown)
  - Notes (textarea)
  - Timestamp (auto)
  - Duration (optional, for calls/meetings)
- **Display:**
  - Chronological timeline on lead detail
  - Shows who did it (for Phase 2)
  - Shows when
- **Next Activity Suggestion:**
  - SLA-based reminder (e.g., "Next follow-up due in 2 days")

#### F2.2 WhatsApp Integration
- **Quick Link Button:** "Click to Chat on WhatsApp"
- **Behavior:** Opens WhatsApp with pre-filled phone number
- **No API needed (MVP):** Just wa.me/{phone}

### F3: Reminders & Alerts

#### F3.1 Follow-up Reminders
- **Rule:** If last activity > 3 days ago → "Follow-up due"
- **Display:** 
  - Red badge on Kanban card
  - Alert on dashboard
- **Action:** User manual click WhatsApp/Call button
- **Phase 2:** Automated email reminders

#### F3.2 SLA Monitoring
- **Pipeline:** Automotive → 5 days per stage
- **Pipeline:** Agency → 7 days per stage
- **Alert:** Card turns red if SLA breached

### F4: Dashboard

#### F4.1 Overview Cards
- **Total Leads:** Count of all active leads
- **Open Deals:** Count of leads not in "Closed Won"
- **Win Rate (This Month):** (Closed Won / Total) %
- **Avg Cycle Time:** Days from creation to Closed Won

#### F4.2 Pipeline Summary
- Two-column layout: Automotive | Agency
- For each: Leads by stage (bar chart)
- Total value by stage

#### F4.3 Recent Activity Feed
- Last 10 activities (all pipelines)
- Shows: Lead name, Activity type, Notes excerpt, Time ago

### F5: Search & Filter

#### F5.1 Global Search
- Search by: Lead name, Phone, Email
- Real-time results (max 10)
- Click result → Detail view

#### F5.2 Advanced Filters
- By Pipeline
- By Stage
- By Lead Status (Active, Closed Won, Closed Lost)
- By Date Range
- By Business Owner flag
- Save filter as "views" (Phase 2)

### F6: Automation (Phase 2)

#### F6.1 Cross-sell Trigger
- **When:** Deal moved to "Closed Won" in Automotive pipeline
- **Action:** Auto-create lead in Agency pipeline with status "Cold Lead"
- **Fields Copied:**
  - Name, Phone, Email, Address
  - is_business_owner = true
  - source = "Auto (Automotive Convert)"
- **Implementation:** n8n webhook

#### F6.2 Email Notifications
- **User receives email when:**
  - Lead assigned (Phase 2)
  - Follow-up due (SLA reminder)
  - Deal moved to Closed Won
- **User can opt-out per notification type**

---

## Non-Functional Requirements

### NFR1: Performance
- **Page Load Time:** < 2 seconds (Lighthouse score ≥ 90)
- **Search Response:** < 500ms for 1000 leads
- **Kanban Drag-drop:** Smooth animation (60fps)
- **Database Query:** < 100ms for any read operation

### NFR2: Scalability
- **MVP Scale:** 500-1000 leads
- **Phase 2 Scale:** 10,000 leads, 5-10 users
- **Database:** Supabase Free Tier initially, upgrade on demand
- **Auto-scaling:** Vercel handles traffic spikes

### NFR3: Availability
- **Uptime Target:** 99% (SLA)
- **Backup:** Daily automatic (Supabase)
- **Disaster Recovery:** RTO 1 hour, RPO 1 day

### NFR4: Security
- **Authentication:** Email + Magic Link (Supabase Auth)
- **Encryption:** TLS in transit, encryption at rest (Supabase)
- **Authorization:** Row-Level Security (RLS) - user can only access own contacts
- **Data Retention:** No automatic deletion; user has delete capability
- **Compliance:** GDPR-ready (data portability, deletion)

### NFR5: Usability
- **Mobile Responsive:** Works on iPhone 5+ and Android
- **Accessibility:** WCAG 2.1 AA (keyboard nav, screen reader)
- **Offline:** Limited offline support (Phase 2)
- **UI Language:** Indonesian primary, English Phase 2

### NFR6: Maintainability
- **Code Quality:** TypeScript strict mode, ESLint
- **Testing:** > 80% code coverage (backend), manual testing (frontend Phase 2)
- **Documentation:** Code comments, API docs, deployment guides
- **Monitoring:** Error tracking (Sentry), uptime monitoring (UptimeRobot)

---

## User Stories & Acceptance Criteria

### Story US-01: Create Lead (MVP)
**As a** business owner  
**I want to** create a new lead quickly  
**So that** I can track prospective customers

**Acceptance Criteria:**
- [ ] Form opens when "Add Lead" button clicked
- [ ] User can fill Name, Phone, Email, Notes in < 30 seconds
- [ ] Phone number validated as Indonesian format
- [ ] Email optional but validated if provided
- [ ] Submit button disabled until Name + Phone filled
- [ ] Success message shown & form cleared after submit
- [ ] New lead appears in Kanban board under "Qualified" stage
- [ ] Activity log shows "Lead created"

**Effort:** 2 points  
**Priority:** P0 (Critical)

---

### Story US-02: View Pipeline as Kanban
**As a** business owner  
**I want to** see all leads organized by stage in a Kanban board  
**So that** I can visualize progress at a glance

**Acceptance Criteria:**
- [ ] Two pipelines displayed: Otomotif and Agency (tabs or side-by-side)
- [ ] Each pipeline shows all stages as columns
- [ ] Each card shows: Lead name, Phone, Last activity date
- [ ] Drag-drop cards between stages (smooth animation)
- [ ] Card click opens detail view (modal or side panel)
- [ ] Stage order respects database definition
- [ ] Column count matches database (no hard-coded)
- [ ] Empty stages show "No leads" placeholder

**Effort:** 3 points  
**Priority:** P0 (Critical)

---

### Story US-03: View Lead Details
**As a** business owner  
**I want to** click a lead and see full details + activity history  
**So that** I can make informed follow-up decisions

**Acceptance Criteria:**
- [ ] Detail view shows all lead fields
- [ ] Activity timeline is chronological (newest first)
- [ ] Each activity shows: Type, Notes, Timestamp, Duration (if applicable)
- [ ] "Add Activity" form visible (Call, Email, WhatsApp, Meeting, Note)
- [ ] WhatsApp button opens wa.me/{phone} in new tab
- [ ] Edit button opens edit modal for all fields
- [ ] Back button returns to Kanban view
- [ ] Close button on modal

**Effort:** 3 points  
**Priority:** P0 (Critical)

---

### Story US-04: Log Activity
**As a** business owner  
**I want to** record what I did with a lead (call, email, meeting)  
**So that** I have a complete history of interactions

**Acceptance Criteria:**
- [ ] Activity form has Type dropdown (Call, Email, WhatsApp, Meeting, Note)
- [ ] Notes field is required
- [ ] Duration field optional (for Call/Meeting)
- [ ] Submit creates activity with auto-timestamp
- [ ] Activity appears immediately in timeline
- [ ] Last activity date on Kanban card updates
- [ ] SLA counter resets based on last activity

**Effort:** 2 points  
**Priority:** P0 (Critical)

---

### Story US-05: Search Leads
**As a** business owner  
**I want to** search leads by name, phone, or email  
**So that** I can quickly find specific contacts

**Acceptance Criteria:**
- [ ] Search box visible on main dashboard
- [ ] Real-time results as user types
- [ ] Results show max 10 leads
- [ ] Click result opens detail view
- [ ] Works across both pipelines
- [ ] Empty search clears results

**Effort:** 2 points  
**Priority:** P1 (High)

---

### Story US-06: Filter Leads by Pipeline & Stage
**As a** business owner  
**I want to** filter leads by pipeline, stage, and status  
**So that** I can focus on specific segments

**Acceptance Criteria:**
- [ ] Filter dropdown for Pipeline (Otomotif, Agency, All)
- [ ] Filter dropdown for Stage
- [ ] Filter dropdown for Status (Active, Closed Won, Closed Lost)
- [ ] Filters apply in real-time
- [ ] Multiple filters combine with AND logic
- [ ] "Clear Filters" button resets to default
- [ ] Applied filters shown as tags

**Effort:** 2 points  
**Priority:** P1 (High)

---

### Story US-07: Dashboard Metrics
**As a** business owner  
**I want to** see key metrics on the dashboard (Total Leads, Win Rate, Cycle Time)  
**So that** I can monitor business health

**Acceptance Criteria:**
- [ ] Dashboard loads with 4 metric cards
- [ ] Metrics auto-calculate from database
- [ ] Total Leads = count of all non-deleted leads
- [ ] Win Rate = (Closed Won / Total) % this month
- [ ] Cycle Time = avg days from creation to Closed Won
- [ ] Metrics update when deals move to Closed Won
- [ ] Cards show trend (up/down arrow) optional

**Effort:** 3 points  
**Priority:** P1 (High)

---

### Story US-08: Follow-up Alerts
**As a** business owner  
**I want to** be alerted when a lead needs follow-up (SLA)  
**So that** I don't miss opportunities

**Acceptance Criteria:**
- [ ] Lead card shows red border if last activity > 3 days
- [ ] Badge shows "Follow-up Due"
- [ ] Alert disappears after activity logged
- [ ] SLA time depends on pipeline (Automotive 5 days, Agency 7 days)
- [ ] Dashboard has "Follow-up Needed" section with count

**Effort:** 2 points  
**Priority:** P1 (High)

---

### Story US-09: WhatsApp Integration
**As a** business owner  
**I want to** click a button and open WhatsApp chat with the lead  
**So that** I can quickly send messages without leaving CRM

**Acceptance Criteria:**
- [ ] WhatsApp button visible on detail view
- [ ] Button opens wa.me/{phone} in new tab
- [ ] Phone number formatted correctly (with +62)
- [ ] Mobile: Button shows WhatsApp green color (#25D366)
- [ ] Desktop: Works on all browsers

**Effort:** 1 point  
**Priority:** P0 (Critical)

---

### Story US-10: Authentication
**As a** business owner  
**I want to** login with email and magic link  
**So that** only I can access my data

**Acceptance Criteria:**
- [ ] Login page with email input
- [ ] Submit sends magic link to email
- [ ] Link valid for 24 hours
- [ ] Click link logs user in automatically
- [ ] Session persists across page refresh
- [ ] Logout button visible in header
- [ ] Unauthorized users get 401 error

**Effort:** 2 points  
**Priority:** P0 (Critical)

---

### Story US-11: Edit Lead
**As a** business owner  
**I want to** edit lead information (name, phone, notes, etc.)  
**So that** I can keep data up-to-date

**Acceptance Criteria:**
- [ ] Edit button on detail view opens modal
- [ ] All fields editable except ID & created_at
- [ ] Submit validates data same as create
- [ ] Success message on save
- [ ] Activity log shows "Lead updated by {user}"
- [ ] Changes appear immediately on Kanban

**Effort:** 2 points  
**Priority:** P1 (High)

---

### Story US-12: Mobile Responsiveness
**As a** sales person  
**I want to** use CRM on mobile (phone, tablet)  
**So that** I can work in the field

**Acceptance Criteria:**
- [ ] Kanban board scrolls horizontally on mobile
- [ ] Forms stack in single column
- [ ] Touch targets ≥ 44px × 44px
- [ ] No horizontal scroll on breakpoint < 768px
- [ ] Bottom sheet for quick actions (WhatsApp, Call)
- [ ] Works on iOS Safari and Android Chrome

**Effort:** 3 points  
**Priority:** P1 (High)

---

## User Flows

### Flow 1: Lead Creation
```
User clicks "Add Lead"
    ↓
Form modal opens
    ↓
User fills: Name, Phone, Email (optional), Notes
    ↓
System validates phone format
    ↓
User clicks Submit
    ↓
System creates lead with auto-generated ID
System adds to "Qualified" stage in default pipeline
System logs activity "Lead created"
    ↓
Success toast shown
Form clears & modal closes
Kanban updates with new card
```

### Flow 2: Lead Follow-up
```
User sees red "Follow-up Due" badge on Kanban card
    ↓
User clicks card → Detail view
    ↓
User scrolls to "Add Activity" form
    ↓
User selects Type = "WhatsApp"
Adds notes: "Asking about test drive"
    ↓
User clicks "Send WhatsApp" button
    ↓
wa.me/{phone} opens in new tab
User sends message in WhatsApp app
    ↓
User returns to CRM tab
Manually adds activity: Type=WhatsApp, Notes recap
    ↓
System updates last_activity_date
Red badge disappears
```

### Flow 3: Deal Closure (Cross-sell Trigger)
```
User moves lead card to "Closed Won" in Automotive pipeline
    ↓
System checks: is_business_owner = true?
    ↓
If YES:
  → Webhook triggers n8n
  → Auto-create lead in Agency pipeline
  → Status: "Cold Lead"
  → Copy: Name, Phone, Email, Address
  → Activity log: "Auto-created from Automotive sale"
    ↓
If NO:
  → Done (no auto-create)
    ↓
Lead stays in Closed Won
Dashboard metrics update
```

### Flow 4: Dashboard View
```
User lands on dashboard
    ↓
System loads:
  • Total Leads count
  • Win Rate (this month)
  • Avg Cycle Time
  • Recent Activities feed (10 latest)
    ↓
User sees two pipeline tabs: Automotive | Agency
    ↓
User clicks Automotive tab
    ↓
System shows Kanban for Automotive stages:
  Qualified | Negosiasi | SPK | Delivery | Closed Won
    ↓
User sees all leads organized by stage
User can drag-drop between stages
```

---

## Technical Stack

### Frontend
- **Framework:** Next.js 14 (App Router) — **LOCKED**
- **Language:** TypeScript strict mode — **LOCKED**
- **Styling:** Tailwind CSS v3 — **LOCKED**
- **Components:** Shadcn/ui (copy to `/components/ui/`, fully customizable) — **LOCKED**
- **State Management:** React hooks + Context API
- **Forms:** React Hook Form + Zod validation — **LOCKED**
- **Kanban:** @dnd-kit/core + @dnd-kit/sortable — **LOCKED**
- **Icons:** Lucide React (stroke 1.5, 16px default)
- **Fonts:** Inter (UI) + Geist Mono (phone/IDR/codes)
- **HTTP Client:** Fetch API (built-in)

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Next.js Server Actions
- **Database:** Supabase (PostgreSQL)
- **ORM:** Supabase JS client (for queries)
- **Auth:** Supabase Auth (Email + Magic Link)
- **Real-time:** Supabase Realtime (subscriptions)

### Database
- **Provider:** Supabase (managed PostgreSQL)
- **Free Tier:** 500MB storage, 2 concurrent connections
- **Backup:** Daily automatic snapshot
- **Row-Level Security (RLS):** Enabled for data privacy

### DevOps & Deployment
- **Hosting:** Vercel (Frontend)
- **CI/CD:** GitHub → Vercel (auto-deploy on push)
- **Environment Management:** .env.local (development), .env.production (production)
- **Monitoring:** Sentry (optional, free tier)
- **Uptime:** UptimeRobot (free, 5-minute checks)
- **Version Control:** GitHub (public or private)

### Automation (Phase 2)
- **Workflow Engine:** n8n (self-hosted or cloud)
- **Trigger:** Webhook from CRM (Closed Won status change)
- **Actions:** Create lead in Agency pipeline, send email, etc.

### External Integrations
- **WhatsApp:** wa.me/{phone} (web.whatsapp.com)
- **Email:** Resend or SendGrid (Phase 2)
- **Domain:** Custom domain via Vercel (optional)

---

## Success Metrics

### Adoption Metrics
| Metric | Target | Measurement |
|--------|--------|-------------|
| MVP Launch | Week 6 | Go-live date |
| Data Migration | 100% | All existing leads in CRM |
| User Adoption | 100% (solo) | Daily active usage |
| Data Accuracy | 100% | No duplicate/invalid records |

### Business Metrics
| Metric | Current | Target (3 months) |
|--------|---------|------------------|
| Follow-up Velocity | Manual (slow) | < 24 hours avg |
| Win Rate | Unknown | Track & improve 10% |
| Cross-sell Rate | 0% | 5+ deals/month (Phase 2) |
| Cycle Time | Unmeasured | Establish baseline |
| Lead Loss Rate | High | Reduce by 50% |

### Technical Metrics
| Metric | Target |
|--------|--------|
| Page Load Time | < 2s (Lighthouse 90+) |
| Uptime | 99% |
| API Response | < 100ms |
| Search Response | < 500ms |
| Error Rate | < 0.1% |

### Quality Metrics
| Metric | Target |
|--------|--------|
| Code Coverage | > 80% (backend) |
| Accessibility (WCAG) | AA level |
| Mobile Usability | 95+ (Google Mobile-Friendly Test) |
| Documentation | 100% (API, deployment, troubleshooting) |

---

## Release Phases

### MVP (Phase 1) - Weeks 1-6
**Goal:** Functional CRM with dual pipelines, zero data fragmentation

**Features:**
- ✅ Lead creation & management
- ✅ Kanban pipeline view (2 pipelines)
- ✅ Activity logging
- ✅ Dashboard (basic metrics)
- ✅ Search & filter
- ✅ WhatsApp integration (link only)
- ✅ Follow-up reminders (SLA alerts)
- ✅ Authentication (email + magic link)
- ✅ Mobile responsive

**Launch:** Week 6

---

### Phase 2 - Weeks 7-12
**Goal:** Team collaboration, automation, advanced features

**Features:**
- ✅ Multi-user support (5-10 team members)
- ✅ User permissions & role management
- ✅ Cross-sell automation (n8n webhook)
- ✅ Email notifications (follow-up reminders)
- ✅ Advanced reporting & analytics
- ✅ Custom fields per pipeline
- ✅ Saved filter views
- ✅ Bulk actions (move multiple leads)

---

### Phase 3 - Months 4-6+
**Goal:** Intelligence, native mobile, enterprise features

**Features:**
- ✅ AI lead scoring (predictive)
- ✅ React Native mobile app
- ✅ BI dashboard (Metabase/Looker)
- ✅ Email campaign automation
- ✅ Integration: Shopify, Accounting software
- ✅ Data export (Excel, PDF)
- ✅ Multilingual support (ID + EN)

---

## Constraints & Assumptions

### Constraints

| Type | Constraint |
|------|-----------|
| **Time** | 4-6 weeks for MVP (solo development) |
| **Budget** | Rp 0-500,000/month (free tiers preferred) |
| **Resource** | 1 developer (Bastian) + 15-20 hours/week |
| **Infrastructure** | Supabase Free Tier (500MB, 2 concurrent connections) |
| **Mobile** | Responsive web (native app Phase 3) |
| **Team Size** | 1 user for MVP, 5-10 for Phase 2 |
| **Database** | PostgreSQL via Supabase (no flexibility) |

### Assumptions

| Assumption | Impact |
|-----------|--------|
| **Bastian available 15-20 hrs/week** | If < 10 hrs, MVP extends to 8-10 weeks |
| **No external API dependencies for MVP** | Faster development, no 3rd party latency |
| **Phone numbers are unique key** | Prevents duplicate entries |
| **Lead data is not highly sensitive** | RLS sufficient; no encryption beyond TLS |
| **n8n available Phase 2** | Cross-sell automation deferred if unavailable |
| **Domain optional for MVP** | Can use Vercel default domain |
| **Testing manual (MVP)** | No automated testing framework for MVP |
| **No offline support needed (MVP)** | Users always online when using CRM |

---

## Glossary

| Term | Definition |
|------|-----------|
| **Lead** | Prospek / potential customer |
| **Deal** | Lead + opportunity value + stage |
| **Pipeline** | Sales channel (Otomotif or Agensi) |
| **Stage** | Step in sales process (Qualified, Negosiasi, etc.) |
| **Win Rate** | % of leads that become Closed Won |
| **Cycle Time** | Avg days from lead creation to Closed Won |
| **SLA** | Service Level Agreement (follow-up deadline) |
| **Cross-sell** | Selling additional service to existing customer |
| **RLS** | Row-Level Security (database-level auth) |
| **Webhook** | HTTP callback for event triggers |

---

## Approval Sign-off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| **Product Owner** | Bastian | ________________ | __ / __ / ____ |
| **Tech Lead** | Bastian | ________________ | __ / __ / ____ |

---

**Document Version History**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | June 2026 | Bastian | Initial PRD from elaboration |
| 1.1 | TBD | Bastian | After DATABASE_DOCUMENTATION review |

---

**END OF PRD**
