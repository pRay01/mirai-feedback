import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Mirai Nuts — Rate Our Flavours',
  description:
    'Tried Mirai at the food fest? Rate our flavours, share your feedback, and tell us what you want us to make next.',
  icons: { icon: '/favicon.png' },
  robots: { index: false },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream-50 text-dark-900 font-body antialiased">
        {children}
      </body>
    </html>
  )
}
