# 🤖 STITCH PROMPTS
## NexLead — Google AI Stitch Screen Generation Prompts

**Product:** NexLead
**Version:** 2.0 (Color & UI Overhaul — Anti-AI-Aesthetic)
**Last Updated:** June 2026
**Status:** Ready for Google AI Stitch ✅

---

## 📌 HOW TO USE

1. Buka Google AI Stitch → New Project: **"NexLead"**
2. **WAJIB PERTAMA:** Paste Design System Reference ke Stitch Design System
3. Generate Screen from Text → paste prompt per screen
4. Jika hasil masih generic/AI-looking, tambahkan override rules di bawah
5. Referensi visual: **Linear, Vercel, Raycast, Stripe Dashboard, GitHub Dark**

---

## 🎨 DESIGN SYSTEM REFERENCE
> Paste seluruh blok ini ke Stitch Design System PERTAMA sebelum generate screen apapun.

```
DESIGN SYSTEM — NexLead v2.0

PRODUCT: NexLead CRM — Dual Pipeline for Multi-Business Owners
REFERENCE AESTHETIC: Linear · Vercel Dashboard · Raycast · Stripe · NOT: Dribbble templates

CORE PHILOSOPHY:
  Enterprise command center. Zero decoration.
  Depth through brightness only: #000000 → #070707 → #0A0A0A → #141414 → #1C1C1C
  Color used ONLY for meaning: pipeline identity + status signals
  Every element serves a function. Nothing is decorative.

PROHIBITED (enforce strictly):
  NO gradients of any kind
  NO box-shadow with any color
  NO blur or backdrop-filter
  NO glassmorphism or transparency effects
  NO neon glow
  NO colored card backgrounds
  NO rainbow stages
  NO scale() or rotate() animations
  NO orbs, patterns, or decorative backgrounds

BACKGROUNDS (5-level hierarchy):
  #000000  Header bar, absolute root
  #070707  Sidebar (distinct from content without needing a border)
  #0A0A0A  Main content area, page background
  #141414  Cards, modals, dropdowns (barely visible float)
  #1C1C1C  Hover states, selected rows, active backgrounds

BORDERS (near-invisible system):
  #1C1C1C  Card border (faint separation only)
  #2A2A2A  Input border, dropdown border
  #3A3A3A  Input focus (NO glow ring — border color only)
  #E5484D  Error only

TEXT:
  #F5F5F5  Primary — headings, main data
  #A8A8A8  Secondary — labels, sub-data
  #666666  Muted — timestamps, captions
  #404040  Faint — placeholders, disabled (non-interactive)
  #0A0A0A  Inverted — text on primary button

PRIMARY BUTTON (ONE per page maximum):
  bg #F5F5F5, text #0A0A0A, hover bg #E5E5E5
  radius 5px, h 32px, font 13px 500
  This is the ONLY light element — everything else is dark
  NO colored buttons: no blue, no green, no teal

SECONDARY BUTTON:
  bg transparent, text #A8A8A8, border 1px solid #2A2A2A
  hover: bg #141414, border #3A3A3A, text #F5F5F5

DANGER BUTTON:
  bg transparent, text #E5484D, border 1px solid rgba(229,72,77,0.3)
  hover: bg rgba(229,72,77,0.06)

PIPELINE ACCENT COLORS v2.0 (industry-accurate, NOT generic blue/teal):

  OTOMOTIF (Chery Automotive = Premium/Prestige):
    Accent: #C2955D  (Warm Gold — evokes luxury automotive, showroom)
    Dot: 4px circle #C2955D
    Badge bg: #120D06 (ultra-dark warm, not pure black)
    Badge border: 1px solid rgba(194,149,93,0.30)
    Badge text: #C2955D, font 10px
    Sidebar dot: #C2955D 4px

  AGENSI (Web Agency = Digital/Creative):
    Accent: #8B7CF6  (Soft Violet — evokes digital, creative, modern tech)
    Dot: 4px circle #8B7CF6
    Badge bg: #0E0B18 (ultra-dark violet, not pure black)
    Badge border: 1px solid rgba(139,124,246,0.30)
    Badge text: #8B7CF6, font 10px
    Sidebar dot: #8B7CF6 4px

STATUS:
  Won   (#3DD68C): bg #071A11, border rgba(61,214,140,0.20), text #3DD68C
  Lost  (#525252): bg #141414, border #1C1C1C, text #525252 — neutral/muted
  SLA   (#E5484D): bg #1A0808, border rgba(229,72,77,0.20), text #E5484D, pulse

STAGE BADGES (ALL stages same style — NO rainbow):
  bg #141414, border 1px solid #1C1C1C, text #525252, 10px padding 2px 8px

KANBAN CARDS (exact 4-line spec):
  Container: bg #141414, border 1px solid #1C1C1C, radius 5px, pad 14px 16px, mb 8px
  Line 1: contact.nama 13px 500 #F5F5F5 [+ Briefcase 11px #C2955D right if owner]
  Line 2: unit_model (Otomotif) or project_scope (Agensi) 11px #666666
  Line 3: phone 11px #525252 Geist Mono
  Line 4: pipeline dot 4px + stage badge + deal value right + time far-right (all 10px)
  Hover: bg #1C1C1C border #2A2A2A — NO glow, NO movement
  SLA: border-left 2px solid #E5484D, SLA badge bg #1A0808 text #E5484D 9px

KANBAN COLUMNS: TRANSPARENT background — columns are invisible containers
COLUMN HEADERS: "LEAD MASUK · 12" — 10px #525252 UPPERCASE letter-spacing 0.08em

SIDEBAR:
  bg #070707 (darker than content #0A0A0A — no border needed)
  Active nav: border-left 2px solid #F5F5F5, transparent bg (NOT colored fill)
  Inactive: text #525252

DASHBOARD METRICS: 3 columns, whitespace only, NO border dividers, NO card boxes
  Values: 40px 700 #F5F5F5 — dominant
  Labels: 10px #525252 UPPERCASE

ACTIVITY TIMELINE: plain text list, 3px dots, NO card per item
SECTION LABELS: 10px #525252 UPPERCASE letter-spacing 0.08em — quiet structural markers

PIPELINE STAGES (database-exact, do not change):
  Otomotif (4): "Lead Masuk" → "Negosiasi" → "SPK Terima" → "Closed Won"
  Agensi (4)  : "Cold Lead" → "Discovery Call" → "Proposal" → "Closed Won"

TYPOGRAPHY: Inter (UI) + Geist Mono (phone, IDR, IDs, codes)
BODY TEXT: 13px (not 14px — denser, more data-focused, like Linear/GitHub)
ICONS: Lucide React stroke 1.5, 16px default
```

