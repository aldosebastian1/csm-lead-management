'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { contactSchema, type ContactFormValues } from './schema'

export async function createContact(data: ContactFormValues) {
  // 1. Server-side validation
  const parsed = contactSchema.safeParse(data)
  if (!parsed.success) {
    return { error: 'Validasi data gagal. Cek kembali format Anda.' }
  }

  const supabase = await createClient()

  // 2. Get current user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Sesi tidak valid. Silakan login ulang.' }

  // 3. Format payload
  const payload = {
    nama: parsed.data.nama,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    alamat: parsed.data.alamat || null,
    is_business_owner: parsed.data.is_business_owner,
    business_name: parsed.data.business_name || null,
    created_by: user.id,
  }

  // 4. Insert to Supabase
  const { error } = await supabase.from('contacts').insert(payload)

  if (error) {
    // Unique constraint violation for phone
    if (error.code === '23505') {
      return { error: 'Nomor telepon ini sudah terdaftar di sistem.' }
    }
    return { error: 'Terjadi kesalahan saat menyimpan data.' }
  }

  // 5. Revalidate cache
  revalidatePath('/contacts')
  revalidatePath('/dashboard')
  
  return { success: true }
}

export async function updateContact(id: string, data: ContactFormValues) {
  const parsed = contactSchema.safeParse(data)
  if (!parsed.success) {
    return { error: 'Validasi data gagal. Cek kembali format Anda.' }
  }

  const supabase = await createClient()

  const payload = {
    nama: parsed.data.nama,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    alamat: parsed.data.alamat || null,
    is_business_owner: parsed.data.is_business_owner,
    business_name: parsed.data.business_name || null,
  }

  const { error } = await supabase.from('contacts').update(payload).eq('id', id)

  if (error) {
    if (error.code === '23505') return { error: 'Nomor telepon ini sudah terdaftar di sistem.' }
    return { error: 'Terjadi kesalahan saat memperbarui data.' }
  }

  revalidatePath('/contacts')
  revalidatePath('/dashboard')
  
  return { success: true }
}

export async function deleteContact(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase.from('contacts').delete().eq('id', id)
  
  if (error) return { error: 'Gagal menghapus kontak.' }
  
  revalidatePath('/contacts')
  return { success: true }
}
