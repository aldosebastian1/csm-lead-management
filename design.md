# 🎨 DESIGN SYSTEM
## NexLead — UI/UX Design Specification

**Product:** NexLead
**Version:** 2.0 (Color & UI Overhaul — Anti-AI-Aesthetic)
**Last Updated:** June 2026
**Status:** Production-Ready for Google AI Stitch ✅

### Changelog v1.5 → v2.0
```
[COLOR]  Otomotif accent: #3B82F6 (Blue) → #C2955D (Warm Gold) — automotive/prestige
[COLOR]  Agensi accent : #14B8A6 (Teal) → #8B7CF6 (Soft Violet) — digital/creative
[COLOR]  Card border   : #262626 (hard) → #1C1C1C (near-invisible, 1px shadow line)
[COLOR]  Sidebar bg    : #0A0A0A → #070707 (distinct from content, no border needed)
[COLOR]  Section label : #737373 → #525252 (quieter, less template-like)
[COLOR]  Pipeline badge: colored outline → minimal pill with ultra-dark bg + colored text
[UI]     Dot indicator : 5-6px → 4px (more refined, less childish)
[UI]     Section gap   : fixed 40px → 48px (more breathing room)
[UI]     Card padding  : 12px 14px → 14px 16px (more comfortable scan)
[UI]     Dashboard metrics: border-right removed → pure whitespace (no visual dividers)
[UI]     Sidebar active: bg #171717 → left 2px border #EDEDED + bg transparent
         (more sophisticated — like Linear, no colored fill)
[UI]     Stage badge   : bg #262626 text #A3A3A3 → bg #141414 text #525252
         (even more subdued, less "template badge")
[UI]     Activity timeline: dot 5px → 3px (ultra-minimal)
```

---

## PHILOSOPHY

### Inspirasi Utama
> Linear issue tracker · Vercel dashboard · Raycast · Stripe Dashboard · GitHub dark

Bukan:
> Dribbble showcase · AI template · Bootstrap dark · Cyberpunk aesthetic · SaaS landing page UI

### Tanda-tanda UI Masih "AI" (dan solusinya)
| Masalah AI | Solusi v2.0 |
|---|---|
| Blue + Teal = kombinasi paling klise | → Warm Gold + Soft Violet (industri-spesifik) |
| Badge warna-warni | → Ultra-dark bg, hanya teks yang berwarna |
| Border tebal di mana-mana | → Border 1px #1C1C1C, hampir tidak terlihat |
| Dot indikator besar (6px) | → 4px dot (lebih refined) |
| Section label dominan | → 10px #525252 UPPERCASE (whisper-quiet) |
| Sidebar punya border-right | → Perbedaan bg: #070707 vs #0A0A0A |
| Metric grid dengan divider | → Pure whitespace, no divider lines |
| Active nav item = colored bg | → 2px left border #EDEDED, transparent bg |

---

## 1. Brand Identity

```
Product Name : NexLead
Tagline      : "Satu Dashboard. Dua Bisnis. Nol Fragmentasi."
```

### Wordmark
```
"NexLead" — Inter 600, #F5F5F5
Sidebar expanded : 13px
Login page       : 18px, centered
Favicon          : 32px × 32px, radius 6px, bg #F5F5F5, "N" #0A0A0A
```

---

## 2. Color System v2.0

### 2.1 Backgrounds — 5-Level Hierarchy
```
--bg-root    : #000000   Header bar, chrome, absolute root
--bg-sidebar : #070707   Sidebar — distinct from content without border
--bg-app     : #0A0A0A   Main content area
--bg-surface : #141414   Cards, modals, tooltips, dropdowns
--bg-elevated: #1C1C1C   Hover state, active row, selected cell
```

> **Depth Rule:** Semua kedalaman berasal dari brightness difference saja.
> `#070707` sidebar vs `#0A0A0A` content = separation tanpa border.
> `#141414` card on `#0A0A0A` bg = floating tanpa shadow.

