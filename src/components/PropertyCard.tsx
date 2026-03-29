import Image from 'next/image'
import { MapPin, Maximize2, BedDouble, Bath } from 'lucide-react'
import { Card, CardContent, CardFooter } from './ui/card'
import { Badge } from './ui/badge'

interface PropertyCardProps {
  title: string
  type: 'vente' | 'location'
  status?: string
  priceLabel?: string
  location?: string
  area?: number
  rooms?: number
  bedrooms?: number
  bathrooms?: number
  imageUrl?: string
}

export default function PropertyCard({
  title, type, status = 'disponible', priceLabel, location, area, rooms, bedrooms, bathrooms, imageUrl,
}: PropertyCardProps) {
  const fallback = type === 'vente'
    ? 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80'
    : 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80'

  const statusLabel =
    status === 'sous-compromis' ? 'Sous compromis' :
    status === 'vendu' ? 'Vendu' :
    status === 'loue' ? 'Loué' : null

  return (
    <Card className="group overflow-hidden border border-brand-gray hover:shadow-2xl hover:border-transparent transition-all duration-500">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-gray">
        <Image
          src={imageUrl || fallback}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width:768px) 100vw,(max-width:1200px) 50vw,33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge variant={type === 'vente' ? 'black' : 'gold'}>
            {type === 'vente' ? 'Vente' : 'Location'}
          </Badge>
          {statusLabel && <Badge variant="white">{statusLabel}</Badge>}
        </div>
      </div>

      <CardContent className="p-5 border-b border-brand-gray">
        {priceLabel && (
          <div className="font-serif text-2xl text-brand-black mb-1 tracking-wide">{priceLabel}</div>
        )}
        <h3 className="text-sm font-medium tracking-wide text-brand-black mb-3 leading-snug">{title}</h3>
        {location && (
          <div className="flex items-center gap-1.5 text-brand-black/70">
            <MapPin size={11} strokeWidth={2} />
            <span className="text-xs font-medium tracking-wide">{location}</span>
          </div>
        )}
      </CardContent>

      {(area || rooms || bedrooms || bathrooms) && (
        <CardFooter className="px-5 py-3 gap-5 text-brand-black/70">
          {area && (
            <div className="flex items-center gap-1.5">
              <Maximize2 size={11} strokeWidth={2} />
              <span className="text-xs font-medium">{area} m²</span>
            </div>
          )}
          {rooms && <span className="text-xs font-medium">{rooms} pièces</span>}
          {bedrooms && (
            <div className="flex items-center gap-1.5">
              <BedDouble size={11} strokeWidth={2} />
              <span className="text-xs font-medium">{bedrooms}</span>
            </div>
          )}
          {bathrooms && (
            <div className="flex items-center gap-1.5">
              <Bath size={11} strokeWidth={2} />
              <span className="text-xs font-medium">{bathrooms}</span>
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  )
}
