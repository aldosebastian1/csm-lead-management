import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import './globals.css'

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
  title: 'NexLead — Dual Pipeline CRM',
  description:
    'Sistem manajemen prospek terpadu untuk bisnis Otomotif Chery dan Agensi Web. Satu Dashboard. Dua Bisnis. Nol Fragmentasi.',
  keywords: ['CRM', 'lead management', 'otomotif', 'agensi', 'pipeline'],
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
      <body className="h-full antialiased">{children}</body>
    </html>
  )
}
