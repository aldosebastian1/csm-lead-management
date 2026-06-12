-- ============================================================
-- FILE 3: AUTH SYNC FIX (Perbaikan Sistem Login & RLS)
-- Paste file ini di SQL Editor Supabase -> klik Run
-- ============================================================

-- 1. Mengubah get_current_user_id() agar membaca UID dari Supabase Auth secara langsung
--    (Jauh lebih aman dan responsif dibanding mencari email manual)
CREATE OR REPLACE FUNCTION public.get_current_user_id()
RETURNS UUID AS $$
BEGIN
    RETURN auth.uid();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;


-- 2. Membuat fungsi untuk menangkap User Baru dari Supabase Auth
--    (Otomatis meng-copy ID, Email, dan Nama ke tabel public.auth_users)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.auth_users (id, email, display_name, role)
  VALUES (
      new.id, 
      new.email, 
      COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)), 
      'sales'
  )
  ON CONFLICT (id) DO NOTHING;
  
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- 3. Memasang Trigger agar setiap kali ada yang mendaftar / sign-in pertama kali,
--    fungsi di atas langsung dipanggil secara otomatis.
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Selesai! Sistem RLS dan otentikasi Anda sekarang sudah terhubung 100%.