### 2.2 Typography Colors
```
--text-primary   : #F5F5F5   (21:1 vs #0A0A0A ✅ AAA) — headings, primary data
--text-secondary : #A8A8A8   (6.1:1 ✅ AA) — labels, sub-data
--text-muted     : #666666   (4.6:1 ✅ AA) — timestamps, captions
--text-faint     : #404040   — placeholders, disabled (non-interactive)
--text-inverted  : #0A0A0A   — text on primary button (#F5F5F5 bg)
```

### 2.3 Borders — Ultra Minimal
```
--border-faint  : #1C1C1C   Card border (nearly invisible — 1px line contrast)
--border-subtle : #2A2A2A   Input border default
--border-default: #3A3A3A   Input focus state (border only, NO glow)
--border-strong : #525252   Active/selected element indicator
--border-error  : #E5484D   Error state
```

### 2.4 Primary Action
```
--action-bg    : #F5F5F5   Primary CTA — the ONLY light element on dark bg
--action-text  : #0A0A0A
--action-hover : #E5E5E5
```

> ONE primary button per page. It is the visual focal point by contrast alone.

### 2.5 Pipeline Accents — v2.0 (Industry-Accurate)

#### Otomotif (Automotive / Chery)
```
Accent     : #C2955D   Warm Gold — premium, automotive, prestige
Badge bg   : #120D06   Ultra-dark warm (not pure black)
Badge border: rgba(194,149,93,0.25)   Semi-transparent border
Badge text : #C2955D
Dot        : #C2955D   4px circle
```

> Alasan: Gold/amber = warna industri otomotif premium (Mercedes, BMW interior, showroom)
> Bukan biru generik yang dipakai setiap SaaS tool

#### Agensi (Web Agency / Digital)
```
Accent     : #8B7CF6   Soft Violet — digital, creative, modern
Badge bg   : #0E0B18   Ultra-dark violet (not pure black)
Badge border: rgba(139,124,246,0.25)   Semi-transparent border
Badge text : #8B7CF6
Dot        : #8B7CF6   4px circle
```

> Alasan: Violet = warna industri digital kreatif (Figma, Notion, Linear menggunakan violet-adjacent)
> Tidak klise seperti teal/cyan yang overused

### 2.6 Status Colors
```
--status-won      : #3DD68C   Emerald-400 — Closed Won (slightly brighter for dark bg)
--status-lost     : #525252   Neutral — Closed Lost (muted, NOT red — deal is simply over)
--status-sla      : #E5484D   Red (Radix red-400) — SLA breach only
--status-whatsapp : #25D366   WhatsApp brand — button only
```

---

## 3. Typography

```
Primary  : "Inter" (Google Fonts) — all UI text
Mono     : "Geist Mono" (Vercel's font) atau "JetBrains Mono" — phone, ID, IDR, SPK
           Geist Mono lebih clean untuk enterprise feel
Icons    : Lucide React — stroke 1.5, default 18px
```

### Type Scale — Information Density First
```
Display   : 40px / 700 / -0.04em   — single dominant metric (win rate, total)
H1        : 22px / 600 / -0.02em   — page title
H2        : 16px / 600 / -0.01em   — panel/section title
H3        : 14px / 500 / 0         — card name, form label
Body      : 13px / 400 / 0         — default content (NOT 14px — too loose for dense data)
Small     : 12px / 400 / 0         — secondary content
Caption   : 10px / 500 / 0.08em    — section labels UPPERCASE (quiet, not dominant)
Mono M    : 13px Geist Mono        — phone number, deal value
Mono S    : 11px Geist Mono        — timestamp, SPK code, short ID
```

> Body text 13px (not 14px) creates denser, more data-focused feel like Linear/GitHub Issues.

---

## 4. Spacing & Layout

```
Sidebar width    : 216px expanded / 52px collapsed
Header height    : 52px (not 56px — tighter, more focused)
Content padding  : 32px desktop / 16px mobile
Section gap      : 48px (generous breathing room)
Card internal    : 14px 16px padding
Card gap (kanban): 8px
Max content width: 1440px
```

---

