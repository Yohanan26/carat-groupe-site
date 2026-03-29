import Image from 'next/image'
import AnimateOnScroll from '../AnimateOnScroll'
import { Button } from '../ui/button'

const DEFAULT_PARAGRAPHS = [
  "Fondé sur les valeurs d'excellence, de discrétion et d'expertise, Carat Groupe est l'agence immobilière de référence pour les biens d'exception à Paris et en Île-de-France.",
  "Notre équipe de consultants spécialisés vous accompagne dans chaque étape de votre projet, qu'il s'agisse d'une première acquisition ou de l'optimisation d'un patrimoine établi.",
  "Nous croyons que chaque transaction est avant tout une relation de confiance, construite dans la durée.",
]

const DEFAULT_VALUES = [
  { label: 'Excellence', description: 'Standards les plus élevés' },
  { label: 'Discrétion', description: 'Confidentialité absolue' },
  { label: 'Expertise', description: '15 ans de savoir-faire' },
]

interface AboutSettings {
  tagline?: string
  ctaLabel?: string
  title?: string
  paragraphs?: { text?: string }[]
  yearsValue?: string
  yearsLabel?: string
  values?: { label?: string; description?: string }[]
  image?: { url?: string } | null
}

export default function AboutSection({ settings }: { settings?: AboutSettings | null }) {
  const tagline = settings?.tagline || 'À Propos'
  const ctaLabel = settings?.ctaLabel || "Rencontrer l'équipe"
  const imageUrl = settings?.image?.url || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'
  const title = settings?.title || "Une Vision, Un Standard d'Excellence"
  const paragraphs =
    settings?.paragraphs && settings.paragraphs.length > 0
      ? settings.paragraphs.map((p) => p.text).filter(Boolean) as string[]
      : DEFAULT_PARAGRAPHS
  const values =
    settings?.values && settings.values.length > 0 ? settings.values : DEFAULT_VALUES
  const yearsValue = settings?.yearsValue || '15+'
  const yearsLabel = settings?.yearsLabel || "Années d'excellence"

  return (
    <section id="apropos" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <AnimateOnScroll animation="slide-right">
            <div className="relative">
              <div className="absolute top-8 -left-4 h-40 w-0.5 bg-brand-gold z-10" />
              <div className="aspect-[3/4] overflow-hidden">
                <Image
                  src={imageUrl}
                  alt="Carat Groupe"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width:768px) 100vw,50vw"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 bg-brand-black text-white p-7 w-40 z-10">
                <div className="font-serif text-4xl font-light leading-none mb-2">{yearsValue}</div>
                <div className="text-xs font-medium tracking-[0.2em] uppercase text-white/80 leading-snug">{yearsLabel}</div>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-left">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-10 bg-brand-gold" />
              <span className="text-[9px] tracking-[0.55em] uppercase text-brand-black/70 font-medium">{tagline}</span>
            </div>
            <h2 className="font-serif font-light text-4xl sm:text-5xl text-brand-black tracking-wide leading-tight mb-8">
              {title}
            </h2>
            <div className="space-y-5 text-sm text-brand-black leading-relaxed mb-12">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-8 mb-12 pt-8 border-t border-brand-gray">
              {values.map((v, i) => (
                <div key={i}>
                  <div className="h-px w-6 bg-brand-gold mb-4" />
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-black mb-1">{v.label}</div>
                  <div className="text-xs text-brand-black/80 leading-snug">{v.description}</div>
                </div>
              ))}
            </div>

            <a href="#contact">
              <Button variant="default">{ctaLabel}</Button>
            </a>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
