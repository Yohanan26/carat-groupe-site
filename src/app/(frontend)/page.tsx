import { cache } from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import StatsSection from '@/components/sections/StatsSection'
import ServicesSection from '@/components/sections/ServicesSection'
import PropertiesSection from '@/components/sections/PropertiesSection'
import AboutSection from '@/components/sections/AboutSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/Footer'

export const dynamic = 'force-dynamic'

const getData = cache(async function getData() {
  try {
    const payload = await getPayload({ config: configPromise })
    const [siteSettings, propertiesResult, testimonialsResult] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings' }).catch(() => null),
      payload.find({ collection: 'properties', where: { featured: { equals: true } }, limit: 6 }).catch(() => ({ docs: [] })),
      payload.find({ collection: 'testimonials', where: { featured: { equals: true } }, limit: 3 }).catch(() => ({ docs: [] })),
    ])
    return {
      siteSettings,
      properties: propertiesResult.docs,
      testimonials: testimonialsResult.docs,
    }
  } catch {
    return { siteSettings: null, properties: [], testimonials: [] }
  }
})

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings } = await getData()
  const s = siteSettings as any
  return {
    title: s?.seo?.metaTitle || 'Carat Groupe — Immobilier de Luxe Paris',
    description: s?.seo?.metaDescription || "Carat Groupe, agence immobilière de luxe à Paris. Achat, vente, location et gestion de biens d'exception.",
  }
}

export default async function Home() {
  const { siteSettings, properties, testimonials } = await getData()
  const s = siteSettings as any
  return (
    <main>
      <Navbar settings={s?.navbar} />
      <Hero settings={s?.hero} />
      <StatsSection stats={s?.stats} />
      <ServicesSection settings={s?.services} />
      <PropertiesSection properties={properties as any[]} settings={s?.propertiesSection} />
      <AboutSection settings={s?.about} />
      <TestimonialsSection testimonials={testimonials as any[]} settings={s?.testimonialsSection} />
      <ContactSection settings={s?.contact} />
      <Footer footerSettings={s?.footer} contactSettings={s?.contact} />
    </main>
  )
}