## 5. Pipeline Stage Data (Database Source of Truth)

### Otomotif (4 stages)
```
Lead Masuk → Negosiasi → SPK Terima → Closed Won
Color: #C2955D (Warm Gold)
SLA: 5 days pipeline level
  Lead Masuk: 24h | Negosiasi: 48h | SPK Terima: 72h | Closed Won: —
```

### Agensi (4 stages)
```
Cold Lead → Discovery Call → Proposal → Closed Won
Color: #8B7CF6 (Soft Violet)
SLA: 7 days pipeline level
  Cold Lead: 24h | Discovery Call: 48h | Proposal: 72h | Closed Won: —
```

### Deal Status
```
OPEN → visible on Kanban
CLOSED_WON → dimmed, Won badge
CLOSED_LOST → hidden from Kanban, visible in Table with "Kalah" badge
```

---

## 6. Component Specifications

### 6.1 Sidebar
```
bg #070707 — distinct from #0A0A0A content without needing border-right
Width: 216px expanded, 52px collapsed (icon only)

WORDMARK:
  "NexLead" — 13px 600 #F5F5F5, padding-left 16px, h 52px flex items-center

NAV ITEMS (h 34px, px 12px, border-radius 5px):
  Icon 16px + label 13px, gap 8px
  
  ACTIVE (v2.0 — Linear-style):
    background: NONE (transparent)
    border-left: 2px solid #F5F5F5
    text: #F5F5F5
    padding-left: 10px (2px border + 8px spacing = same total width)
    
  HOVER:
    background: #141414
    text: #A8A8A8 → #F5F5F5
    transition: 80ms
    
  INACTIVE:
    text: #525252
    border-left: 2px solid transparent (for consistent layout)

PIPELINE DOTS (right of label text):
  Otomotif: 4px circle #C2955D (Warm Gold)
  Agensi  : 4px circle #8B7CF6 (Soft Violet)

SECTION DIVIDER (thin line between nav groups):
  border-top: 1px solid #1C1C1C, mx 12px

BOTTOM SECTION (border-top #1C1C1C, py 12px, px 12px):
  Avatar: 26px circle bg #1C1C1C, initials 11px #666666
  email: 11px #525252, truncated
  LogOut: 15px #525252 right-align, hover #A8A8A8
```

### 6.2 Header Bar
```
bg #000000, border-bottom: 1px solid #1C1C1C, h 52px, px 32px

Left : Breadcrumb — 12px #525252 / #A8A8A8 (separator: ›)
Center: Search (bg #141414, border 1px solid #2A2A2A, radius 5px, h 30px)
        Search icon 14px #525252, placeholder "Cari lead..." 12px #525252
Right : Bell 16px #525252 (badge 7px #E5484D) + Avatar 26px bg #1C1C1C
```

### 6.3 Search Results Dropdown
```
bg #141414, border 1px solid #2A2A2A, radius 5px
width match search, max-height 320px, overflow-y auto
NO shadow — contrast alone creates depth

Item (h 44px, px 12px, border-bottom #0A0A0A):
  Row 1: nama 13px #F5F5F5 + pipeline dot 4px right
  Row 2: phone 11px #525252 Geist Mono + stage 10px #525252 right
  Hover: bg #1C1C1C

Footer: "Lihat semua →" 11px #525252 center h 34px
Empty: "Tidak ada hasil" 12px #525252 center h 44px

Keyboard: Esc close, ↑↓ navigate, Enter open
```

### 6.4 Dashboard Metrics — Whitespace Only
```
3-column grid (NOT 4 — less cluttered, more dominant)
NO borders, NO dividers, NO card boxes
Pure whitespace separation: each column padding 0 40px

Per column:
  Value: 40px 700 #F5F5F5 (-0.04em) — dominant presence
  Label: 10px #525252 UPPERCASE letter-spacing 0.08em, mt 6px
  Trend: 12px color mt 8px
  Sub  : 11px #525252 period context

  Col 1: "247" | "TOTAL LEAD"     | "↑ 12%" #3DD68C | "30 hari terakhir"
  Col 2: "34%" | "WIN RATE"       | "↑ 8%"  #3DD68C | "bulan ini"
  Col 3: "18"  | "HARI AVG CYCLE" | "↓ 3"   #3DD68C | "lebih cepat"

NOTE: 3 metrics is more impactful than 4. Less is more.
```

