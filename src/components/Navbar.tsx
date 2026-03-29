'use client'

import { useState, useEffect } from 'react'
import LogoCarat from './LogoCarat'
import { Button } from './ui/button'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Nos Biens', href: '#biens' },
  { label: 'Services', href: '#services' },
  { label: 'À Propos', href: '#apropos' },
  { label: 'Contact', href: '#contact' },
]

interface NavbarSettings {
  contactButtonLabel?: string
}

export default function Navbar({ settings }: { settings?: NavbarSettings | null }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const contactLabel = settings?.contactButtonLabel || 'Nous contacter'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/98 backdrop-blur-md border-b border-brand-gray shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        <a href="#accueil" className="shrink-0">
          <LogoCarat variant={scrolled ? 'dark' : 'light'} size="sm" />
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[10px] tracking-[0.25em] uppercase font-medium transition-colors duration-300 hover:opacity-60 ${scrolled ? 'text-brand-black' : 'text-white'}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="hidden md:block">
          <Button variant={scrolled ? 'outline' : 'outline-white'} size="sm">
            {contactLabel}
          </Button>
        </a>

        <button
          className={`md:hidden p-1 ${scrolled ? 'text-brand-black' : 'text-white'}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-brand-gray">
          <nav className="px-6 py-6 flex flex-col">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[10px] tracking-[0.25em] uppercase font-medium text-brand-black py-4 border-b border-brand-gray last:border-0 hover:text-brand-gold transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-5">
              <Button variant="default" className="w-full">{contactLabel}</Button>
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
