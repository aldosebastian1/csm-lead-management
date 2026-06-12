# Fase 1: Fondasi Backend & Autentikasi (Auth Feature)

## 🎯 Tujuan Utama
Memastikan jembatan antara aplikasi Next.js dan Supabase kokoh, serta pengamanan jalur akses (Login) agar hanya pengguna terdaftar yang dapat masuk ke dalam sistem.

## 📋 Daftar Tugas (Task List)

### 1. Setup Supabase & TypeScript
- `[ ]` Generate tipe database dari Supabase.
- `[ ]` Buat file `src/types/database.ts` untuk menyimpan tipe secara terpusat.
- `[ ]` Buat klien Supabase untuk lingkungan *Server* (`src/lib/supabase/server.ts`).
- `[ ]` Buat klien Supabase untuk lingkungan *Browser/Client* (`src/lib/supabase/client.ts`).
- `[ ]` Buat *Middleware* Next.js (`src/middleware.ts`) untuk memblokir rute yang membutuhkan login (proteksi halaman `/dashboard`).

### 2. Pembangunan UI Autentikasi
- `[ ]` Buat *route* login di `src/app/(auth)/login/page.tsx`.
- `[ ]` Buat komponen `LoginForm` di `src/features/auth/components/login-form.tsx` (gunakan komponen Shadcn `Input` dan `Button`).
- `[ ]` Tambahkan validasi email dan password menggunakan Zod.

### 3. Integrasi Server Actions
- `[ ]` Buat file `src/features/auth/actions.ts`.
- `[ ]` Implementasikan fungsi `login(email, password)`.
- `[ ]` Implementasikan fungsi `logout()`.

## 🕵️ Parameter Audit Kritis
- Pastikan session token (cookie) tersimpan dengan aman setelah login.
- Coba akses halaman `/dashboard` tanpa login, pastikan dialihkan (redirect) ke halaman `/login`.
- Pastikan bahwa trigger `handle_new_user` di Supabase benar-benar menyinkronkan user baru ke tabel `public.auth_users`.
