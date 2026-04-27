import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
})

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Obliservatory — Essays on Fintech, Agriculture & Africa',
  description: 'Analytical, insight-driven pieces on fintech, agriculture, sustainability, and technology in Africa.',
  icons: {
    icon: '/observatory.png',
    apple: '/observatory.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#FAFAF9',
  colorScheme: 'light',
  initialScale: 1,
  width: 'device-width',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html 
      lang="en" 
      className={`${playfair.variable} ${inter.variable}`}
      style={{ backgroundColor: '#FAFAF9' }}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