### 6.5 Pipeline Stats Section (PRD F4.2)
```
Title: "PIPELINE" 10px #525252 UPPERCASE letter-spacing 0.08em
2 columns, NO border-right divider — pure gap 40px

Per column:
  Header: dot 4px + pipeline name 11px #666666, mb 14px
  Stage rows (h 28px):
    Name: 11px #525252 | Count: 11px #F5F5F5 right (slightly brighter)
    Mini bar: h 3px (not 4px), radius 2px, track #1C1C1C
    Fill: Otomotif #C2955D | Agensi #8B7CF6 | Won row: #3DD68C

Otomotif:
  "Lead Masuk"  | 12 | ████████
  "Negosiasi"   | 8  | ██████
  "SPK Terima"  | 5  | ████
  "Closed Won"  | 9  | ██████ (fill #3DD68C)

Agensi:
  "Cold Lead"     | 8  | ████████
  "Discovery Call"| 7  | ██████
  "Proposal"      | 4  | ████
  "Closed Won"    | 3  | ███ (fill #3DD68C)
```

### 6.6 Kanban Column
```
COLUMN: bg TRANSPARENT — not visible
Width: 272px, gap 12px

Header (mb 10px):
  "LEAD MASUK · 12" — 10px #525252 UPPERCASE letter-spacing 0.08em
  NO color per column — all grey (uniformity = professionalism)
  Closed Won: "CLOSED WON · 9" + dot 4px #3DD68C after count

Empty: "—" 12px #2A2A2A center — NO dashed box
```

### 6.7 Kanban Card — v2.0 Full Spec
```
Container:
  bg #141414
  border: 1px solid #1C1C1C   ← Near-invisible, just a faint separation line
  border-radius: 5px
  padding: 14px 16px
  margin-bottom: 8px

LINE 1 — Lead name:
  nama 13px 500 #F5F5F5
  [Briefcase 11px #C2955D right] — ONLY if is_business_owner=true
  (gold briefcase on gold-themed card = intentional)

LINE 2 — Deal descriptor (contextual):
  Otomotif: metadata.unit_model "Tiggo 7 Pro" 11px #666666
  Agensi  : metadata.project_scope "Website + CMS" 11px #666666
  If empty: contact.phone 11px #525252 Geist Mono

LINE 3 — Phone (when line 2 shows metadata):
  phone 11px #525252 Geist Mono

[MICRO-GAP: 8px]

LINE 4 — Bottom row (h 18px, flex align-center):
  Left: pipeline dot 4px + stage badge (see 6.12)
  Right: deal value "Rp 350jt" 10px #525252 Geist Mono (or "—" #2A2A2A if empty)
  Far-right: time "2j lalu" 10px #525252

CARD STATES:

SLA breach:
  border-left: 2px solid #E5484D (overrides 1px faint border)
  SLA badge (row 4): bg #1A0808 text #E5484D 9px pill — positioned row 4 right
  time: #E5484D

Hover:
  bg #1C1C1C, border-color #2A2A2A
  NO translateY, NO glow, NO scale
  transition: 80ms

Drag:
  bg #1C1C1C, border-color #3A3A3A, opacity 0.95
  NO rotation, NO glow, NO scale

Won card (Closed Won column):
  name: #525252 (dimmed — completed state)
  Won badge: bg #071A11 text #3DD68C

Lost card: hidden from Kanban (filtered out)

Drag handle: GripVertical 13px #2A2A2A, opacity 0→1 on card hover

Add ghost (bottom of column):
  "+ Tambah" 11px #2A2A2A, hover #525252 — NO dashed border
```