---

## SCREEN 01 — Login Page

```
Design an ultra-minimal enterprise login page for "NexLead" CRM.
Reference: Vercel login page, Linear auth page, Clerk sign-in — exact aesthetic.
DO NOT make it look like a SaaS marketing page. Pure utility.

REFERENCE VISUAL: Go to vercel.com/login — replicate that level of minimalism
                  but in a completely dark theme.

STRICT PROHIBITIONS:
  NO gradient background (not even subtle)
  NO blur effects
  NO glassmorphism card
  NO decorative lines, shapes, or patterns
  NO glow on the card or input
  Page must be: solid #000000, nothing else behind the card

PAGE: bg #000000 solid. Absolutely nothing decorative.

LOGIN CARD (centered horizontally + vertically):
  width: 360px
  bg: #0A0A0A
  border: 1px solid #1C1C1C (barely visible — just a faint separation from the black bg)
  border-radius: 7px
  padding: 36px
  box-shadow: NONE

CARD CONTENT (top to bottom, single column):

1. WORDMARK:
   "NexLead" — Inter 600, 18px, color #F5F5F5, left-align
   margin-bottom: 4px

2. TAGLINE:
   "Satu Dashboard. Dua Bisnis. Nol Fragmentasi." — 12px, color #525252, left-align
   margin-bottom: 28px

3. HEADING (h2):
   "Masuk ke akun Anda" — 14px 500 #A8A8A8
   margin-bottom: 20px

4. LABEL "EMAIL" — 10px #525252 UPPERCASE letter-spacing 0.08em, block, mb 5px

5. INPUT:
   bg: #070707 (darker than card, shows depth within modal)
   border: 1px solid #2A2A2A
   height: 38px, padding 0 12px, border-radius 5px
   font 13px #F5F5F5, placeholder "nama@perusahaan.com" color #404040
   FOCUS: border-color #3A3A3A — NO colored glow, NO shadow

6. [Kirim Magic Link] PRIMARY BUTTON:
   bg #F5F5F5, text #0A0A0A, full-width, h 38px, radius 5px, 13px 500
   margin-top: 10px
   hover: bg #E5E5E5

7. POST-SEND STATE (mt 16px, inline, no wrapper):
   CheckCircle2 icon 13px #3DD68C + " Link dikirim. Cek inbox." 12px #A8A8A8
   NO card, NO box, just plain inline content

8. FOOTER (mt 28px, border-top 1px solid #1C1C1C, pt 20px):
   "© 2026 NexLead" — 10px #525252, text-align center

FONT: Inter. Page is silence. Card is the only presence.
The #000000 background and #0A0A0A card create depth without any decoration.
```

---

## SCREEN 02 — Dashboard Overview

