# 🚀 DEPLOYMENT Guide
## NexLead - Setup & Deployment Instructions

**Version:** 1.0  
**Last Updated:** June 2026  
**Status:** Ready for Implementation  

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Supabase Setup](#supabase-setup)
4. [Vercel Setup](#vercel-setup)
5. [Environment Variables](#environment-variables)
6. [Database Schema Deployment](#database-schema-deployment)
7. [First Deploy](#first-deploy)
8. [CI/CD Pipeline](#cicd-pipeline)
9. [Monitoring & Maintenance](#monitoring--maintenance)
10. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you start, ensure you have:

### Required Tools
- [ ] **Node.js** 18.17+ installed ([nodejs.org](https://nodejs.org))
- [ ] **npm** or **yarn** (comes with Node.js)
- [ ] **Git** installed ([git-scm.com](https://git-scm.com))
- [ ] **GitHub account** (free at [github.com](https://github.com))
- [ ] **Supabase account** (free at [supabase.com](https://supabase.com))
- [ ] **Vercel account** (free at [vercel.com](https://vercel.com))
- [ ] A code editor (VS Code recommended)

### System Requirements
- **OS:** macOS, Windows (WSL2), or Linux
- **RAM:** 4GB minimum
- **Disk:** 2GB for project + dependencies
- **Internet:** Stable connection (for package downloads)

### Knowledge Requirements
- Basic command-line usage
- Git fundamentals (clone, commit, push)
- REST API concepts (optional but helpful)

---

## Local Development Setup

### Step 1: Create GitHub Repository

```bash
# Option A: Create on GitHub.com first, then clone
git clone https://github.com/YOUR_USERNAME/crm-omni-pipeline.git
cd crm-omni-pipeline

# Option B: Initialize locally, push later
mkdir crm-omni-pipeline
cd crm-omni-pipeline
git init
```

### Step 2: Initialize Next.js Project

```bash
# Create Next.js app with TypeScript + Tailwind
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --app \
  --eslint \
  --no-src-dir \
  --no-git \
  --import-alias '@/*'
```

**Selections to make:**
```
Would you like to use ESLint? → Yes
Would you like to use Tailwind CSS? → Yes
Would you like to use `src/` directory? → No
Would you like to customize the import alias? → No
```

### Step 3: Install Additional Dependencies

```bash
npm install \
  @supabase/supabase-js \
  @supabase/auth-helpers-nextjs \
  @hookform/resolvers \
  react-hook-form \
  zod \
  react-beautiful-dnd \
  recharts \
  @radix-ui/react-dialog \
  @radix-ui/react-dropdown-menu \
  @radix-ui/react-label \
  clsx \
  class-variance-authority \
  lucide-react

# Install TypeScript types for react-beautiful-dnd
npm install -D @types/react-beautiful-dnd
```

### Step 4: Project Structure

Create this folder structure:

```
crm-omni-pipeline/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── callback/
│   │       └── route.ts
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── pipeline/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   └── leads/
│   │       ├── page.tsx
│   │       └── [id]/
│   │           └── page.tsx
│   ├── api/
│   │   └── webhooks/
│   │       └── route.ts
│   ├── layout.tsx
│   ├── globals.css
│   └── favicon.ico
├── app/actions/
│   ├── contacts.ts
│   ├── deals.ts
│   ├── activities.ts
│   └── dashboard.ts
├── lib/
│   ├── supabase.ts
│   ├── auth.ts
│   ├── validations/
│   │   ├── contact.ts
│   │   └── deal.ts
│   └── utils/
│       └── cn.ts
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── modal.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   ├── dashboard/
│   │   ├── MetricsCards.tsx
│   │   ├── KanbanBoard.tsx
│   │   └── ActivityFeed.tsx
│   └── forms/
│       ├── LeadForm.tsx
│       └── ActivityForm.tsx
├── types/
│   └── database.ts
├── public/
│   └── favicon.ico
├── .env.local (create manually)
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── README.md
```

### Step 5: Verify Installation

```bash
# Start dev server
npm run dev

# Navigate to http://localhost:3000
# Should see "Welcome to Next.js" page

# Stop server (Ctrl+C)
```

---

## Supabase Setup

### Step 1: Create Supabase Project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Sign in with GitHub (or email)
3. Click **"New project"**

**Project Settings:**
- **Name:** crm-omni-pipeline
- **Database Password:** Generate strong password (copy somewhere safe)
- **Region:** Choose closest to Indonesia (Singapore or Mumbai recommended)

### Step 2: Wait for Project Creation

Takes 2-5 minutes. You'll see:
```
✓ API URL: https://xxxxxxxxxx.supabase.co
✓ Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
✓ Service Role Key: (for server-side only)
```

**Save these credentials in a safe place!**

### Step 3: Enable Row-Level Security (RLS)

Go to **Authentication > RLS** in Supabase dashboard:

1. Click **"Enable RLS"** for all tables (we'll do this after schema creation)

### Step 4: Configure Email & Password Auth

Go to **Authentication > Providers**:

1. Click **Email**
2. Enable **"Enable Email Provider"** → ON
3. Enable **"Confirm email"** → OFF (unless you want strict email verification)
4. Save

Go to **Authentication > URL Configuration**:

1. **Site URL:** Add your domain (later)
   - Local: `http://localhost:3000`
   - Staging: `https://staging.crm-omni.vercel.app` (after deploy)
   - Production: `https://crm-omni.vercel.app`

2. **Redirect URLs:** Add callback URLs
   ```
   http://localhost:3000/auth/callback
   https://crm-omni.vercel.app/auth/callback
   ```

---

## Environment Variables

### Step 1: Create `.env.local`

In project root, create `.env.local`:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Server-side only (never expose to frontend)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional: Sentry (Phase 2)
NEXT_PUBLIC_SENTRY_DSN=

# Optional: Analytics (Phase 2)
NEXT_PUBLIC_GA_ID=
```

### Step 2: Update `.env.example`

Create `.env.example` (template for team):

```bash
# Public (safe to expose)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Secret (never commit)
SUPABASE_SERVICE_ROLE_KEY=
```

### Step 3: Verify `.gitignore`

Ensure `.gitignore` includes:

```
# Environment variables
.env
.env.local
.env.*.local
.env.production.local

# Dependencies
node_modules/
.pnp
.pnp.js

# Next.js
.next/
out/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
```

---

## Database Schema Deployment

### Step 1: Prepare SQL Script

Create `database/schema.sql` (or review DATABASE_DOCUMENTATION.md):

```sql
-- Create tables (see DATABASE_DOCUMENTATION.md for full schema)

-- Drop existing tables (if re-deploying)
DROP TABLE IF EXISTS activities CASCADE;
DROP TABLE IF EXISTS deals CASCADE;
DROP TABLE IF EXISTS stages CASCADE;
DROP TABLE IF EXISTS pipelines CASCADE;
DROP TABLE IF EXISTS contacts CASCADE;

-- Create contacts table
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  address TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  is_business_owner BOOLEAN DEFAULT FALSE,
  is_deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT valid_phone CHECK (phone ~ '^\+?[0-9]{10,15}$'),
  UNIQUE(user_id, phone)
);

-- Continue with pipelines, stages, deals, activities tables...
-- (See DATABASE_DOCUMENTATION.md for complete schema)

-- Create indexes
CREATE INDEX idx_contacts_user_id ON contacts(user_id);
CREATE INDEX idx_contacts_phone ON contacts(phone);
-- ... more indexes

-- Enable Row-Level Security
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY contacts_user_access ON contacts
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ... more RLS policies
```

### Step 2: Execute Schema in Supabase

In Supabase dashboard:

1. Go to **SQL Editor**
2. Click **"New Query"**
3. Paste full SQL script
4. Click **"Run"**
5. Verify: No errors, tables created

### Step 3: Verify Tables

In **Table Editor**, you should see:
- [ ] contacts
- [ ] pipelines
- [ ] stages
- [ ] deals
- [ ] activities

### Step 4: Seed Initial Data (Optional)

```sql
-- Insert default pipelines for user
INSERT INTO pipelines (user_id, name, sla_days) VALUES
  (auth.uid(), 'Otomotif', 5),
  (auth.uid(), 'Agensi', 7);

-- Get pipeline IDs and insert stages...
-- (See DATABASE_DOCUMENTATION.md for seed script)
```

---

## First Deploy

### Step 1: Create Vercel Project

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **"Add New"** → **"Project"**
3. **Import Git Repository:**
   - Click **"Continue with GitHub"**
   - Authorize Vercel
   - Select your `crm-omni-pipeline` repository
   - Click **"Import"**

### Step 2: Configure Environment Variables

In Vercel project settings:

1. Go to **Settings** → **Environment Variables**
2. Add all variables from `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL = https://xxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3. Click **"Save"**

### Step 3: Deploy

Vercel auto-deploys when you push to `main` branch.

**First deploy:**
```bash
# Commit changes
git add .
git commit -m "Initial CRM setup"

# Push to GitHub
git push origin main

# Vercel auto-triggers deployment
# Check progress at vercel.com/dashboard
```

**Deployment Status:**
- Building... (2-3 minutes)
- ✓ Deployed! Get URL: `https://crm-omni-pipeline.vercel.app`

### Step 4: Configure Supabase Redirect URLs

Update **Authentication > URL Configuration** in Supabase:

Add Vercel production URL:
```
https://crm-omni-pipeline.vercel.app/auth/callback
```

### Step 5: Test Deployment

1. Visit `https://crm-omni-pipeline.vercel.app`
2. You should see the login page
3. Enter email and password (that you created via Supabase Auth dashboard)
4. Click login → Should redirect to dashboard

---

## CI/CD Pipeline

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main, develop]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@v4
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          production: ${{ github.ref == 'refs/heads/main' }}
```

Get tokens from Vercel dashboard:
1. Settings → Tokens
2. Create access token
3. Add to GitHub Secrets

### Vercel Preview Deployments

Vercel auto-creates preview URLs for all pull requests:

```
PR #1 → https://crm-omni-pipeline-pr-1.vercel.app
PR #2 → https://crm-omni-pipeline-pr-2.vercel.app
```

---

## Monitoring & Maintenance

### Daily Checks

```bash
# Check Vercel deployment logs
# Dashboard → [Project] → Deployments → Click latest

# Check Supabase database status
# Dashboard → Database → Logs

# Monitor error logs
# Sentry dashboard (Phase 2)
```

### Weekly Maintenance

```bash
# Update dependencies
npm update

# Check for security vulnerabilities
npm audit

# Run tests
npm test  # (when available)

# Backup database manually (optional)
# Supabase → Backups → Create backup
```

### Monthly Tasks

```bash
# Review Supabase usage
# Dashboard → Usage → Storage, compute, etc.

# Check Vercel bandwidth
# Vercel → Analytics

# Update documentation
# Update CHANGELOG.md

# Clean up unused branches
git branch -D feature/old-feature
```

---

## Troubleshooting

### Issue: "NEXT_PUBLIC_SUPABASE_URL not found"

**Cause:** Environment variables not set

**Solution:**
```bash
# Check .env.local exists
ls -la .env.local

# Verify content
cat .env.local

# Restart dev server
npm run dev
```

### Issue: "Invalid Login Credentials"

**Cause:** Email or password incorrect, or user not created in Supabase.

**Solution:**
1. Go to Supabase → Authentication → Users
2. Verify the user exists.
3. If password forgotten, you can reset it via the Supabase dashboard (or implement a forgot password flow).

### Issue: "Row Level Security policy missing"

**Cause:** RLS not enabled or policy not created

**Solution:**
```sql
-- Enable RLS
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Create policy
CREATE POLICY contacts_user_access ON contacts
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

### Issue: "Vercel deployment fails"

**Cause:** Missing environment variables

**Solution:**
1. Check Vercel → Settings → Environment Variables
2. Verify `NEXT_PUBLIC_SUPABASE_*` and `SUPABASE_SERVICE_ROLE_KEY`
3. Redeploy after adding variables

### Issue: "Database connection timeout"

**Cause:** Supabase connection limit (free tier = 2 concurrent)

**Solution:**
- **MVP:** Use free tier (sufficient)
- **Phase 2:** Upgrade Supabase plan
- **Phase 3:** Add connection pooling (PgBouncer)

---

## Deployment Checklist

Before going live:

```
PRE-DEPLOYMENT
☐ All tests pass (npm test)
☐ No console errors (npm run dev)
☐ .env.local has correct values
☐ Git history clean (no secrets committed)
☐ Database schema fully created
☐ RLS policies enabled
☐ Auth redirect URLs configured

VERCEL SETUP
☐ Project imported from GitHub
☐ Environment variables set
☐ Build succeeds (Vercel dashboard)
☐ No deployment warnings

SUPABASE SETUP
☐ Project created
☐ Tables created with schema.sql
☐ RLS enabled on all tables
☐ Email auth configured
☐ Redirect URLs added
☐ Backup enabled (automatic)

TESTING
☐ Can sign up/login with Email & Password
☐ Can create lead
☐ Can view Kanban board
☐ Can edit lead
☐ Mobile responsive works
☐ No 404 errors
☐ No database errors

GO-LIVE
☐ Announce launch (internal)
☐ Invite first users
☐ Monitor error logs (first week)
☐ Collect user feedback
```

---

## Rollback Procedure

If deployment breaks production:

### Quick Rollback

```bash
# Option 1: Revert last commit
git revert HEAD
git push origin main
# Vercel auto-redeploys previous version

# Option 2: Vercel dashboard
# Deployments → Click previous stable version → Promote to Production
```

### Database Rollback

If schema migration causes issues:

```bash
# Restore from Supabase backup
# Supabase → Backups → Select backup → Restore

# Or restore from branch (if soft delete used)
UPDATE contacts SET is_deleted = FALSE 
WHERE is_deleted = TRUE AND deleted_at > NOW() - INTERVAL '24 hours';
```

---

## Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment/vercel)
- [Supabase Getting Started](https://supabase.com/docs/guides/getting-started)
- [Vercel Dashboard](https://vercel.com/dashboard)
- [Supabase Dashboard](https://supabase.com/dashboard)

---

**END OF DEPLOYMENT GUIDE**
