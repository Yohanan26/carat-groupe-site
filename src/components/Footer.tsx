import LogoCarat from './LogoCarat'

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Nos Biens', href: '#biens' },
  { label: 'Services', href: '#services' },
  { label: 'À Propos', href: '#apropos' },
  { label: 'Contact', href: '#contact' },
]

interface FooterSettings {
  tagline?: string
  instagramUrl?: string
  linkedinUrl?: string
  legalUrl?: string
  privacyUrl?: string
}

interface ContactSettings {
  phone?: string
  email?: string
  address?: string
}

interface FooterProps {
  footerSettings?: FooterSettings | null
  contactSettings?: ContactSettings | null
}

export default function Footer({ footerSettings, contactSettings }: FooterProps) {
  const tagline =
    footerSettings?.tagline ||
    "L'immobilier d'exception à Paris et en Île-de-France. Achat, vente, location, gestion locative."
  const instagramUrl = footerSettings?.instagramUrl || '#'
  const linkedinUrl = footerSettings?.linkedinUrl || '#'
  const phone = contactSettings?.phone || '+33 1 42 00 00 00'
  const email = contactSettings?.email || 'contact@caratgroupe.com'
  const address = contactSettings?.address || '12 Avenue Montaigne, 75008 Paris'

  const socials = [
    { label: 'Instagram', href: instagramUrl },
    { label: 'LinkedIn', href: linkedinUrl },
  ]

  return (
    <footer className="bg-brand-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-20 grid md:grid-cols-12 gap-12 items-start border-b border-white/20">
          <div className="md:col-span-5">
            <LogoCarat variant="light" size="md" />
            <p className="mt-8 text-sm text-white/80 leading-relaxed max-w-xs">{tagline}</p>
            <div className="flex gap-4 mt-8">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-[9px] tracking-[0.3em] uppercase font-medium text-white/70 hover:text-white border border-white/30 hover:border-white px-4 py-2 transition-all duration-300"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <div className="text-xs tracking-[0.35em] uppercase text-white/80 font-medium mb-6">Navigation</div>
            <nav className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="text-sm text-white/70 hover:text-white transition-colors">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs tracking-[0.35em] uppercase text-white/80 font-medium mb-6">Contact</div>
            <div className="space-y-3 text-sm text-white/70">
              <div>{address}</div>
              <div className="pt-1">{phone}</div>
              <div>{email}</div>
            </div>
          </div>
        </div>

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} Carat Groupe. Tous droits réservés.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="text-xs text-white/60 hover:text-white transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