```
Design a dark-mode CRM dashboard for NexLead.
Reference: Vercel project dashboard + Linear home view.
Data density is important — every element should earn its place.

LAYOUT STRUCTURE:
  Sidebar: 216px wide, bg #070707 (no border-right needed — different brightness)
  Header : 52px, bg #000000, border-bottom 1px solid #1C1C1C
  Content: bg #0A0A0A, padding 32px

━━━ SIDEBAR ━━━
Top (h 52px, flex items-center, px 16px):
  "NexLead" — 13px 600 #F5F5F5

Navigation (px 8px, gap 1px):
  Each item: h 34px, px 12px, radius 5px, flex align-center, gap 8px
  Icon: 16px | Label: 13px

  Dashboard (ACTIVE):
    border-left: 2px solid #F5F5F5
    text: #F5F5F5
    bg: transparent
    padding-left: 10px (compensate for 2px border)

  Otomotif:
    text: #525252, border-left 2px solid transparent
    After label: dot 4px #C2955D (gold) right-align

  Agensi:
    text: #525252, border-left 2px solid transparent
    After label: dot 4px #8B7CF6 (violet) right-align

  Kontak: text #525252
  (hover all: bg #141414, text #A8A8A8)

Bottom (border-top #1C1C1C mt auto, py 12px, px 12px):
  Avatar 26px circle bg #1C1C1C, initials 11px #666666
  "bastian@email.com" 11px #525252 truncated
  LogOut 15px #525252 right-align

━━━ HEADER ━━━
h 52px, bg #000000, border-bottom 1px solid #1C1C1C, px 32px
  Left : "Dashboard" 14px 600 #F5F5F5
  Center: search (bg #141414, border #2A2A2A, radius 5px, h 30px, px 10px)
           Search icon 14px #525252 + "Cari lead..." 12px #525252
  Right : Bell 16px #525252 (7px badge #E5484D) + Avatar 26px #1C1C1C

  SEARCH DROPDOWN (active demo state):
    Below search, bg #141414, border #2A2A2A, radius 5px
    Item (h 44px, px 12px, border-bottom #0A0A0A):
      "Budi Santoso" 13px #F5F5F5 left + dot 4px #C2955D right
      "+62 812-3456-7890" 11px #525252 Geist Mono + "Negosiasi" 10px #525252 right
      hover: bg #1C1C1C
    Footer: "Lihat semua →" 11px #525252 center h 34px

━━━ CONTENT ━━━

① METRICS (3 columns, whitespace only — NO card, NO dividers):
  3 equal columns, each: padding 0 40px, first no left padding
  NO border between columns
  NO card background
  Pure whitespace creates the separation

  Col 1: "247" 40px 700 #F5F5F5 | "TOTAL LEAD" 10px #525252 UPPERCASE mt 6px
          "↑ 12% vs bulan lalu" 12px #3DD68C mt 8px
  Col 2: "34%" | "WIN RATE" | "↑ 8%" #3DD68C
  Col 3: "18"  | "HARI AVG CYCLE" | "↓ 3 hari lebih cepat" #3DD68C

[48px gap — NO border line]

② PIPELINE TABS (flex, gap 24px):
  "Otomotif" ACTIVE: 13px 500 #F5F5F5, border-bottom 1px solid #F5F5F5, pb 4px
  "Agensi"   : 13px #525252
  NO tab container, NO tab background

③ KANBAN PREVIEW (mt 20px, horizontal scroll, scrollbar 3px thumb #2A2A2A):
  4 columns TRANSPARENT, 272px each, gap 12px

  Column header: "LEAD MASUK · 12" — 10px #525252 UPPERCASE, mb 10px

  KANBAN CARD (exact spec):
    bg #141414, border 1px solid #1C1C1C, radius 5px, pad 14px 16px, mb 8px
    LINE 1: "Budi Santoso" 13px 500 #F5F5F5 + Briefcase 11px #C2955D right
    LINE 2: "Tiggo 7 Pro" 11px #666666
    LINE 3: "+62 812-3456-7890" 11px #525252 Geist Mono
    [8px gap]
    LINE 4: dot 4px #C2955D + stage badge (bg #141414 border #1C1C1C text #525252 10px pill)
             + "Rp 350jt" 10px #525252 Geist Mono right + "2j" 10px #525252 far-right

  ONE SLA card demo:
    border-left: 2px solid #E5484D (not 1px)
    SLA badge row 4: bg #1A0808 text #E5484D 9px pill pulse
    time: #E5484D

  "CLOSED WON · 9" column: dot 4px #3DD68C after count number

[48px gap]

④ PIPELINE STATS:
  "PIPELINE" 10px #525252 UPPERCASE letter-spacing 0.08em
  2 columns equal, NO border divider between — just gap 40px

  LEFT (Otomotif):
    dot 4px #C2955D + "Otomotif" 11px #666666, mb 14px
    Rows (h 28px, gap 2px):
      "Lead Masuk" 11px #525252 | "12" 11px #F5F5F5 right
      bar: h 3px, track #1C1C1C, fill #C2955D width proportional
      "Negosiasi"   | 8  | bar 60%
      "SPK Terima"  | 5  | bar 35%
      "Closed Won"  | 9  | bar fill #3DD68C (semantic override)

  RIGHT (Agensi): same format, fill #8B7CF6

[48px gap]

⑤ RECENT ACTIVITY (plain list — NO card per item):
  "AKTIVITAS" 10px #525252 UPPERCASE letter-spacing 0.08em
  Items (h 36px, border-bottom #141414):
    dot 3px [type-color] | name 13px #F5F5F5 | stage badge | time 10px #525252 right

Font: Inter + Geist Mono. NO glow, NO gradient, NO blur. Pure data.
```

---

## SCREEN 03 — Kanban Board (Otomotif Pipeline)

```
Design a full-width kanban board for NexLead — Otomotif Chery pipeline.
Reference: Linear's issue board — dense, minimal, professional.
No decoration. The data IS the design.

LAYOUT: Sidebar collapsed (52px icons only) | Header 52px | Board full-width

HEADER (bg #000000, border-bottom #1C1C1C, px 32px, h 52px):
  Breadcrumb: "Dashboard" 12px #525252 › "Otomotif" 12px #A8A8A8
  Right: [Filter ▼] secondary 11px border #2A2A2A h 30px radius 5px
         [+ Tambah Lead] PRIMARY bg #F5F5F5 text #0A0A0A 13px h 30px radius 5px

PAGE TITLE (px 32px, pt 20px pb 16px):
  "Pipeline Otomotif" 20px 600 #F5F5F5
  "4 stage · 34 lead aktif" 12px #525252 mt 4px

BOARD (bg #0A0A0A, px 32px, horizontal scroll):
  4 COLUMNS, ALL TRANSPARENT, 272px each, gap 12px
  Scrollbar: 3px thumb #2A2A2A

  COLUMN HEADERS (mb 10px):
    "LEAD MASUK · 12"   10px #525252 UPPERCASE letter-spacing 0.08em
    "NEGOSIASI · 8"     same
    "SPK TERIMA · 5"    same
    "CLOSED WON · 9"    same + dot 4px #3DD68C after "9"
    ALL SAME STYLE — no accent color per column

  ━━━ 5 CARD STATES TO SHOW ━━━

  CARD A — Normal (Lead Masuk column):
    bg #141414, border 1px solid #1C1C1C, radius 5px, pad 14px 16px, mb 8px
    GripVertical 13px #2A2A2A opacity 0 (shows on hover)
    LINE 1: "Andi Firmansyah" 13px 500 #F5F5F5 (no briefcase — bukan owner)
    LINE 2: "Tiggo 7 Pro" 11px #666666
    LINE 3: "+62 813-1111-2222" 11px #525252 Geist Mono
    [8px gap]
    LINE 4: dot 4px #C2955D (gold) + "Lead Masuk" (bg #141414 border #1C1C1C text #525252 10px pill)
             + "—" 10px #2A2A2A right (no value) + "baru" 10px #525252 far-right

  CARD B — Business Owner + Value (Negosiasi column):
    LINE 1: "Budi Santoso" 13px 500 #F5F5F5 + Briefcase 11px #C2955D right-align
    LINE 2: "Tiggo 8 Pro" 11px #666666
    LINE 3: "+62 812-3456-7890" 11px #525252 Geist Mono
    LINE 4: dot 4px #C2955D + "Negosiasi" badge + "Rp 350jt" 10px #525252 Geist Mono + "2j"

  CARD C — SLA BREACH (Lead Masuk column):
    border-left: 2px solid #E5484D (overrides 1px default)
    LINE 1: "Candra Wijaya" + Briefcase #C2955D right
    LINE 2: "Omoda 5" #666666
    LINE 3: "+62 811-5555-6666" Geist Mono
    LINE 4: dot #C2955D + badge + value + SLA badge (bg #1A0808 text #E5484D 9px pulse)
             + "5h lalu" 10px #E5484D

  CARD D — HOVERING:
    bg #1C1C1C, border #2A2A2A
    GripVertical visible #525252
    NO translateY, NO glow, NO scale

  CARD E — DRAGGING:
    bg #1C1C1C, border #3A3A3A, opacity 0.92
    NO rotation, NO glow

  SPK TERIMA column — show SPK in LINE 2:
    LINE 2: "Tiggo 7 Pro" + "  ·  SPK-2026-041" 10px #404040 Geist Mono inline

  CLOSED WON column:
    Cards: name #525252 (dimmed — completed)
    Won badge: bg #071A11, text #3DD68C, border rgba(61,214,140,0.20), 10px
    Value: "Rp 380jt" 10px #3DD68C Geist Mono (semantic success)

  Add ghost (column bottom):
    "+ Tambah" 11px #2A2A2A, hover #525252 — NO dashed box

Font: Inter + Geist Mono. Pipeline identifier = Warm Gold #C2955D ONLY.
Columns must be 100% transparent. Data creates the visual structure.
```

