import { getPayload } from 'payload'
import config from '../../payload.config'

async function seed() {
  const payload = await getPayload({ config })
  console.log('🌱 Seeding...')

  try {
    await payload.create({ collection: 'users', data: { email: 'admin@caratgroupe.com', password: 'Admin1234!' } })
    console.log('✅ Admin créé : admin@caratgroupe.com / Admin1234!')
  } catch {
    console.log('ℹ️  Admin existe déjà')
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      hero: {
        title: "L'Excellence Immobilière",
        subtitle: "Carat Groupe vous accompagne dans l'acquisition, la vente et la gestion de vos biens d'exception à Paris et en Île-de-France.",
        ctaPrimary: 'Découvrir nos biens',
        ctaSecondary: 'Estimation gratuite',
      },
      stats: [
        { value: '15+', label: "Années d'expérience" },
        { value: '2 400+', label: 'Biens vendus' },
        { value: '98%', label: 'Clients satisfaits' },
        { value: '320+', label: 'Mandats actifs' },
      ],
      about: { title: "Une Vision, Un Standard d'Excellence" },
      contact: {
        phone: '+33 1 42 00 00 00',
        email: 'contact@caratgroupe.com',
        address: '12 Avenue Montaigne, 75008 Paris',
        hours: 'Lun–Ven 9h–19h · Sam 10h–17h',
      },
    },
  })
  console.log('✅ Paramètres du site mis à jour')

  for (const t of [
    { author: 'Sophie M.', role: 'Propriétaire · Paris 8e', quote: "Une équipe d'une rare compétence et d'un professionnalisme exemplaire.", featured: true },
    { author: 'Thomas B.', role: 'Investisseur · Neuilly-sur-Seine', quote: "Leur connaissance du marché parisien est incomparable. J'ai pu constituer un patrimoine solide grâce à leurs conseils avisés.", featured: true },
    { author: 'Claire et Pierre D.', role: 'Acquéreurs · Paris 16e', quote: "De la recherche à la signature, Carat Groupe nous a accompagnés avec une attention et une qualité de service remarquable.", featured: true },
  ]) {
    await payload.create({ collection: 'testimonials', data: t })
  }
  console.log('✅ Témoignages créés')

  for (const p of [
    { title: 'Appartement Haussmannien — Champs-Élysées', type: 'vente', status: 'disponible', priceLabel: '2 850 000 €', price: 2850000, location: 'Paris 8e', area: 185, rooms: 6, bedrooms: 3, bathrooms: 2, featured: true },
    { title: 'Penthouse avec Terrasse — Le Marais', type: 'vente', status: 'disponible', priceLabel: '4 200 000 €', price: 4200000, location: 'Paris 4e', area: 240, rooms: 7, bedrooms: 4, bathrooms: 3, featured: true },
    { title: 'Appartement de Prestige — Saint-Germain', type: 'location', status: 'disponible', priceLabel: '8 500 €/mois', price: 8500, location: 'Paris 6e', area: 145, rooms: 5, bedrooms: 3, bathrooms: 2, featured: true },
    { title: 'Maison de Ville — Neuilly-sur-Seine', type: 'vente', status: 'disponible', priceLabel: '3 600 000 €', price: 3600000, location: 'Neuilly-sur-Seine', area: 320, rooms: 9, bedrooms: 5, bathrooms: 4, featured: true },
    { title: 'Studio Luxueux — Trocadéro', type: 'location', status: 'disponible', priceLabel: '2 800 €/mois', price: 2800, location: 'Paris 16e', area: 48, rooms: 2, bedrooms: 1, bathrooms: 1, featured: true },
    { title: 'Appartement Vue Seine — Île Saint-Louis', type: 'vente', status: 'sous-compromis', priceLabel: '1 950 000 €', price: 1950000, location: 'Paris 4e', area: 98, rooms: 4, bedrooms: 2, bathrooms: 1, featured: true },
  ]) {
    await payload.create({ collection: 'properties', data: p as any })
  }
  console.log('✅ Propriétés créées')

  console.log('\n🎉 Seed terminé !')
  console.log('→ http://localhost:3000/admin')
  console.log('→ admin@caratgroupe.com / Admin1234!')
  process.exit(0)
}

seed().catch(err => { console.error(err); process.exit(1) })