### 6.8 Buttons
```
PRIMARY:
  bg #F5F5F5, text #0A0A0A, hover bg #E5E5E5
  radius 5px, h 32px, px 14px, font 13px 500

SECONDARY:
  bg transparent, text #A8A8A8, border 1px solid #2A2A2A
  hover: bg #141414, border #3A3A3A, text #F5F5F5
  radius 5px, h 32px

GHOST:
  bg transparent, text #525252
  hover: bg #141414, text #A8A8A8

DANGER:
  bg transparent, text #E5484D, border 1px solid rgba(229,72,77,0.3)
  hover: bg rgba(229,72,77,0.06)

WHATSAPP:
  bg #25D366, text #EDEDED, hover bg #1FAD53

DISABLED: opacity 0.25, cursor not-allowed
LOADING : Loader2 spin 13px + text, opacity 0.5
```

### 6.9 Input Fields
```
bg #0A0A0A, border 1px solid #2A2A2A, radius 5px
h 34px, px 12px
text #F5F5F5, placeholder #525252
font 13px

Focus: border-color #3A3A3A (NO glow ring)
Error: border-color #E5484D, message 11px #E5484D mt 4px
Disabled: border #1C1C1C, text #2A2A2A, bg #070707
Read-only: border 1px dashed #1C1C1C, text #525252

Label: 10px #525252 UPPERCASE letter-spacing 0.08em, block, mb 5px
```

### 6.10 Modal / Dialog
```
Backdrop: rgba(0,0,0,0.88) solid — NO blur
bg #141414, border 1px solid #2A2A2A, radius 7px
padding 24px 28px, max-h 90vh, overflow-y auto
NO shadow

Animation: opacity + translateY(6px→0), 140ms ease
Close: X 16px #525252 top-right, hover #A8A8A8
```

### 6.11 Login Page
```
Page: #000000 solid. Nothing else.

Card (centered, 360px):
  bg #0A0A0A, border 1px solid #1C1C1C, radius 7px, padding 36px
  NO shadow, NO glow

Contents:
  1. "NexLead" 18px 600 #F5F5F5, left-align
  2. "Satu Dashboard. Dua Bisnis. Nol Fragmentasi." 12px #525252, mt 4px mb 28px
  3. Label "EMAIL" 10px #525252 UPPERCASE
  4. Input: bg #070707, border #2A2A2A, focus border #3A3A3A, h 38px
  5. [Kirim Magic Link] full-width PRIMARY, h 38px
  6. Post-send: CheckCircle2 12px #3DD68C + "Link dikirim. Cek inbox." 12px #A8A8A8
  7. Footer: "© 2026 NexLead" 10px #525252 center, border-top #1C1C1C mt 28px pt 20px
```

### 6.12 Badges — v2.0
```
PIPELINE BADGES (outline pill, very specific):
  Otomotif:
    bg #120D06 (ultra-dark warm)
    border 1px solid rgba(194,149,93,0.30)
    text #C2955D (Warm Gold)
    font 10px, padding 2px 8px, radius 999px
    
  Agensi:
    bg #0E0B18 (ultra-dark violet)
    border 1px solid rgba(139,124,246,0.30)
    text #8B7CF6 (Soft Violet)
    font 10px, padding 2px 8px, radius 999px

STAGE BADGE (ALL stages, same style):
  bg #141414, border 1px solid #1C1C1C
  text #525252, font 10px, padding 2px 8px, radius 999px
  NO rainbow per stage — uniformity signals professionalism

STATUS BADGES:
  Won  : bg #071A11, border rgba(61,214,140,0.20), text #3DD68C, 10px
  Lost : bg #141414, border #1C1C1C, text #525252, 10px — muted neutral
  SLA  : bg #1A0808, border rgba(229,72,77,0.20), text #E5484D, 9px, pulse

BUSINESS OWNER:
  Briefcase 11px #C2955D — icon only, no label, right-align LINE 1

AUTO badge (cross-sell created):
  bg #0A0A0A, border #1C1C1C, text #404040, 9px — very quiet
```

