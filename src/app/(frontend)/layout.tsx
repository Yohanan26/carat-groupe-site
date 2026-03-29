import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import '../globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Carat Groupe — Immobilier d'Exception",
  description: "Carat Groupe, agence immobilière de prestige à Paris. Achat, vente, location et gestion de biens d'exception.",
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`frontend-root ${cormorant.variable} ${inter.variable} antialiased font-sans scroll-smooth`}>
      {children}
    </div>
  )
}
