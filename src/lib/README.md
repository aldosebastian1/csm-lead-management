# Lib Directory (`src/lib`)

Folder ini merupakan pusat untuk fungsionalitas pihak ketiga (*third-party utilities*), konfigurasi global, dan *helper functions*.

## 📐 Aturan & Batasan (Boundaries)

1. **Utilitas Murni:** Semua fungsi di sini tidak boleh menyimpan state lokal (React State) atau merender komponen UI. 
2. **Supabase Client:** Semua instansiasi Supabase (`server.ts` atau `client.ts`) harus berada di `src/lib/supabase/`. Jangan instansiasi ulang klien Supabase di dalam komponen.
3. **`utils.ts`:** File ini disediakan secara khusus oleh Shadcn UI untuk mengeksekusi `cn()` dan utilitas penggabungan CSS lainnya. Jangan menumpuk fungsi-fungsi non-UI di file `utils.ts` ini. Buat file baru (seperti `date-formatter.ts` atau `currency.ts`) jika diperlukan.
