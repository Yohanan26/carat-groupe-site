'use client'

import { useState } from 'react'
import AnimateOnScroll from '../AnimateOnScroll'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const DEFAULT = {
  phone: '+33 1 42 00 00 00',
  email: 'contact@caratgroupe.com',
  address: '12 Avenue Montaigne, 75008 Paris',
  hours: 'Lun–Ven 9h–19h · Sam 10h–17h',
}

interface ContactSettings {
  tagline?: string
  sectionTitle?: string
  submitLabel?: string
  phone?: string
  email?: string
  address?: string
  hours?: string
}

export default function ContactSection({ settings }: { settings?: ContactSettings | null }) {
  const tagline = settings?.tagline || 'Contact'
  const sectionTitle = settings?.sectionTitle || 'Parlons de votre projet'
  const submitLabel = settings?.submitLabel || 'Envoyer le message'
  const c = {
    phone: settings?.phone || DEFAULT.phone,
    email: settings?.email || DEFAULT.email,
    address: settings?.address || DEFAULT.address,
    hours: settings?.hours || DEFAULT.hours,
  }

  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const submit = async (e: { preventDefault(): void }) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1000))
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    setStatus('sent')
  }

  const contactItems = [
    { icon: Phone, label: 'Téléphone', value: c.phone },
    { icon: Mail, label: 'Email', value: c.email },
    { icon: MapPin, label: 'Adresse', value: c.address },
    { icon: Clock, label: 'Horaires', value: c.hours },
  ]

  return (
    <section id="contact" className="py-28 bg-white">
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

        <div className="grid lg:grid-cols-5 gap-20 items-start">
          <AnimateOnScroll animation="slide-right" className="lg:col-span-2 space-y-8">
            {contactItems.map(item => (
              <div key={item.label} className="flex gap-5">
                <div className="w-10 h-10 border-2 border-brand-black flex items-center justify-center shrink-0">
                  <item.icon size={13} strokeWidth={2} className="text-brand-gold" />
                </div>
                <div>
                  <div className="text-[9px] tracking-[0.35em] uppercase text-brand-black/70 font-medium mb-1">{item.label}</div>
                  <div className="text-sm font-medium text-brand-black">{item.value}</div>
                </div>
              </div>
            ))}
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-left" className="lg:col-span-3">
            {status === 'sent' ? (
              <div className="text-center py-20">
                <div className="h-px w-12 bg-brand-gold mx-auto mb-8" />
                <h3 className="font-serif text-3xl text-brand-black mb-4">Message envoyé</h3>
                <p className="text-sm text-brand-black mb-10 max-w-sm mx-auto leading-relaxed">
                  Nous vous répondrons dans les plus brefs délais.
                </p>
                <Button variant="outline" onClick={() => setStatus('idle')}>
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-10">
                <div className="grid sm:grid-cols-2 gap-10">
                  <div className="space-y-2">
                    <label className="text-xs tracking-[0.2em] uppercase text-brand-black font-medium">Prénom Nom *</label>
                    <Input type="text" placeholder="Jean Dupont" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs tracking-[0.2em] uppercase text-brand-black font-medium">Email *</label>
                    <Input type="email" placeholder="jean@exemple.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-10">
                  <div className="space-y-2">
                    <label className="text-xs tracking-[0.2em] uppercase text-brand-black font-medium">Téléphone</label>
                    <Input type="tel" placeholder="+33 6 00 00 00 00" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs tracking-[0.2em] uppercase text-brand-black font-medium">Objet</label>
                    <Input type="text" placeholder="Achat, vente, location..." value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs tracking-[0.2em] uppercase text-brand-black font-medium">Votre message *</label>
                  <Textarea placeholder="Décrivez votre projet..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required />
                </div>
                <Button type="submit" disabled={status === 'sending'} variant="default" size="lg">
                  {status === 'sending' ? 'Envoi en cours...' : submitLabel}
                </Button>
              </form>
            )}
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
