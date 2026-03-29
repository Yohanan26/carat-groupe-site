import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Paramètres du site',
  admin: { group: 'Configuration' },
  fields: [

    // ─── NAVIGATION ───────────────────────────────────────────────────────────
    {
      name: 'navbar', type: 'group', label: 'Navigation',
      fields: [
        { name: 'contactButtonLabel', type: 'text', label: 'Bouton contact', defaultValue: 'Nous contacter' },
      ],
    },

    // ─── HERO ─────────────────────────────────────────────────────────────────
    {
      name: 'hero', type: 'group', label: 'Section Hero',
      fields: [
        { name: 'tagline', type: 'text', label: 'Accroche (ex: Carat Groupe · Paris)', defaultValue: 'Carat Groupe · Paris' },
        { name: 'title', type: 'text', label: 'Titre principal', defaultValue: "L'Excellence\nImmobilière" },
        { name: 'subtitle', type: 'textarea', label: 'Sous-titre', defaultValue: "Carat Groupe vous accompagne dans l'acquisition, la vente et la gestion de vos biens d'exception à Paris et en Île-de-France." },
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Image de fond' },
        { name: 'ctaPrimary', type: 'text', label: 'Bouton principal', defaultValue: 'Découvrir nos biens' },
        { name: 'ctaSecondary', type: 'text', label: 'Bouton secondaire', defaultValue: 'Estimation gratuite' },
        { name: 'scrollLabel', type: 'text', label: 'Label "défiler"', defaultValue: 'Défiler' },
      ],
    },

    // ─── CHIFFRES CLÉS ────────────────────────────────────────────────────────
    {
      name: 'stats', type: 'array', label: 'Chiffres clés',
      fields: [
        { name: 'value', type: 'text', label: 'Valeur (ex: 15+)' },
        { name: 'label', type: 'text', label: "Label (ex: Années d'expérience)" },
      ],
    },

    // ─── SERVICES ─────────────────────────────────────────────────────────────
    {
      name: 'services', type: 'group', label: 'Section Services',
      fields: [
        { name: 'tagline', type: 'text', label: 'Accroche', defaultValue: 'Expertise' },
        { name: 'sectionTitle', type: 'text', label: 'Titre de la section', defaultValue: 'Nos Services' },
        {
          name: 'items', type: 'array', label: 'Services',
          fields: [
            { name: 'number', type: 'text', label: 'Numéro (ex: 01)' },
            { name: 'title', type: 'text', label: 'Titre du service' },
            { name: 'description', type: 'textarea', label: 'Description' },
          ],
        },
      ],
    },

    // ─── BIENS ────────────────────────────────────────────────────────────────
    {
      name: 'propertiesSection', type: 'group', label: 'Section Biens',
      fields: [
        { name: 'tagline', type: 'text', label: 'Accroche', defaultValue: 'Sélection' },
        { name: 'sectionTitle', type: 'text', label: 'Titre', defaultValue: "Nos Biens d'Exception" },
        { name: 'ctaLabel', type: 'text', label: 'Bouton "voir tous"', defaultValue: 'Voir tous nos biens' },
        { name: 'filterAll', type: 'text', label: 'Filtre "Tous"', defaultValue: 'Tous' },
        { name: 'filterSale', type: 'text', label: 'Filtre "Vente"', defaultValue: 'À Vendre' },
        { name: 'filterRent', type: 'text', label: 'Filtre "Location"', defaultValue: 'À Louer' },
      ],
    },

    // ─── À PROPOS ─────────────────────────────────────────────────────────────
    {
      name: 'about', type: 'group', label: 'Section À Propos',
      fields: [
        { name: 'tagline', type: 'text', label: 'Accroche', defaultValue: 'À Propos' },
        { name: 'title', type: 'text', label: 'Titre', defaultValue: "Une Vision, Un Standard d'Excellence" },
        {
          name: 'paragraphs', type: 'array', label: 'Paragraphes',
          fields: [
            { name: 'text', type: 'textarea', label: 'Texte' },
          ],
        },
        { name: 'yearsValue', type: 'text', label: "Nombre d'années", defaultValue: '15+' },
        { name: 'yearsLabel', type: 'text', label: "Label années", defaultValue: "Années d'excellence" },
        {
          name: 'values', type: 'array', label: 'Valeurs (Excellence, Discrétion…)',
          fields: [
            { name: 'label', type: 'text', label: 'Valeur' },
            { name: 'description', type: 'text', label: 'Sous-titre' },
          ],
        },
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Image' },
        { name: 'ctaLabel', type: 'text', label: 'Bouton CTA', defaultValue: "Rencontrer l'équipe" },
      ],
    },

    // ─── TÉMOIGNAGES ──────────────────────────────────────────────────────────
    {
      name: 'testimonialsSection', type: 'group', label: 'Section Témoignages',
      fields: [
        { name: 'tagline', type: 'text', label: 'Accroche', defaultValue: 'Témoignages' },
        { name: 'sectionTitle', type: 'text', label: 'Titre', defaultValue: 'Ce que disent nos clients' },
      ],
    },

    // ─── CONTACT ──────────────────────────────────────────────────────────────
    {
      name: 'contact', type: 'group', label: 'Section Contact',
      fields: [
        { name: 'tagline', type: 'text', label: 'Accroche', defaultValue: 'Contact' },
        { name: 'sectionTitle', type: 'text', label: 'Titre de la section', defaultValue: 'Parlons de votre projet' },
        { name: 'phone', type: 'text', label: 'Téléphone', defaultValue: '+33 1 42 00 00 00' },
        { name: 'email', type: 'email', label: 'Email', defaultValue: 'contact@caratgroupe.com' },
        { name: 'address', type: 'text', label: 'Adresse', defaultValue: '12 Avenue Montaigne, 75008 Paris' },
        { name: 'hours', type: 'text', label: 'Horaires', defaultValue: 'Lun–Ven 9h–19h · Sam 10h–17h' },
        { name: 'submitLabel', type: 'text', label: 'Bouton envoi formulaire', defaultValue: 'Envoyer le message' },
      ],
    },

    // ─── FOOTER ───────────────────────────────────────────────────────────────
    {
      name: 'footer', type: 'group', label: 'Footer',
      fields: [
        {
          name: 'tagline', type: 'textarea', label: 'Texte descriptif',
          defaultValue: "L'immobilier d'exception à Paris et en Île-de-France. Achat, vente, location, gestion locative.",
        },
        { name: 'instagramUrl', type: 'text', label: 'URL Instagram', defaultValue: '#' },
        { name: 'linkedinUrl', type: 'text', label: 'URL LinkedIn', defaultValue: '#' },
        { name: 'legalUrl', type: 'text', label: 'URL Mentions légales', defaultValue: '#' },
        { name: 'privacyUrl', type: 'text', label: 'URL Politique de confidentialité', defaultValue: '#' },
      ],
    },

    // ─── SEO ──────────────────────────────────────────────────────────────────
    {
      name: 'seo', type: 'group', label: 'SEO',
      fields: [
        { name: 'metaTitle', type: 'text', label: 'Titre (balise title)', defaultValue: 'Carat Groupe — Immobilier de Luxe Paris' },
        { name: 'metaDescription', type: 'textarea', label: 'Description (meta description)', defaultValue: "Carat Groupe, agence immobilière de luxe à Paris. Achat, vente, location et gestion de biens d'exception." },
      ],
    },

  ],
}
