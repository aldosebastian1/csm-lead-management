# NexLead CRM - Omni-Pipeline Management System

NexLead is a unified customer relationship management (CRM) system designed to manage multiple sales pipelines (Automotive and Agency) in a single centralized database. It is built with a modern tech stack focusing on performance, responsive design, and intuitive user experience.

## 🚀 Features

- **Multi-Pipeline Kanban Board:** Drag-and-drop management for both Automotive and Web Agency deals.
- **Unified Contact Database:** A single source of truth for all leads and prospects with flexible metadata.
- **Activity & SLA Tracking:** Log calls, meetings, WhatsApp chats, and monitor Follow-up Service Level Agreements (SLAs).
- **Automated Cross-Selling:** Easily identify business owners across pipelines for potential cross-selling.
- **Secure Authentication:** Email & Password authentication powered by Supabase Auth with strict Row Level Security (RLS).
- **Fully Responsive:** Optimized UI for Desktop and Mobile with modern Bottom Navigation for field sales agents.

## 📚 Documentation

The project is thoroughly documented. Please refer to the following guides for detailed information:

1. **[PRD (Product Requirements Document)](./docs/architecture/PRD.md):** Project vision, requirements, user stories, and acceptance criteria.
2. **[Architecture Document](./docs/architecture/ARCHITECTURE.md):** System design, data flow, component hierarchy, and technology stack.
3. **[Database Documentation](./docs/database/DATABASE_DOCUMENTATION.md):** Table schemas, relationships, RLS policies, and JSONB queries.
4. **[Deployment Guide](./docs/architecture/DEPLOYMENT.md):** Instructions for setting up Supabase, Vercel, and local development.

## 🛠️ Technology Stack

- **Frontend:** Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend:** Next.js Server Actions, Supabase (PostgreSQL)
- **Authentication:** Supabase Auth (Email/Password)
- **Drag & Drop:** `@dnd-kit`

## ⚙️ Quick Start

1. Clone the repository
2. Duplicate `.env.local.example` to `.env.local` and add your Supabase credentials.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
