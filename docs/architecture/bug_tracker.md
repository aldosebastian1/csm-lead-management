# NexLead CSM/CRM - Bug Tracker

Dokumen ini berfungsi sebagai pencatat status (Log) untuk seluruh temuan *bug*, isu fungsional, dan kerusakan arsitektur di aplikasi NexLead. 
Setiap temuan akan diselesaikan berdasarkan Fase Perbaikan dari *Master Plan*.

## 🔴 Kritis (Mematikan Fungsi Utama)
- `[x]` **(Fase 1)** **Sistem Auth Hantu**: *User* yang *Sign Up* / *Login* dari Supabase Auth tidak tersinkronisasi dengan `public.auth_users`. Akibatnya, RLS memblokir *user* tersebut dari membaca atau mengubah *pipeline*, *deals*, dan kontak apa pun (Status: *Selesai Diperbaiki* - Trigger SQL telah disediakan di `supabase/3_auth_trigger.sql`).

## 🟠 Tinggi (Merusak Alur Kerja)
- `[x]` **(Fase 2)** **Fatal Crash di Kanban**: Fungsi *Server Action* `moveDeal` di `kanban.ts` menggunakan `throw new Error` alih-alih mengembalikan status. Jika terjadi gangguan jaringan, ini akan membuat seluruh halaman *Client* *crash* (Layar putih). (Status: *Selesai Diperbaiki*)
- `[x]` **(Fase 2)** **Fitur Hapus Hilang**: Sesuai PRD, *user* harus bisa menghapus *Lead* dan *Aktivitas*, namun fungsi `deleteDeal` dan `deleteActivity` belum dibuat di *backend*. (Status: *Selesai Diperbaiki*)

## 🟡 Menengah (Kesalahan UI/UX)
- `[x]` **(Fase 3)** **Kanban Bisu**: Kegagalan `moveDeal` di Kanban Board tidak memicu peringatan merah (Toast Error), sehingga UI terkesan mengabaikan masalah jaringan. (Status: *Selesai Diperbaiki*)
- `[x]` **(Fase 3)** **Tombol Hapus Ghoib**: Fungsi `deleteDeal` dan `deleteActivity` sudah ada di *Backend*, tetapi tombol UI-nya sama sekali tidak ada di `detail-panel.tsx`. (Status: *Selesai Diperbaiki*)

## 🟢 Rendah (Kosmetik / Refactoring)
- `[x]` **(Fase 1)** **TypeScript Bloat**: Terdapat *interface* duplikat (`DealFull`, `KanbanBoard`) di `src/types/database.ts` yang menggunakan struktur berjenjang (*nested*), padahal implementasi data asli bersifat datar (*flat*). (Status: *Selesai Dibersihkan*)