---

## SCREEN 04 — Lead Detail Side Panel

```
Design a lead detail side panel for NexLead that slides in from the right.
This panel is NOT a floating card — it's integrated into the layout.
Reference: Linear's issue detail panel — structured, dense, no decoration.

LAYOUT:
  Left ~55%: Kanban board dimmed — overlay rgba(0,0,0,0.70) solid — NO blur
  Right 440px: Detail panel — NOT floating

PANEL:
  bg #0A0A0A (same as main content — integrated, not floating)
  border-left: 1px solid #1C1C1C
  height: 100vh, overflow-y auto
  scrollbar: 3px thumb #2A2A2A
  padding: 0 (sections have their own padding)

━━━ HEADER SECTION (px 28px, pt 20px, pb 20px, border-bottom #1C1C1C) ━━━

[X] close: ChevronRight 16px #525252, absolute right 20px top 20px, hover #A8A8A8

Contact identity:
  "Budi Santoso" — 16px 600 #F5F5F5
  "PT. Maju Jaya Trading" — 12px #525252 mt 2px (contacts.business_name)

Badges row (mt 10px, gap 6px, flex-wrap):
  Otomotif badge: bg #120D06, border rgba(194,149,93,0.30), text #C2955D, 10px pill
  Stage badge: bg #141414, border #1C1C1C, text #525252, 10px pill "Negosiasi"
  SLA badge (if breached): bg #1A0808, border rgba(229,72,77,0.20), text #E5484D 9px pulse

Cross-sell row (mt 6px):
  Briefcase 10px #C2955D + "Pemilik bisnis · kandidat cross-sell Agensi" 10px #C2955D

━━━ ACTION ROW (px 28px, py 16px, border-bottom #1C1C1C) ━━━
flex-wrap, gap 6px:
  [💬 WA]    bg #25D366, text #EDEDED, h 30px, radius 5px, 12px
  [📞 Call]  secondary, h 30px, 12px
  [✉ Email]  secondary same
  [✏ Edit]   secondary same
  [❌ Tutup] danger: border rgba(229,72,77,0.3) text #E5484D h 30px 12px

CLOSED LOST CONFIRM (inline, below actions, slide-in on click):
  bg #141414, border #2A2A2A, radius 5px, pad 10px 12px, mt 8px
  "Tandai sebagai Kalah?" 12px #A8A8A8
  Input "Alasan (opsional)" h 30px bg #070707 border #2A2A2A radius 5px 12px
  [Kalah] danger sm + [Batal] ghost sm — right-aligned gap 6px

━━━ CONTACT INFO (px 28px, py 20px, border-bottom #1C1C1C) ━━━
"KONTAK" 10px #525252 UPPERCASE letter-spacing 0.08em mb 14px

Data rows (h 32px flex space-between align-center):
  Label 11px #525252 | Value 12px right-align
  "Nama"    | "Budi Santoso" #F5F5F5
  "Bisnis"  | "PT. Maju Jaya Trading" #A8A8A8
  "WA"      | "+62 812-3456-7890" #C2955D Geist Mono (clickable — golden = action)
  "Email"   | "budi@email.com" #8B7CF6 (or "—" #2A2A2A if empty — violet = digital)
  "Alamat"  | "Jl. Sudirman No. 45" #666666
  "Owner"   | CheckCircle2 12px #3DD68C + "Ya" #3DD68C 12px

━━━ DEAL INFO (px 28px, py 20px, border-bottom #1C1C1C) ━━━
"DEAL" 10px #525252 UPPERCASE mb 14px

Data rows:
  "Stage"   | select (bg #070707 border #2A2A2A h 32px radius 5px text #F5F5F5 12px)
              showing: "Negosiasi" (stage badge inside select)
  "Model"   | "Tiggo 7 Pro" #A8A8A8 12px
  "Nilai"   | "Rp 350.000.000" #F5F5F5 12px Geist Mono
  "Target"  | "30 Jun 2026" #666666 12px
  "No SPK"  | "—" #2A2A2A (or code if exists)

━━━ LOG AKTIVITAS (px 28px, py 20px, border-bottom #1C1C1C) ━━━
"LOG" 10px #525252 UPPERCASE mb 14px

TYPE TABS (flex, gap 16px, mb 14px):
  [📞 Call] [💬 WA] [✉ Email] [📱 SMS] [🤝 Meet] [📝 Note]
  "WA" ACTIVE: border-bottom 1px solid #F5F5F5, text #F5F5F5, 12px
  Others: #525252 12px

SUBJECT input: label "SUBJEK" 10px #525252 UPPERCASE, input h 32px bg #070707 border #2A2A2A 12px
OUTBOUND: [📤 Kami] [📥 Lead] segment (h 30px, active bg #1C1C1C border #3A3A3A text #F5F5F5)
NOTES: textarea min-h 64px bg #070707 border #2A2A2A text #F5F5F5 12px
[Simpan] PRIMARY: bg #F5F5F5 text #0A0A0A h 28px 12px right-aligned

━━━ RIWAYAT AKTIVITAS (px 28px, py 20px) ━━━
"RIWAYAT" 10px #525252 UPPERCASE mb 14px

Plain list, gap 18px, NO card wrapper:

Item 1:
  Row 1: dot 3px #3DD68C · "WHATSAPP" 9px #525252 UPPERCASE · "📤" 10px #404040 · "3j" 10px #525252 right
  Row 2: "Kirim brosur harga Tiggo 7 Pro" 12px #A8A8A8
  Row 3: "Tertarik, minta jadwal test drive." 12px #525252 line-height 1.5

Item 2:
  Row 1: dot 3px #C2955D · "CALL · 15MNT" 9px #525252 UPPERCASE · "📤" · "Kemarin"
  Row 2: "Follow-up setelah kirim brosur" 12px #A8A8A8
  Row 3: "Diskusi harga, tertarik versi Luxury." 12px #525252

Item 3:
  Row 1: dot 3px #2A2A2A · "NOTE" 9px #525252 · · "5h lalu"
  Row 2: "Catatan awal" 12px #A8A8A8
  Row 3: "Lead dari referral Andi. Budget ~350jt." 12px #525252

Font: Inter + Geist Mono. Panel integrates into page, not floating over it.
```

