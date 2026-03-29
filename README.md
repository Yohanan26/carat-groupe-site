# Carat Groupe — Site Web

Site vitrine pour l'agence immobilière de luxe Carat Groupe.

## Stack

- **Next.js 15.4.11** (App Router)
- **Payload CMS 3** — Admin accessible sur `/admin`
- **SQLite** — Base de données locale
- **Tailwind CSS v4** — Avec charte graphique Carat Groupe
- **Fonts** — Cormorant Garamond (titres) + Inter (corps)

## Prérequis

- Node.js 18.20+ ou 20+
- npm 9+

## Installation

```bash
cd "Carat Groupe Site"
npm install
```

## Lancer en développement

```bash
npm run dev
```

→ Site : http://localhost:3000
→ Admin CMS : http://localhost:3000/admin

## Peupler la base de données (seed)

À lancer une seule fois après le premier démarrage :

```bash
npm run seed
```

Crée :
- Compte admin : `admin@caratgroupe.com` / `Admin1234!`
- 6 propriétés de démonstration
- 3 témoignages
- Paramètres du site (hero, stats, contact)

## Gérer le contenu depuis l'admin

1. Aller sur http://localhost:3000/admin
2. Se connecter avec les identifiants admin
3. Modifier dans **Paramètres du site** : textes du hero, stats, infos de contact
4. Gérer les **Propriétés**, **Témoignages**, **Équipe** via les collections

## Build de production

```bash
npm run build
npm run start
```

## Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|--------|
| `PAYLOAD_SECRET` | Clé secrète Payload (changer en prod !) | `carat-groupe-secret-key-...` |
| `DATABASE_URI` | Chemin SQLite | `file:./carat-groupe.db` |

## Déploiement

Pour déployer sur Vercel ou autre plateforme, migrer vers PostgreSQL :
1. Remplacer `@payloadcms/db-sqlite` par `@payloadcms/db-postgres`
2. Mettre à jour `DATABASE_URI` avec l'URL PostgreSQL
3. Définir `PAYLOAD_SECRET` comme variable d'environnement sécurisée
