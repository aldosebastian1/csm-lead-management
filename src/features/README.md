# Features Directory (`src/features`)

This directory follows the **Feature-Driven Architecture** (Feature-Sliced Design) approach.

## 📐 Aturan & Batasan (Boundaries)

1. **Isolasi Domain:** Setiap folder di dalam `features` (misal: `contacts`, `kanban`, `auth`) mewakili satu domain bisnis yang spesifik.
2. **Kemandirian (Self-Contained):** Setiap fitur harus memiliki semua file yang dibutuhkan untuk berfungsi, termasuk komponen UI spesifik, `actions.ts` (Server Actions), `data.ts` (Data Fetching), dan `types.ts` (Type Definitions).
3. **Dilarang Import Silang (Cross-Import):** Fitur A (misalnya `auth`) **TIDAK BOLEH** mengimpor UI komponen secara langsung dari Fitur B (misalnya `kanban`).
4. **Gunakan `components` untuk Shared UI:** Jika ada komponen yang dibutuhkan oleh lebih dari satu fitur (seperti Button, Modal, Card), pindahkan komponen tersebut ke folder global `src/components/ui/` atau `src/components/layout/`.