---

## SCREEN 05 — Add Lead Modal (Contact + Deal)

```
Design an add lead modal for NexLead.
Simultaneously creates a contacts record AND a deals record.
Reference: Linear's create issue dialog — clean, focused, structured.

BACKDROP: rgba(0,0,0,0.88) solid — NO blur whatsoever

MODAL (540px wide):
  bg #141414, border 1px solid #2A2A2A, radius 7px
  padding 24px 28px, max-height 90vh, overflow-y auto
  scrollbar 3px thumb #2A2A2A
  NO shadow

HEADER:
  "Tambah Lead Baru" — 14px 600 #F5F5F5
  "Prospek masuk ke stage pertama Kanban pipeline yang dipilih." — 12px #525252 mt 3px
  [X] close: 15px #525252 absolute top-right, hover #A8A8A8
  border-top 1px solid #1C1C1C mt 16px

INPUT SYSTEM:
  All inputs: bg #070707 (darker than modal #141414 — creates inset depth)
  border: 1px solid #2A2A2A, radius 5px, h 34px, px 12px, text #F5F5F5 13px
  placeholder: #404040
  Focus: border #3A3A3A (color shift only, NO glow)
  Labels: 10px #525252 UPPERCASE letter-spacing 0.08em, block mb 5px

━━━ A — KONTAK ━━━
Section marker: "KONTAK" 9px #404040 UPPERCASE letter-spacing 0.1em mb 12px

Row 1 (full): "NAMA LENGKAP *" | input "Masukkan nama lengkap"

Row 2 (two-col gap 10px):
  Left: "NOMOR WHATSAPP *"
    prefix chip "+62" (bg #1C1C1C text #666666 border-right #2A2A2A pd 0 10px)
    + number field, together h 34px border #2A2A2A radius 5px
    ERROR: border #E5484D, "Format tidak valid" 10px #E5484D mt 4px
  Right: "EMAIL" + "OPSIONAL" tag (8px #404040 border #1C1C1C pill ml-6px)
    Input normal

Row 3 (two-col gap 10px):
  Left: "ALAMAT" + "OPSIONAL" | textarea 2 rows (h 64px)
  Right: "NAMA BISNIS" + "OPSIONAL" | input "PT. Nama Perusahaan"
         sub-hint: "Untuk klien B2B" 10px #404040

Row 4: "BUSINESS OWNER?"
  "Apakah prospek pemilik usaha?" 12px #666666
  Toggle OFF: track #1C1C1C w 36px h 20px radius full, thumb #2A2A2A 14px circle
  "Tidak / bukan pemilik" 12px #525252
  hint: "Jika Ya → kandidat cross-sell Agensi" 10px #404040 mt 3px

separator: border-top #1C1C1C my 16px

━━━ B — DETAIL DEAL ━━━
Section marker: "DETAIL DEAL" 9px #404040 UPPERCASE mb 12px

Row 5 (two-col):
  Left: "PIPELINE *" select bg #070707 border #2A2A2A h 34px radius 5px
        Showing: dot 4px #C2955D inline + "Otomotif" text #F5F5F5 13px
  Right: "STAGE AWAL" read-only
        bg #070707, border 1px dashed #1C1C1C, text "Lead Masuk" #525252, cursor default

Row 6 — CONDITIONAL (Pipeline = Otomotif):
  "MODEL KENDARAAN" + "OPSIONAL" | input "Tiggo 7 Pro, Omoda 5..."
  hint: 10px #404040 "deals.metadata.unit_model"

Row 7 (two-col):
  Left: "NILAI" + "OPSIONAL"
    prefix "Rp" (bg #1C1C1C text #666666 pd 0 8px border-right #2A2A2A) + number input
  Right: "TARGET TUTUP" + "OPSIONAL"
    date input, CalendarDays 14px #525252 right inside

Row 8: "CATATAN" + "OPSIONAL" | textarea 3 rows (min-h 80px)

FOOTER (border-top #1C1C1C mt 20px pt 16px):
  Right-aligned, gap 8px:
  [Batal] secondary border #2A2A2A text #525252 h 32px 13px
  [Simpan Lead →] PRIMARY bg #F5F5F5 text #0A0A0A h 32px 13px min-w 120px
    DISABLED: opacity 0.2
    LOADING: Loader2 spin + "Menyimpan..."

SUCCESS TOAST (top-right, after save):
  bg #141414, border #2A2A2A, radius 5px, pad 10px 14px
  CheckCircle2 13px #3DD68C + "Lead ditambahkan" 12px #F5F5F5

Font: Inter. Modal is integrated tool, not a showpiece.
```