### 6.13 Activity Log Form
```
TYPES (database): call | email | whatsapp | sms | meeting | note

TYPE SELECTOR (horizontal underline, gap 16px):
  Tab 12px, icons 14px
  Active: border-bottom 1px solid #F5F5F5, text #F5F5F5
  Inactive: text #525252, no border
  
SUBJECT field (all types):
  Label 10px #525252 UPPERCASE
  Input: bg #070707, border #2A2A2A, h 34px, radius 5px, text #F5F5F5 13px
  
IS_OUTBOUND (call/wa/email/sms/meeting):
  Two-segment button (h 32px total, flex):
  [📤 Kami hubungi] / [📥 Lead hubungi]
  Active: bg #1C1C1C, border #3A3A3A, text #F5F5F5
  Inactive: bg transparent, border #2A2A2A, text #525252

DURATION (call + meeting only):
  Label "DURASI" + "OPSIONAL" 9px badge
  Input: number, w 90px, h 34px

NOTES: textarea, min-h 68px, bg #070707, border #2A2A2A, text #F5F5F5 13px

[Simpan] PRIMARY: bg #F5F5F5 text #0A0A0A, h 30px, right-aligned, 13px
```

### 6.14 Activity Timeline
```
List, gap 18px, NO card per item

PER ITEM:
  Row 1:
    dot 3px [type-color] — very small, precise
    type 9px #525252 UPPERCASE, letter-spacing 0.06em
    duration "· 15MNT" 9px #525252 (call/meeting only)
    "📤" 10px #404040 (if outbound)
    time 10px #525252 right-align
  Row 2: subject 12px #A8A8A8 (if not empty)
  Row 3: notes 12px #525252, line-height 1.5

Dot colors (3px):
  call: #C2955D (gold — same as Otomotif — calls often automotive context)
  whatsapp: #3DD68C
  email: #525252
  sms: #8B7CF6 (violet)
  meeting: #A8A8A8
  note: #2A2A2A
```

### 6.15 Add Lead Modal — Two-Section Form
```
Width: 540px, bg #141414, border #2A2A2A, radius 7px, pad 24px 28px

Section label style:
  "KONTAK" / "DETAIL DEAL" — 9px #404040 UPPERCASE letter-spacing 0.1em
  Very quiet — just a structural marker, not a headline

Inputs: bg #070707 (darker than card, creates depth within modal)
All labels: 10px #525252 UPPERCASE

Separator between sections: border-top #1C1C1C, my 16px
```

### 6.16 Lead Detail Side Panel
```
bg #0A0A0A — same as content (merges, becomes extension of page)
border-left: 1px solid #1C1C1C
width: 440px desktop, 100vw mobile
height: 100vh, overflow-y auto

Panel is NOT a floating element — it's part of the page.
Depth = the Kanban darkens with overlay, panel keeps full brightness.

Header: px 28px pt 20px
  nama: 16px 600 #F5F5F5
  business_name: 12px #525252, mt 2px
  badges row: mt 8px gap 6px
  owner indicator: Briefcase 10px #C2955D + 10px #C2955D mt 4px

Actions: mt 14px, gap 6px, flex-wrap
  WA | Call | Email | Edit (all secondary) | Tutup Kalah (danger)

Data sections: px 28px, border-top #1C1C1C, py 20px gap 20px
  Row: label 10px #525252 | value 12px right-align
    Contact: nama | bisnis | wa | email | alamat | owner
    Deal: stage | unit/scope | nilai | target | spk
  
Activity form + timeline: same specs as 6.13/6.14
```

### 6.17 Closed Lost Flow
```
Trigger: danger button → inline confirm below actions

Inline confirm:
  bg #141414, border #2A2A2A, radius 5px, pad 10px 12px
  "Tandai sebagai Kalah?" 12px #A8A8A8
  Reason input (optional)
  [Kalah] danger sm | [Batal] ghost sm — right-aligned

Post: card removed from Kanban, table shows "Kalah" badge muted
```

