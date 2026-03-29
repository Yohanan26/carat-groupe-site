import type { CollectionConfig } from 'payload'

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: 'Membre', plural: 'Équipe' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'role', 'order'] },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Prénom Nom' },
    { name: 'role', type: 'text', required: true, label: 'Poste' },
    { name: 'bio', type: 'textarea', label: 'Biographie courte' },
    { name: 'photo', type: 'upload', relationTo: 'media', label: 'Photo' },
    { name: 'email', type: 'email', label: 'Email' },
    { name: 'phone', type: 'text', label: 'Téléphone' },
    { name: 'order', type: 'number', defaultValue: 0, label: "Ordre d'affichage" },
  ],
}
