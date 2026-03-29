import type { CollectionConfig } from 'payload'

export const Properties: CollectionConfig = {
  slug: 'properties',
  labels: { singular: 'Propriété', plural: 'Propriétés' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'priceLabel', 'location', 'status'],
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Titre' },
    { name: 'slug', type: 'text', label: 'Slug URL', admin: { position: 'sidebar' } },
    {
      name: 'type', type: 'select', required: true, label: 'Type',
      options: [
        { label: 'Vente', value: 'vente' },
        { label: 'Location', value: 'location' },
      ],
    },
    {
      name: 'status', type: 'select', label: 'Statut', defaultValue: 'disponible',
      options: [
        { label: 'Disponible', value: 'disponible' },
        { label: 'Sous compromis', value: 'sous-compromis' },
        { label: 'Vendu', value: 'vendu' },
        { label: 'Loué', value: 'loue' },
      ],
    },
    { name: 'priceLabel', type: 'text', label: "Prix affiché (ex: 1 250 000 €)" },
    { name: 'price', type: 'number', label: 'Prix (pour le tri)' },
    { name: 'location', type: 'text', label: 'Ville / Quartier' },
    { name: 'area', type: 'number', label: 'Surface (m²)' },
    { name: 'rooms', type: 'number', label: 'Pièces' },
    { name: 'bedrooms', type: 'number', label: 'Chambres' },
    { name: 'bathrooms', type: 'number', label: 'Salles de bain' },
    { name: 'floor', type: 'text', label: 'Étage' },
    { name: 'description', type: 'richText', label: 'Description' },
    { name: 'mainImage', type: 'upload', relationTo: 'media', label: 'Image principale' },
    {
      name: 'images', type: 'array', label: 'Galerie photos',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'alt', type: 'text' },
      ],
    },
    {
      name: 'features', type: 'array', label: 'Caractéristiques',
      fields: [{ name: 'feature', type: 'text', label: 'Caractéristique' }],
    },
    { name: 'featured', type: 'checkbox', label: "Mettre en avant (page d'accueil)", defaultValue: false },
  ],
}
