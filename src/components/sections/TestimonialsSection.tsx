import AnimateOnScroll from '../AnimateOnScroll'
import { Card, CardContent } from '../ui/card'

interface Testimonial {
  id: string
  author: string
  role?: string
  quote: string
}

const FALLBACK: Testimonial[] = [
  { id: '1', author: 'Sophie M.', role: 'Propriétaire · Paris 8e', quote: "Une équipe d'une rare compétence et d'un professionnalisme exemplaire. Carat Groupe a su valoriser mon appartement bien au-delà de mes espérances." },
  { id: '2', author: 'Thomas B.', role: 'Investisseur · Neuilly-sur-Seine', quote: "Leur connaissance du marché parisien est incomparable. J'ai pu constituer un patrimoine solide grâce à leurs conseils avisés." },
  { id: '3', author: 'Claire et Pierre D.', role: 'Acquéreurs · Paris 16e', quote: "De la recherche à la signature, Carat Groupe nous a accompagnés avec une attention et une qualité de service qui nous a séduits dès le premier instant." },
]

interface TestimonialsSectionSettings {
  tagline?: string
  sectionTitle?: string
}

export default function TestimonialsSection({ testimonials, settings }: { testimonials?: Testimonial[], settings?: TestimonialsSectionSettings | null }) {
  const tagline = settings?.tagline || 'Témoignages'
  const sectionTitle = settings?.sectionTitle || 'Ce que disent nos clients'
  const items = testimonials?.length ? testimonials : FALLBACK
  return (
    <section className="py-28 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up" className="text-center mb-20">
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="h-px w-12 bg-brand-gold" />
            <span className="text-[9px] tracking-[0.55em] uppercase text-brand-black/70 font-medium">{tagline}</span>
            <div className="h-px w-12 bg-brand-gold" />
          </div>
          <h2 className="font-serif font-light text-4xl sm:text-5xl text-brand-black tracking-wide">
            {sectionTitle}
          </h2>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <AnimateOnScroll key={t.id} animation="fade-up" delay={i * 120}>
              <Card className="bg-white border border-brand-gray h-full hover:shadow-lg transition-shadow duration-500">
                <CardContent className="p-10 h-full flex flex-col">
                  <div className="font-serif text-7xl leading-none text-brand-gold mb-4 -mt-2">&ldquo;</div>
                  <p className="text-sm text-brand-black leading-relaxed mb-8 italic flex-1">{t.quote}</p>
                  <div>
                    <div className="h-px w-8 bg-brand-gold mb-4" />
                    <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-black">{t.author}</div>
                    {t.role && <div className="text-xs text-brand-black/70 mt-1">{t.role}</div>}
                  </div>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
