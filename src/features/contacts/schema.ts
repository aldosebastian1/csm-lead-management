import { z } from 'zod'

export const contactSchema = z.object({
  nama: z.string().min(2, 'Nama minimal 2 karakter').max(100, 'Nama terlalu panjang'),
  phone: z
    .string()
    .min(9, 'Nomor terlalu pendek')
    .max(20, 'Nomor terlalu panjang')
    .regex(/^[0-9+]+$/, 'Hanya boleh berisi angka dan tanda plus (+)'),
  email: z
    .string()
    .email('Format email tidak valid')
    .optional()
    .or(z.literal('')), // Bisa kosong
  alamat: z.string().max(500, 'Alamat terlalu panjang').optional().or(z.literal('')),
  is_business_owner: z.boolean().default(false),
  business_name: z.string().max(100, 'Nama perusahaan terlalu panjang').optional().or(z.literal('')),
})

export type ContactFormValues = z.infer<typeof contactSchema>