### 6.18 Data Table
```
Full-width, no container
bg #0A0A0A throughout

HEADER (bg #000000, h 36px, sticky, border-bottom #1C1C1C, px 32px):
  Columns: ☐ | NAMA | BISNIS | NOMOR | PIPELINE | STAGE | TERAKHIR | NILAI | STATUS | AKSI
  10px 500 #525252 UPPERCASE letter-spacing 0.08em
  Active sort column: #A8A8A8 + ChevronUp 12px

ROWS (h 44px, border-bottom #141414, px 32px):
  Default: bg #0A0A0A
  Hover  : bg #0D0D0D (extremely subtle — just 3 points of brightness)
  Selected: bg #141414, border-left 2px solid #F5F5F5
  Won    : name #525252, Won badge small
  Lost   : name #404040, "Kalah" badge ultra-muted
  SLA    : last-activity text #E5484D

Cells:
  nama: 13px 500 #F5F5F5 | bisnis: 12px #525252 | phone: 12px #525252 Geist Mono
  pipeline badge: see 6.12 | stage badge: see 6.12
  nilai: 12px #F5F5F5 Geist Mono right-align (or "—" #2A2A2A)
  
Action icons: opacity 0→1 on row hover, 15px #525252
```

### 6.19 Toast
```
Position: fixed top 16px right 20px, z-50
Width: 280px max
Animation: translateY(-6px→0) + opacity, 140ms

bg #141414, border 1px solid #2A2A2A, radius 5px, pad 10px 14px
Icon 13px + title 12px 500 #F5F5F5 + message 11px #666666

Icon colors:
  Success: #3DD68C | Error: #E5484D | Warning: #C2955D | Info: #8B7CF6
Auto-dismiss: 4s
```

### 6.20 Scrollbar
```css
::-webkit-scrollbar { width: 3px; height: 3px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #2A2A2A; border-radius: 9999px; }
::-webkit-scrollbar-thumb:hover { background: #3A3A3A; }
* { scrollbar-width: thin; scrollbar-color: #2A2A2A transparent; }
```

---

## 7. Page Layouts

### 7.1 Dashboard
```
Sidebar #070707 | Header #000000 | Content #0A0A0A

Content sections (px 32px):
  ① Metrics: 3-col whitespace-only, pt 32px
  [48px gap]
  ② Pipeline Tabs (Otomotif · Agensi) — underline style, 13px
  ③ Kanban Preview (horizontal scroll, 272px cols)
  [48px gap]
  ④ Pipeline Stats (2-col bar chart mini)
  [48px gap]
  ⑤ Recent Activity (plain list, 10 items)
```

### 7.2 Kanban Full
```
Sidebar collapsed (52px icons) | Header | Board
px 32px, horizontal scroll
4 columns transparent, 272px each, gap 12px
```

### 7.3 Mobile (< 768px)
```
Header #000000 | Content #0A0A0A | Bottom Nav #000000

Bottom Nav: 56px, border-top #1C1C1C, 4 tabs 44px touch
FAB: 42×42 circle bg #F5F5F5 Plus #0A0A0A, NO shadow
     Bottom 68px right 14px
Metrics: 2×2 grid, NO border lines — just gap-based separation
Kanban: snap horizontal, 1 col visible
```

---

## 8. Animations
```
Page mount: opacity(0→1), 80ms
Modal open: opacity + translateY(6px→0), 140ms
Panel slide: translateX(440px→0), 200ms ease
Dropdown: opacity + translateY(-3px→0), 80ms
Hover: 80ms (near-instant)
SLA pulse: opacity(1→0.4→1), 2.5s infinite
Toast: translateY(-6px→0) + opacity, 140ms

PROHIBITED: scale(), rotate(), bounce, spring, stagger, Lottie
```

---

