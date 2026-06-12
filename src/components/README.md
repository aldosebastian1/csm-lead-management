# Components Directory (`src/components`)

Folder ini secara eksklusif diperuntukkan bagi **Komponen Shared/Reusable**.

## 📐 Aturan & Batasan (Boundaries)

1. **Komponen Bodoh (Dumb Components):** Sebisa mungkin, komponen di sini harus murni UI, menerima data melalui `props`, dan mengirim event melalui `callbacks`.
2. **Tanpa Logika Bisnis:** Jangan pernah melakukan pemanggilan *database* (Supabase) atau *Server Actions* bisnis di dalam folder ini.
3. **Lokasi Shadcn UI:** Setiap kali Anda menjalankan `npx shadcn add <komponen>`, file akan secara otomatis di-generate ke dalam `src/components/ui/`. **Jangan modifikasi manual** fungsionalitas dasarnya kecuali Anda tahu apa yang Anda lakukan.
4. **Layout Global:** Komponen yang merangkai UI menyeluruh seperti `Sidebar.tsx` dan `Header.tsx` ditempatkan di `src/components/layout/`.