---

## SCREEN 06 — Mobile Dashboard (375px)

```
Design a mobile (375px) NexLead dashboard.
Reference: Linear iOS app — dense but clean.
NO decorative elements. Pure function.

SAFE AREA: 44px top + 34px bottom

HEADER (52px, bg #000000, border-bottom #1C1C1C, px 16px):
  Menu 16px #525252 | "NexLead" 13px 600 #F5F5F5 center | Bell #525252 + 7px badge #E5484D

CONTENT (bg #0A0A0A, px 16px, scroll):

Greeting (pt 20px):
  "Selamat pagi, Bastian" 18px 600 #F5F5F5
  "Senin, 9 Jun 2026" 12px #525252 mt 2px

SLA Alert (mt 16px):
  bg #1A0808, border 1px solid rgba(229,72,77,0.2), radius 5px, pd 10px 12px
  AlertCircle 13px #E5484D + "3 lead butuh follow-up" 12px #E5484D
  "Lihat →" 12px #E5484D right

Pipeline toggle (mt 20px, gap 8px):
  [Otomotif] ACTIVE: bg #141414, border #2A2A2A, dot 4px #C2955D left,
                     text #F5F5F5, h 32px radius 5px, flex 1
  [Agensi]  : bg transparent, border #1C1C1C, dot 4px #8B7CF6, text #525252, h 32px, flex 1

Metrics 2×2 (mt 20px):
  NO grid borders — pure whitespace creates separation (pd 14px per cell, gap 1px bg lines)
  Grid lines: 1px solid #141414 (between cells — extremely subtle)
    "247" / "TOTAL LEAD" / "↑12%" #3DD68C
    "34%" / "WIN RATE"   / "↑8%"  #3DD68C
    "89"  / "AKTIF"      / "↑5%"  #3DD68C
    "18"  / "AVG CYCLE"  / "↓3"   #3DD68C
  Values: 28px 700 #F5F5F5 | Label: 10px #525252 UPPERCASE | Trend: 10px

Kanban preview (mt 24px):
  Horizontal snap scroll
  "LEAD MASUK · 12" 10px #525252 UPPERCASE, mb 10px
  Cards: full 4-line spec, full width within column
  "← geser →" 10px #2A2A2A center mt 6px

Activity (mt 24px, border-top #1C1C1C pt 20px):
  "AKTIVITAS" 10px #525252 UPPERCASE
  3 rows h 40px border-bottom #141414:
  dot 3px | name 12px #F5F5F5 | type badge 9px neutral | time 10px #525252

BOTTOM NAV (fixed 56px, bg #000000, border-top #1C1C1C):
  4 tabs, 44px touch target, center-align
  Active: icon #F5F5F5 + label 10px #F5F5F5 | Inactive: #525252

FAB: 42×42 circle, bg #F5F5F5, Plus 18px #0A0A0A
     NO shadow, NO glow. border 1px solid #E5E5E5
     fixed bottom 66px right 14px

Font: Inter + Geist Mono.
```

---

## SCREEN 07 — Contacts Table View

```
Design a contacts data table for NexLead.
Reference: GitHub issues list · Linear all issues · Vercel deployments table.
High information density, clean rows, minimal chrome.

LAYOUT: Sidebar 216px bg #070707 | Header 52px | Content bg #0A0A0A

PAGE HEADER (px 32px py 20px):
  "Semua Kontak" 20px 600 #F5F5F5
  "247 lead" 12px #525252 ml-10px inline
  Right: [search 30px] [Filter ▼] [Export] secondary btns 30px border #2A2A2A
         [+ Tambah Lead] PRIMARY 30px 12px

FILTER CHIPS (px 32px pb 14px):
  Chip: bg #141414, border #1C1C1C, text #A8A8A8, 11px, radius 999px, pd 2px 10px
  "Pipeline: Otomotif ×" | "Status: Aktif ×"
  "Reset" 11px #E5484D link, no bg

TABLE (full-width, no container):

HEADER (bg #000000, h 36px, sticky, border-bottom #1C1C1C, px 32px):
  ☐ | NAMA | BISNIS | NOMOR | PIPELINE | STAGE | TERAKHIR | NILAI | STATUS | AKSI
  10px 500 #525252 UPPERCASE letter-spacing 0.08em
  Active sort: ChevronUp 12px #A8A8A8

ROWS (h 44px, border-bottom #141414, px 32px):

Row 1 — SELECTED:
  bg #141414, border-left 2px solid #F5F5F5
  ☑ bg #F5F5F5 Check #0A0A0A
  "Budi Santoso" 13px 500 #F5F5F5
  "PT. Maju Jaya" 12px #525252
  "+62 812-3456-7890" 12px #525252 Geist Mono
  Otomotif: bg #120D06, border rgba(194,149,93,0.30), text #C2955D 10px pill
  "Negosiasi" stage: bg #141414 border #1C1C1C text #525252 10px
  "5h lalu" 11px #E5484D (SLA — danger)
  "Rp 350 jt" 12px #F5F5F5 Geist Mono
  [💬][✏][⋮] 15px #525252

Row 2 — Hover:
  bg #0D0D0D (barely different — 3 point brightness lift)
  "Andi Firmansyah" | — | "+62 813..." | Otomotif badge | "Lead Masuk" | "baru" #3DD68C

Row 3:
  "Citra Dewi" | "CV. Digital" | "Agensi" badge (bg #0E0B18 border violet text #8B7CF6)
  "Discovery Call" stage | "Kemarin"

Row 4 — CLOSED WON:
  "Deni Kusuma" — name #525252
  Won badge: bg #071A11, text #3DD68C, border rgba(61,214,140,0.20), 10px

Row 5 — CLOSED LOST:
  "Eka Pratama" — name #404040
  "Kalah" badge: bg #141414, border #1C1C1C, text #525252 — ultra muted
  Only [⋮] action (deal closed — WA button hidden)

BULK ACTION BAR (when rows selected, bottom, not top):
  Full-width minus sidebar, h 44px, bg #F5F5F5, px 24px
  "1 lead dipilih" 12px #0A0A0A 500
  [Pindah Stage] [Export] [Hapus] — 12px #0A0A0A, no fill | [× Batal] right

PAGINATION (px 32px py 14px, border-top #1C1C1C):
  "1–10 dari 247" 11px #525252
  [‹][1][2][3][...][25][›]
  Active: bg #F5F5F5 text #0A0A0A 26×26 radius 4px
  Others: #525252, hover bg #141414

Font: Inter + Geist Mono. Table IS the design — no decoration needed.
```

