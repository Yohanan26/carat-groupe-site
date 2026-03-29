import Image from 'next/image'
import AnimateOnScroll from '../AnimateOnScroll'
import { Button } from '../ui/button'
import { ChevronDown } from 'lucide-react'

interface HeroSettings {
  tagline?: string
  title?: string
  subtitle?: string
  image?: { url?: string } | null
  ctaPrimary?: string
  ctaSecondary?: string
  scrollLabel?: string
}

export default function Hero({ settings }: { settings?: HeroSettings | null }) {
  const imageUrl = settings?.image?.url || 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&q=80'
  const tagline = settings?.tagline || 'Carat Groupe · Paris'
  const title = settings?.title || "L'Excellence\nImmobilière"
  const subtitle = settings?.subtitle || "Carat Groupe vous accompagne dans l'acquisition, la vente et la gestion de vos biens d'exception à Paris et en Île-de-France."
  const ctaPrimary = settings?.ctaPrimary || 'Découvrir nos biens'
  const ctaSecondary = settings?.ctaSecondary || 'Estimation gratuite'
  const scrollLabel = settings?.scrollLabel || 'Défiler'

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image src={imageUrl} alt="Carat Groupe" fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <AnimateOnScroll animation="fade-in" delay={0}>
          <div className="flex items-center justify-center gap-5 mb-10">
            <div className="h-px w-16 bg-brand-gold" />
            <span className="text-[9px] tracking-[0.6em] uppercase text-white/80 font-medium">{tagline}</span>
            <div className="h-px w-16 bg-brand-gold" />
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll animation="fade-up" delay={200}>
          <h1 className="font-serif font-light text-5xl sm:text-7xl md:text-8xl lg:text-[100px] tracking-wide leading-[1.05] mb-10 whitespace-pre-line">
            {title}
          </h1>
        </AnimateOnScroll>

        <AnimateOnScroll animation="fade-up" delay={400}>
          <p className="text-white text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-14 tracking-wide font-medium">
            {subtitle}
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll animation="fade-up" delay={600}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#biens">
              <Button variant="gold" size="lg">{ctaPrimary}</Button>
            </a>
            <a href="#contact">
              <Button variant="outline-white" size="lg">{ctaSecondary}</Button>
            </a>
          </div>
        </AnimateOnScroll>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/80 animate-float">
        <span className="text-[8px] tracking-[0.45em] uppercase font-medium">{scrollLabel}</span>
        <ChevronDown size={16} strokeWidth={1} />
      </div>
    </section>
  )
}
