'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2 } from 'lucide-react'
import { contactSchema, type ContactFormValues } from '../schema'
import { createContact } from '../actions'

export default function ContactDialog() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nama: '',
      phone: '',
      email: '',
      alamat: '',
      is_business_owner: false,
      business_name: '',
    },
  })

  const isBusinessOwner = watch('is_business_owner')

  useEffect(() => {
    // Listen to custom event from Header
    function onOpen() { setOpen(true) }
    window.addEventListener('open-add-lead-modal', onOpen)
    window.addEventListener('open-add-contact-modal', onOpen)
    return () => {
      window.removeEventListener('open-add-lead-modal', onOpen)
      window.removeEventListener('open-add-contact-modal', onOpen)
    }
  }, [])

  async function onSubmit(data: ContactFormValues) {
    setLoading(true)
    setServerError(null)

    const res = await createContact(data)

    setLoading(false)
    if (res.error) {
      setServerError(res.error)
    } else {
      setOpen(false)
      reset()
      // You could use sonner toast here if available: toast.success('Kontak berhasil ditambahkan')
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-card)', borderRadius: 'var(--radius)' }}>
        <DialogHeader>
          <DialogTitle style={{ color: 'var(--text-primary)' }}>Tambah Kontak Baru</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="nama" style={{ color: 'var(--text-secondary)' }}>Nama Lengkap <span className="text-red-500">*</span></Label>
            <Input
              id="nama"
              {...register('nama')}
              placeholder="Budi Santoso"
              style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.nama ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
            />
            {errors.nama && <p className="text-[11px] text-red-500">{errors.nama.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" style={{ color: 'var(--text-secondary)' }}>Nomor WhatsApp <span className="text-red-500">*</span></Label>
            <Input
              id="phone"
              {...register('phone')}
              placeholder="081234567890"
              style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.phone ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
            />
            {errors.phone && <p className="text-[11px] text-red-500">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" style={{ color: 'var(--text-secondary)' }}>Email (Opsional)</Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              placeholder="budi@example.com"
              style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.email ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
            />
            {errors.email && <p className="text-[11px] text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="alamat" style={{ color: 'var(--text-secondary)' }}>Alamat (Opsional)</Label>
            <Input
              id="alamat"
              {...register('alamat')}
              placeholder="Jl. Sudirman No. 1"
              style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.alamat ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
            />
          </div>

          <div className="flex items-center gap-2 mt-4">
            <input
              type="checkbox"
              id="is_business_owner"
              {...register('is_business_owner')}
              className="rounded"
              style={{ accentColor: 'var(--text-primary)' }}
            />
            <Label htmlFor="is_business_owner" style={{ color: 'var(--text-secondary)' }}>Pemilik Bisnis (Agensi B2B)</Label>
          </div>

          {isBusinessOwner && (
            <div className="space-y-2 mt-2">
              <Label htmlFor="business_name" style={{ color: 'var(--text-secondary)' }}>Nama Perusahaan</Label>
              <Input
                id="business_name"
                {...register('business_name')}
                placeholder="PT Sukses Makmur"
                style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.business_name ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
              />
            </div>
          )}

          {serverError && (
            <div className="p-2.5 rounded bg-red-500/10 border border-red-500/20">
              <p className="text-[11px] font-medium text-red-500">{serverError}</p>
            </div>
          )}

          <div className="pt-4 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
              style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-input)' }}
            >
              Batal
            </Button>
            <Button type="submit" disabled={loading} style={{ backgroundColor: 'var(--text-primary)', color: 'var(--text-inverted)' }}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Simpan Kontak
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
