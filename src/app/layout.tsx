import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import './globals.css'
import { ToastProvider } from '@/frontend/components/ui/toast-provider'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'NexLead — Dual Pipeline CRM',
    template: '%s — NexLead',
  },
  description:
    'Sistem manajemen prospek terpadu untuk bisnis Otomotif Chery dan Agensi Web. Satu Dashboard. Dua Bisnis. Nol Fragmentasi.',
  keywords: ['CRM', 'lead management', 'otomotif', 'agensi', 'pipeline'],
  openGraph: {
    title: 'NexLead — Dual Pipeline CRM',
    description: 'Satu Dashboard. Dua Bisnis. Nol Fragmentasi.',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${geistMono.variable} h-full`}
    >
      <body className="h-full antialiased">
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  )
}