## 9. CSS Design Tokens v2.0
```css
:root {
  /* Backgrounds */
  --bg-root:     #000000;
  --bg-sidebar:  #070707;
  --bg-app:      #0A0A0A;
  --bg-surface:  #141414;
  --bg-elevated: #1C1C1C;

  /* Borders */
  --border-faint:   #1C1C1C;
  --border-subtle:  #2A2A2A;
  --border-default: #3A3A3A;
  --border-strong:  #525252;
  --border-error:   #E5484D;

  /* Text */
  --text-primary:   #F5F5F5;
  --text-secondary: #A8A8A8;
  --text-muted:     #666666;
  --text-faint:     #404040;
  --text-inverted:  #0A0A0A;

  /* Actions */
  --action-bg:    #F5F5F5;
  --action-text:  #0A0A0A;
  --action-hover: #E5E5E5;

  /* Pipeline */
  --accent-otomotif: #C2955D;   /* Warm Gold */
  --accent-agensi:   #8B7CF6;   /* Soft Violet */
  --status-won:      #3DD68C;
  --status-lost:     #525252;
  --status-sla:      #E5484D;
  --status-whatsapp: #25D366;

  /* Spacing */
  --sp-1: 4px;   --sp-2: 8px;   --sp-3: 12px;
  --sp-4: 16px;  --sp-5: 20px;  --sp-6: 24px;
  --sp-8: 32px;  --sp-10: 40px; --sp-12: 48px;

  /* Radius */
  --r-sm: 3px; --r-md: 5px; --r-lg: 7px; --r-full: 9999px;

  /* Motion */
  --t-fast: 80ms ease;
  --t-base: 140ms ease;
  --t-slow: 200ms ease;
}
```

---

## 10. Anti-Pattern Reference v2.0

| Element | ❌ AI/Generic | ✅ v2.0 Enterprise |
|---|---|---|
| Pipeline colors | Blue #3B82F6 + Teal #14B8A6 | Gold #C2955D + Violet #8B7CF6 |
| Sidebar separator | border-right visible | bg difference #070707 vs #0A0A0A |
| Active nav item | colored background fill | 2px left border #F5F5F5, no fill |
| Card border | #262626 (hard visible) | #1C1C1C (barely visible) |
| Dashboard metrics | 4-col with border-right dividers | 3-col pure whitespace |
| Stage badge | rainbow per stage | ALL same bg #141414 text #525252 |
| Pipeline badge | vivid solid fill | ultra-dark bg + colored text + semi-transparent border |
| Dot size | 5-6px | 4px dot |
| Section label | 11px #737373 | 10px #525252 (quieter) |
| Body text size | 14px | 13px (denser, data-focused) |
| Activity item | card wrapper | plain text + 3px dot |
| Scrollbar | 4-6px wide | 3px (invisible until hover) |
| Won amount color | white/neutral | #3DD68C (semantic success) |
| Metric dividers | border-right lines | none — whitespace only |

---

## 11. Database → UI Field Mapping
```
contacts.nama           → Card LINE 1, Panel header, Table NAMA
contacts.phone          → Card LINE 3, Panel info, Table NOMOR
contacts.email          → Panel info
contacts.alamat         → Panel info
contacts.is_business_owner → Briefcase icon #C2955D on card + panel row
contacts.business_name  → Panel sub-header, Table BISNIS, Modal field

deals.value             → Card LINE 4 right (Geist Mono), Panel NILAI, Table NILAI
deals.stage_id          → Kanban column, Panel stage dropdown
deals.pipeline_id       → Pipeline badge, sidebar context
deals.status            → Status badge, filter
deals.expected_close_date → Panel TARGET
deals.metadata.unit_model → Card LINE 2 (Otomotif), Panel
deals.metadata.project_scope → Card LINE 2 (Agensi), Panel

activities.activity_type → Timeline dot color + type label
activities.subject      → Timeline row 2
activities.notes        → Timeline row 3
activities.is_outbound  → "📤" indicator
activities.metadata.duration_minutes → "· 15MNT"
activities.created_at   → Timeline timestamp

stages.name             → Column header, stage badge
stages.sla_hours        → SLA card trigger
stages.is_final         → Closed Won treatment
```

---

**Version:** 2.0
**Product:** NexLead
**Philosophy:** Enterprise Reductive — Color-Purposeful — Anti-AI
**Accents:** Warm Gold (#C2955D) × Soft Violet (#8B7CF6)
**Status:** Production-Ready ✅
