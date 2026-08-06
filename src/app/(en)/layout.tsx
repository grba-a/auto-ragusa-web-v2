import type { Metadata, Viewport } from 'next'
import { Shell } from '@/components/Shell'
import { en } from '@/content/en'
import { baseUrl, site } from '@/lib/site'
import { languageAlternates } from '@/lib/routes'
import '../globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl()),
  title: en.meta.title,
  description: en.meta.description,
  applicationName: site.name,
  alternates: { canonical: '/en', languages: languageAlternates },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    alternateLocale: ['hr_HR'],
    siteName: site.name,
    title: en.meta.title,
    description: en.meta.description,
    url: '/en',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0e1012',
  colorScheme: 'dark',
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>
}