---

## SCREEN 08 — Empty State (First Login)

```
Design an empty state for NexLead — first time user, no leads yet.
Reference: Linear's empty board state, Vercel's empty project.
Minimal confidence. Zero decoration. Nothing to hide.

FULL LAYOUT: Sidebar + Header visible. Content area empty.

BACKGROUND: #0A0A0A solid. Nothing else. No texture, no pattern.

CENTERED CONTENT (max-width 460px, centered h + v in content area):

1. PROGRESS DOTS (mb 20px):
   5 circles 5px, gap 5px, inline-flex center
   First: filled #C2955D (warm gold — first pipeline active)
   Rest: border 1px solid #2A2A2A, transparent fill
   "Pipeline siap." 11px #525252 mt 10px center

2. HEADING (mt 20px):
   "Belum ada lead." — 24px 700 #F5F5F5, left-align

3. DESCRIPTION (mt 8px, max-width 380px):
   "Tambahkan prospek ke salah satu pipeline. Lacak setiap
    tahap dari pertama kontak hingga closing deal."
   13px #525252, line-height 1.6

4. CTA ROWS (mt 28px, border-top #1C1C1C):

   ROW A (h 56px, flex space-between align-center, border-bottom #1C1C1C, py 0):
     Left:
       dot 4px #C2955D + "Otomotif" 13px 500 #F5F5F5 ml-8px
       "Lead Masuk → Negosiasi → SPK Terima → Closed Won" 10px #525252 mt 2px
     Right:
       [+ Tambah Lead] PRIMARY bg #F5F5F5 text #0A0A0A h 30px 12px radius 5px

   ROW B (h 56px, flex space-between align-center):
     Left:
       dot 4px #8B7CF6 + "Agensi" 13px 500 #F5F5F5 ml-8px
       "Cold Lead → Discovery Call → Proposal → Closed Won" 10px #525252 mt 2px
     Right:
       [+ Tambah Lead] PRIMARY same style

5. IMPORT LINK (mt 20px):
   Upload 14px #525252 + " Import dari spreadsheet" 12px #525252
   hover: text #A8A8A8, underline

NO illustration, NO hero image, NO lottie animation.
The restraint IS the design. Confidence needs no ornament.
```

---

## SCREEN 09 — Kanban Board (Agensi Pipeline)

```
Design full kanban for NexLead Agensi Web pipeline.
Identical structure to Screen 03 but Soft Violet (#8B7CF6) as identifier.

CRITICAL DIFFERENCES from Screen 03 (Otomotif):
  Identifier: #8B7CF6 Soft Violet (NOT gold, NOT blue, NOT teal)
  Stage names (database exact): Cold Lead · Discovery Call · Proposal · Closed Won
  Pipeline badge: bg #0E0B18, border rgba(139,124,246,0.30), text #8B7CF6
  Dot: 4px #8B7CF6

HEADER:
  "Pipeline Agensi Web" 20px 600 #F5F5F5
  "4 stage · 22 lead aktif" 12px #525252
  [+ Tambah Lead] PRIMARY

COLUMNS (4, TRANSPARENT, 272px, gap 12px):
  "COLD LEAD · 8"      — 10px #525252 UPPERCASE
  "DISCOVERY CALL · 7" — 10px #525252 UPPERCASE
  "PROPOSAL · 4"       — 10px #525252 UPPERCASE
  "CLOSED WON · 3"     — + dot 4px #3DD68C after number

CARDS (Agensi-specific):

Card A (Cold Lead — auto cross-sell from Automotive):
  LINE 1: "Farid Hamzah" 13px 500 #F5F5F5 + Briefcase 11px #C2955D right
  LINE 2: "Website + CMS" 11px #666666 (metadata.project_scope)
  LINE 3: "+62 819-3333-4444" 11px #525252 Geist Mono
  LINE 4: dot 4px #8B7CF6 + "Cold Lead" badge (bg #141414 border #1C1C1C text #525252)
           + "AUTO" badge (bg #0A0A0A border #1C1C1C text #404040 9px) + "—" + "3h"

Card B (Discovery Call):
  LINE 1: "Hendra Susanto" (no briefcase — bukan owner)
  LINE 2: "E-Commerce (10 hal)" #666666
  LINE 4: dot 4px #8B7CF6 + "Discovery Call" badge neutral + "—" + "Kemarin"

Card C (Proposal — with value):
  LINE 1: "Indah Permata" + Briefcase #C2955D right
  LINE 2: "Company Profile"
  LINE 4: + "Rp 45jt" 10px #525252 Geist Mono + "2h"

SLA card: border-left 2px #E5484D + SLA badge pulse
Hover: bg #1C1C1C border #2A2A2A
Drag : bg #1C1C1C border #3A3A3A, opacity 0.92

Closed Won cards: name #525252, Won badge #071A11/#3DD68C

Font: Inter + Geist Mono. Violet #8B7CF6 is the ONLY accent color on this board.
```

