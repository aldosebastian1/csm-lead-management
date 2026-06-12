# Fase 4: Aktivitas & SLA Tracking (Leads Detail Feature)

## 🎯 Tujuan Utama
Membangun rekam jejak historis interaksi untuk setiap prospek dan fitur peringatan tenggat waktu (SLA) untuk meminimalisasi prospek yang terabaikan.

## 📋 Daftar Tugas (Task List)

### 1. Panel Detail Prospek
- `[ ]` Buat halaman atau modal *Sheet* detail prospek di `src/features/leads/components/lead-detail-panel.tsx`.
- `[ ]` Tampilkan seluruh informasi metadata dari tabel `deals` dan `contacts` gabungan.

### 2. Timeline Historis (Log)
- `[ ]` Buat komponen `ActivityTimeline` untuk merender daftar `activities` dari database secara kronologis.
- `[ ]` Sediakan komponen `AddActivityForm` (Input log panggilan, email, catatan, atau WA).
- `[ ]` Buat Server Action `createActivity` dan `deleteActivity` di `src/features/leads/actions.ts`.

### 3. Fungsionalitas SLA & Komunikasi Cepat
- `[ ]` Integrasikan tombol *Quick Link* WhatsApp (`wa.me/{phone}`) pada panel profil.
- `[ ]` Buat utilitas komputasi SLA di `src/lib/date-formatter.ts`.
- `[ ]` Munculkan *badge* peringatan (merah) pada `KanbanCard` jika tanggal aktivitas terakhir melewati batas SLA (misal: > 3 hari).

## 🕵️ Parameter Audit Kritis
- Pastikan cap waktu (*timestamp*) log aktivitas akurat dengan zona waktu lokal (WIB/GMT+7).
- Uji coba bahwa menambah aktivitas log baru akan otomatis memperbarui kalkulasi peringatan SLA.
- Pastikan tombol hapus aktivitas terlihat secara UI dan berfungsi (Issue *Tombol Hapus Ghoib*).
