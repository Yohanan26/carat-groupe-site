import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Témoignage', plural: 'Témoignages' },
  admin: { useAsTitle: 'author', defaultColumns: ['author', 'role', 'featured'] },
  fields: [
    { name: 'author', type: 'text', required: true, label: 'Nom' },
    { name: 'role', type: 'text', label: 'Rôle / Contexte (ex: Propriétaire · Paris 8e)' },
    { name: 'quote', type: 'textarea', required: true, label: 'Témoignage' },
    { name: 'photo', type: 'upload', relationTo: 'media', label: 'Photo' },
    { name: 'featured', type: 'checkbox', label: "Afficher en page d'accueil", defaultValue: false },
  ],
}
