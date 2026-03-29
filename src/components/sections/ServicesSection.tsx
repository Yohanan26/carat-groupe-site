import AnimateOnScroll from '../AnimateOnScroll'
import { Card, CardContent } from '../ui/card'

const DEFAULT_SERVICES = [
  {
    number: '01',
    title: 'Acquisition',
    description: "Nous identifions les propriétés correspondant à vos critères d'exception et vous accompagnons jusqu'à la signature notariale.",
  },
  {
    number: '02',
    title: 'Vente',
    description: "Valorisation optimale de votre bien, sélection rigoureuse des acquéreurs et négociation experte pour maximiser votre patrimoine.",
  },
  {
    number: '03',
    title: 'Location',
    description: "Un portefeuille de biens d'exception à louer, avec sélection rigoureuse des locataires et gestion des états des lieux.",
  },
  {
    number: '04',
    title: 'Gestion Locative',
    description: "Gestion intégrale de votre patrimoine — loyers, entretien, comptabilité — pour une tranquillité d'esprit totale.",
  },
]

interface ServiceItem {
  number?: string
  title?: string
  description?: string
}

interface ServicesSettings {
  tagline?: string
  sectionTitle?: string
  items?: ServiceItem[]
}

export default function ServicesSection({ settings }: { settings?: ServicesSettings | null }) {
  const tagline = settings?.tagline || 'Expertise'
  const sectionTitle = settings?.sectionTitle || 'Nos Services'
  const services =
    settings?.items && settings.items.length > 0 ? settings.items : DEFAULT_SERVICES

  return (
    <section id="services" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up" className="text-center mb-20">
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="h-px w-12 bg-brand-gold" />
            <span className="text-[9px] tracking-[0.55em] uppercase text-brand-black/40 font-light">{tagline}</span>
            <div className="h-px w-12 bg-brand-gold" />
          </div>
          <h2 className="font-serif font-light text-4xl sm:text-5xl text-brand-black tracking-wide">{sectionTitle}</h2>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <AnimateOnScroll key={s.number ?? i} animation="fade-up" delay={i * 120}>
              <Card className="group relative overflow-hidden border-2 border-brand-black h-full cursor-pointer">
                <div className="absolute inset-0 bg-brand-black origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-in-out" />
                <CardContent className="relative z-10 p-8 h-full flex flex-col">
                  <div className="font-serif text-5xl font-light text-brand-gold mb-5 leading-none">
                    {s.number}
                  </div>
                  <div className="h-px w-8 bg-brand-gold group-hover:w-16 transition-all duration-500 mb-5" />
                  <h3 className="font-serif text-xl text-brand-black group-hover:text-white tracking-wide mb-4 transition-colors duration-300 delay-100">
                    {s.title}
                  </h3>
                  <p className="text-sm text-brand-black/70 group-hover:text-white/80 leading-relaxed flex-1 transition-colors duration-300 delay-100">
                    {s.description}
                  </p>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