---

## SCREEN 10 — Edit Lead Modal

```
Design an edit lead modal for NexLead — pre-filled version of Add Lead (Screen 05).
Same structure, all fields filled. One key constraint: Pipeline is locked.

BACKDROP: rgba(0,0,0,0.88) solid

MODAL (540px, same structural spec as Screen 05):
  bg #141414, border #2A2A2A, radius 7px, padding 24px 28px

HEADER:
  "Edit Lead" 14px 600 #F5F5F5
  "Budi Santoso" 12px #525252 — contact name below title
  "Perubahan dicatat di riwayat aktivitas." 11px #404040 mt 2px
  [X] close

━━━ A — KONTAK (pre-filled) ━━━
  "Budi Santoso" filled | "+62 812..." / "budi@email.com" filled
  "Jl. Sudirman No. 45" / "PT. Maju Jaya Trading" filled

  Business Owner toggle ON state:
    Track: bg #F5F5F5 (bright = active), thumb #0A0A0A 14px circle
    "Ya / pemilik bisnis" 12px #F5F5F5
    "⭐ Kandidat cross-sell Agensi" 10px #C2955D (gold — warm indicator)

━━━ B — DEAL (pre-filled, pipeline locked) ━━━
  Pipeline: "Otomotif" with gold dot — READ-ONLY
    bg #070707, border 1px dashed #1C1C1C, text #525252
    hint below: "Pipeline tidak dapat diubah setelah lead dibuat." 10px #404040
  Stage: "Negosiasi" — EDITABLE select (bg #070707 border #2A2A2A)
  Model: "Tiggo 7 Pro" filled — editable
  Nilai: "350000000" filled | Target: "30/06/2026" filled
  Catatan: filled text

FOOTER:
  [Batalkan] secondary | [Simpan Perubahan] PRIMARY

POST-SAVE:
  Toast: CheckCircle2 #3DD68C + "Perubahan disimpan"
  Auto activity log: "Lead diperbarui"

Font: Inter. Read-only fields: dashed border + #525252 text — visually distinct from editable.
```

---

## 🔴 GLOBAL OVERRIDE RULES v2.0
> Paste di akhir prompt jika Stitch masih menghasilkan elemen generik/AI.

```
CRITICAL OVERRIDES — NexLead v2.0:

PRODUCT: NexLead — enterprise CRM, NOT a consumer app, NOT a SaaS landing page

BACKGROUNDS (exact values only):
  #000000 header | #070707 sidebar | #0A0A0A content | #141414 cards | #1C1C1C hover
  NO other background colors

PIPELINE ACCENT COLORS (DO NOT change these):
  Otomotif = #C2955D (Warm Gold/Amber) — automotive prestige
  Agensi   = #8B7CF6 (Soft Violet)     — digital creative
  DO NOT use: blue, teal, cyan, orange, or any other color for pipelines
  DO NOT use: the accent colors as button fills, card fills, or large areas

STAGE NAMES (database-exact, DO NOT invent names):
  Otomotif: "Lead Masuk" → "Negosiasi" → "SPK Terima" → "Closed Won" (4 only)
  Agensi  : "Cold Lead" → "Discovery Call" → "Proposal" → "Closed Won" (4 only)

KANBAN:
  Column background = NONE (transparent)
  Card: bg #141414, border 1px solid #1C1C1C (near-invisible)
  Card hover: bg #1C1C1C, border #2A2A2A — NO glow, NO translate
  All stage badges = same neutral style (bg #141414 border #1C1C1C text #525252)

SIDEBAR:
  Active nav = 2px left border #F5F5F5 + transparent bg (NOT colored fill)
  Inactive = text #525252 only

PRIMARY BUTTON: bg #F5F5F5 text #0A0A0A — monochrome only, ONE per page

TEXT SIZES: body = 13px (not 14px), caption/labels = 10px UPPERCASE (not 11-12px)

DEPTH: NO shadows, NO blur, NO glow
  Depth = bg brightness change only

ICON SIZE: 16px default (not 18-20px — smaller = more refined)

FONT: Inter (UI) + Geist Mono or JetBrains Mono (phone, IDR, codes)
```

---

## 📋 SCREENS CHECKLIST

| # | Nama di Stitch | Prompt Section | Priority |
|---|---|---|---|
| 01 | `Login` | SCREEN 01 | 🔴 P0 |
| 02 | `Dashboard` | SCREEN 02 | 🔴 P0 |
| 03 | `Kanban - Otomotif` | SCREEN 03 | 🔴 P0 |
| 04 | `Lead Detail Panel` | SCREEN 04 | 🔴 P0 |
| 05 | `Add Lead Modal` | SCREEN 05 | 🔴 P0 |
| 06 | `Mobile Dashboard` | SCREEN 06 | 🟡 P1 |
| 07 | `Contacts Table` | SCREEN 07 | 🟡 P1 |
| 08 | `Empty State` | SCREEN 08 | 🟡 P1 |
| 09 | `Kanban - Agensi` | SCREEN 09 | 🟡 P1 |
| 10 | `Edit Lead Modal` | SCREEN 10 | 🟡 P1 |

---

**Version:** 2.0
**Product:** NexLead
**Accent System:** Warm Gold #C2955D × Soft Violet #8B7CF6
**Status:** Production-Ready ✅
