import AnimateOnScroll from '../AnimateOnScroll'

const DEFAULT_STATS = [
  { value: '15+', label: "Années d'expérience" },
  { value: '2 400+', label: 'Biens vendus' },
  { value: '98%', label: 'Clients satisfaits' },
  { value: '320+', label: 'Mandats actifs' },
]

export default function StatsSection({ stats }: { stats?: { value: string; label: string }[] | null }) {
  const items = stats?.length ? stats : DEFAULT_STATS
  return (
    <section className="bg-brand-black py-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/10">
          {items.map((s, i) => (
            <AnimateOnScroll key={i} animation="fade-up" delay={i * 100}>
              <div className="px-8 py-14 text-center">
                <div className="font-serif text-5xl font-light text-white tracking-wide mb-3">{s.value}</div>
                <div className="h-px w-6 bg-brand-gold mx-auto mb-3" />
                <div className="text-xs font-medium tracking-[0.2em] uppercase text-white/80">{s.label}</div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
