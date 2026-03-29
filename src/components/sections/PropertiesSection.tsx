'use client'

import { useState } from 'react'
import PropertyCard from '../PropertyCard'
import AnimateOnScroll from '../AnimateOnScroll'
import { Button } from '../ui/button'

const FALLBACK: PropertyItem[] = [
  { id: '1', title: 'Appartement Haussmannien — Champs-Élysées', type: 'vente', status: 'disponible', priceLabel: '2 850 000 €', location: 'Paris 8e', area: 185, rooms: 6, bedrooms: 3, bathrooms: 2, imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80' },
  { id: '2', title: 'Penthouse avec Terrasse — Le Marais', type: 'vente', status: 'disponible', priceLabel: '4 200 000 €', location: 'Paris 4e', area: 240, rooms: 7, bedrooms: 4, bathrooms: 3, imageUrl: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80' },
  { id: '3', title: 'Appartement de Prestige — Saint-Germain', type: 'location', status: 'disponible', priceLabel: '8 500 €/mois', location: 'Paris 6e', area: 145, rooms: 5, bedrooms: 3, bathrooms: 2, imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80' },
  { id: '4', title: 'Maison de Ville — Neuilly-sur-Seine', type: 'vente', status: 'disponible', priceLabel: '3 600 000 €', location: 'Neuilly-sur-Seine', area: 320, rooms: 9, bedrooms: 5, bathrooms: 4, imageUrl: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80' },
  { id: '5', title: 'Studio Luxueux — Trocadéro', type: 'location', status: 'disponible', priceLabel: '2 800 €/mois', location: 'Paris 16e', area: 48, rooms: 2, bedrooms: 1, bathrooms: 1, imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80' },
  { id: '6', title: "Appartement Vue Seine — Île Saint-Louis", type: 'vente', status: 'sous-compromis', priceLabel: '1 950 000 €', location: 'Paris 4e', area: 98, rooms: 4, bedrooms: 2, bathrooms: 1, imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80' },
]

interface PropertyItem {
  id: string
  title: string
  type: 'vente' | 'location'
  status: string
  priceLabel?: string
  location?: string
  area?: number
  rooms?: number
  bedrooms?: number
  bathrooms?: number
  imageUrl?: string
  mainImage?: { url?: string }
}

type Filter = 'all' | 'vente' | 'location'

interface PropertiesSectionSettings {
  tagline?: string
  sectionTitle?: string
  ctaLabel?: string
  filterAll?: string
  filterSale?: string
  filterRent?: string
}

export default function PropertiesSection({ properties, settings }: { properties?: PropertyItem[], settings?: PropertiesSectionSettings | null }) {
  const tagline = settings?.tagline || 'Sélection'
  const sectionTitle = settings?.sectionTitle || "Nos Biens d'Exception"
  const ctaLabel = settings?.ctaLabel || 'Voir tous nos biens'
  const filterLabels = { all: settings?.filterAll || 'Tous', vente: settings?.filterSale || 'À Vendre', location: settings?.filterRent || 'À Louer' }
  const [filter, setFilter] = useState<Filter>('all')
  const items = properties?.length ? properties : FALLBACK
  const filtered = filter === 'all' ? items : items.filter(p => p.type === filter)

  return (
    <section id="biens" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimateOnScroll animation="fade-up" className="text-center mb-14">
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="h-px w-12 bg-brand-gold" />
            <span className="text-[9px] tracking-[0.55em] uppercase text-brand-black/70 font-medium">{tagline}</span>
            <div className="h-px w-12 bg-brand-gold" />
          </div>
          <h2 className="font-serif font-light text-4xl sm:text-5xl text-brand-black tracking-wide mb-10">
            {sectionTitle}
          </h2>
          <div className="flex items-center justify-center gap-2">
            {(['all', 'vente', 'location'] as Filter[]).map(f => (
              <Button key={f} onClick={() => setFilter(f)} variant={filter === f ? 'default' : 'ghost'} size="sm">
                {filterLabels[f]}
              </Button>
            ))}
          </div>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <AnimateOnScroll key={p.id} animation="fade-up" delay={i * 80}>
              <PropertyCard
                title={p.title}
                type={p.type}
                status={p.status}
                priceLabel={p.priceLabel}
                location={p.location}
                area={p.area}
                rooms={p.rooms}
                bedrooms={p.bedrooms}
                bathrooms={p.bathrooms}
                imageUrl={p.mainImage?.url || p.imageUrl}
              />
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll animation="fade-up" className="text-center mt-14">
          <a href="#contact">
            <Button variant="outline">{ctaLabel}</Button>
          </a>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
