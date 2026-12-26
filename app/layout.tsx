import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import './globals.css'

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600', '700'],
})

const TITLE = 'VoyagerShell'
const DESCRIPTION = 'A configurable workspace for people and agents, built on Herdr Core.'

export const metadata: Metadata = {
  metadataBase: new URL('https://voyagershell.ai'),
  title: { default: TITLE, template: `%s · ${TITLE}` },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://voyagershell.ai',
    siteName: TITLE,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'VoyagerShell' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${mono.variable} font-mono antialiased`}>{children}</body>
    </html>
  )
}
