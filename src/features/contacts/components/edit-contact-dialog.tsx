'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2 } from 'lucide-react'
import { contactSchema, type ContactFormValues } from '../schema'
import { updateContact } from '../actions'
import type { ContactRow } from '../data'

interface EditContactDialogProps {
  contact: ContactRow
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function EditContactDialog({ contact, open, onClose, onSuccess }: EditContactDialogProps) {
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nama: contact.nama,
      phone: contact.phone,
      email: contact.email || '',
      alamat: contact.alamat || '',
      is_business_owner: contact.is_business_owner || false,
      business_name: contact.business_name || '',
    },
  })

  const isBusinessOwner = watch('is_business_owner')

  async function onSubmit(data: ContactFormValues) {
    setLoading(true)
    setServerError(null)

    const res = await updateContact(contact.id, data)

    setLoading(false)
    if (res.error) {
      setServerError(res.error)
    } else {
      onSuccess()
      onClose()
    }
  }

  return (
    <Dialog open={open} onOpenChange={(val) => { if (!val) onClose() }}>
      <DialogContent className="sm:max-w-[425px]" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-card)', borderRadius: 'var(--radius)' }}>
        <DialogHeader>
          <DialogTitle style={{ color: 'var(--text-primary)' }}>Edit Kontak</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="edit-nama" style={{ color: 'var(--text-secondary)' }}>Nama Lengkap <span className="text-red-500">*</span></Label>
            <Input
              id="edit-nama"
              {...register('nama')}
              style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.nama ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
            />
            {errors.nama && <p className="text-[11px] text-red-500">{errors.nama.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-phone" style={{ color: 'var(--text-secondary)' }}>Nomor WhatsApp <span className="text-red-500">*</span></Label>
            <Input
              id="edit-phone"
              {...register('phone')}
              style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.phone ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
            />
            {errors.phone && <p className="text-[11px] text-red-500">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-email" style={{ color: 'var(--text-secondary)' }}>Email (Opsional)</Label>
            <Input
              id="edit-email"
              type="email"
              {...register('email')}
              style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.email ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
            />
            {errors.email && <p className="text-[11px] text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-alamat" style={{ color: 'var(--text-secondary)' }}>Alamat (Opsional)</Label>
            <Input
              id="edit-alamat"
              {...register('alamat')}
              style={{ backgroundColor: 'var(--bg-root)', borderColor: errors.alamat ? 'var(--danger)' : 'var(--border-input)', color: 'var(--text-primary)' }}
            />
          </div>

          <div className="flex items-center gap-2 mt-4">
            <input
              type="checkbox"
              id="edit-is_business_owner"
              {...register('is_business_owner')}
              className="rounded"
              style={{ accentColor: 'var(--text-primary)' }}
            />
            <Label htmlFor="edit-is_business_owner" style={{ color: 'var(--text-secondary)' }}>Pemilik Bisnis (Agensi B2B)</Label>
          </div>

          {isBusinessOwner && (
            <div className="space-y-2 mt-2">
              <Label htmlFor="edit-business_name" style={{ color: 'var(--text-secondary)' }}>Nama Perusahaan</Label>
              <Input
                id="edit-business_name"
                {...register('business_name')}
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
              onClick={onClose}
              disabled={loading}
              style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-input)' }}
            >
              Batal
            </Button>
            <Button type="submit" disabled={loading} style={{ backgroundColor: 'var(--text-primary)', color: 'var(--text-inverted)' }}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
