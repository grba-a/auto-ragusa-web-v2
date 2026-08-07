import type { Metadata, Viewport } from 'next'
import { Shell } from '@/components/Shell'
import { hr } from '@/content/hr'
import { baseUrl, site } from '@/lib/site'
import '../globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl()),
  title: hr.meta.title,
  description: hr.meta.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'hr_HR',
    siteName: site.name,
    title: hr.meta.title,
    description: hr.meta.description,
    url: '/',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0e1012',
  colorScheme: 'dark',
}

export default function HrLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="hr">{children}</Shell>
}
