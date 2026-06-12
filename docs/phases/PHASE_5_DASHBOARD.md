# Fase 5: Metrik & Dashboard (Dashboard Feature)

## 🎯 Tujuan Utama
Menyediakan panel pengambil keputusan tingkat tinggi (*Helicopter View*) melalui metrik krusial bisnis, memberikan wawasan analitik secara sekilas.

## 📋 Daftar Tugas (Task List)

### 1. Komputasi Data Statistik
- `[ ]` Buat fungsi `getDashboardMetrics` di `src/features/dashboard/data.ts`.
- `[ ]` Hitung **Total Leads** (seluruh *deal* aktif).
- `[ ]` Hitung **Win Rate** (persentase *Closed Won* dalam sebulan terakhir).
- `[ ]` Hitung **Average Cycle Time** (rata-rata umur prospek dari *Cold* hingga *Won*).

### 2. Pembuatan Komponen Visual
- `[ ]` Rangkai halaman utama di `src/app/(dashboard)/page.tsx`.
- `[ ]` Buat kumpulan komponen `MetricCard` di `src/features/dashboard/components/metric-cards.tsx`.
- `[ ]` Buat komponen diagram batang (*Bar Chart*) untuk memvisualisasikan prospek per tahapan (*stage*).

### 3. Recent Activity Feed
- `[ ]` Tarik 10 aktivitas terbaru di semua *pipeline* milik *user* dan tampilkan dalam komponen daftar gulir.

## 🕵️ Parameter Audit Kritis
- Periksa efisiensi kueri SQL. Jangan lakukan agregasi di sisi klien (*Client-side*), komputasi berat harus diselesaikan di database (Supabase RPC) atau di *Server Components*.
- Verifikasi akurasi data. Misalnya, jika *Deal* dihapus, pastikan *Win Rate* atau *Total Leads* berubah dengan hitungan yang logis.
