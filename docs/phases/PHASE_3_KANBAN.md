# Fase 3: Visualisasi Kanban & Pipeline (Kanban Feature)

## 🎯 Tujuan Utama
Menyediakan antarmuka manajemen visual (*drag-and-drop*) yang interaktif untuk memonitor progres prospek melalui dua *pipeline* bisnis utama (Otomotif & Agensi).

## 📋 Daftar Tugas (Task List)

### 1. Fondasi Layout Kanban
- `[ ]` Buat halaman Kanban di `src/app/(dashboard)/pipeline/page.tsx`.
- `[ ]` Buat komponen *Tabs* untuk memisahkan *pipeline* Otomotif dan Agensi.
- `[ ]` Buat `KanbanBoard` dan `KanbanColumn` di `src/features/kanban/components/`.
- `[ ]` Buat `KanbanCard` untuk merepresentasikan satu entitas *Deal*.

### 2. Logika Drag-and-Drop (DND)
- `[ ]` Instal dan konfigurasi library `@dnd-kit/core` dan `@dnd-kit/sortable`.
- `[ ]` Terapkan fungsionalitas pindah kartu antar kolom (antar *stages*).
- `[ ]` Pastikan status drag-and-drop berjalan mulus secara *optimistic update* di klien.

### 3. Server Actions untuk Deals
- `[ ]` Buat `src/features/kanban/actions.ts`.
- `[ ]` Implementasikan fungsi `moveDeal(dealId, newStageId)` untuk menyimpan perubahan tahap ke database.
- `[ ]` Terapkan *error handling* jika koneksi gagal saat kartu dipindah (cegah *Fatal Crash*).

## 🕵️ Parameter Audit Kritis
- Lakukan simulasi gangguan jaringan (*Network Throttling*) saat drag kartu; pastikan UI menampilkan pesan *error* alih-alih layar putih (*Crash*).
- Verifikasi logika perubahan status: jika prospek otomotif masuk ke kolom "Closed Won", pastikan nilai *Deal* tersimpan dengan benar.
- Pastikan data kartu yang ditampilkan konsisten antara memori UI dan database sesungguhnya.
