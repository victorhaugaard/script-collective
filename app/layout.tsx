import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

// Same typeface as the Script Collective accounting app, so both products share one look.
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://scriptcollective.com'),
  title: 'Script Collective · Creative Studio',
  description:
    'Script Collective is a creative studio in Göteborg making brand films, campaigns, photography, testimonials, graphics and web content for companies. We also build storyset.io.',
  openGraph: {
    title: 'Script Collective · Creative Studio',
    description:
      'Brand films, campaigns, photography, testimonials, graphics and web content for companies.',
    url: 'https://scriptcollective.com',
    siteName: 'Script Collective',
    images: [{ url: '/brand/logo-2026-blue.png', width: 1400, height: 447 }],
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  )
}
