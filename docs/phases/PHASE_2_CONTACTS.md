# Fase 2: Manajemen Kontak (Contacts Feature)

## 🎯 Tujuan Utama
Memungkinkan pengguna untuk melakukan operasi CRUD dasar untuk entitas Kontak, memastikan semua prospek tersimpan dengan aman dan terstruktur di database tunggal.

## 📋 Daftar Tugas (Task List)

### 1. Pembangunan UI Tabel Data
- `[ ]` Buat halaman direktori kontak di `src/app/(dashboard)/contacts/page.tsx`.
- `[ ]` Buat komponen `ContactTable` di `src/features/contacts/components/contact-table.tsx` (Gunakan Shadcn `Table`).
- `[ ]` Implementasikan fitur pencarian (Search Bar) dan Paginasi.

### 2. Form Tambah & Edit Kontak
- `[ ]` Buat komponen `ContactForm` di `src/features/contacts/components/contact-form.tsx` menggunakan React Hook Form & Zod.
- `[ ]` Integrasikan validasi format nomor WhatsApp Indonesia (+62).
- `[ ]` Gabungkan form dalam komponen modal `ContactDialog` (Gunakan Shadcn `Dialog`).

### 3. Server Actions & Data Fetching
- `[ ]` Buat file `src/features/contacts/actions.ts` untuk fungsi mutasi: `createContact`, `updateContact`, `deleteContact`.
- `[ ]` Buat file `src/features/contacts/data.ts` untuk pengambilan data: `getContacts`, `getContactById`.

## 🕵️ Parameter Audit Kritis
- Verifikasi input nomor WhatsApp agar tidak ada duplikasi data di database.
- Uji cobakan Row-Level Security (RLS) di Supabase: pastikan user hanya bisa melihat kontaknya sendiri.
- Pastikan penambahan kontak baru sukses masuk ke database dan tabel UI diperbarui secara *real-time* atau lewat *revalidatePath*.
