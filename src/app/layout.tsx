import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Geist_Mono } from 'next/font/google'
import './globals.css'
import { ToastProvider } from '@/components/ui/toast-provider'
import { ThemeProvider } from '@/components/theme-provider'

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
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
      className={`${jakarta.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="h-full antialiased font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ToastProvider>
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
