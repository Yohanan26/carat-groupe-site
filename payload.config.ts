import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { Users } from './src/collections/Users'
import { Media } from './src/collections/Media'
import { Properties } from './src/collections/Properties'
import { Testimonials } from './src/collections/Testimonials'
import { Team } from './src/collections/Team'
import { SiteSettings } from './src/globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' — Carat Groupe',
      description: 'Interface de gestion Carat Groupe',
    },
    components: {
      graphics: {
        Logo: '@/components/admin/Logo',
        Icon: '@/components/admin/Icon',
      },
      beforeLogin: ['@/components/admin/BeforeLogin'],
      afterNavLinks: ['@/components/admin/AfterNavLinks'],
    },
  },
  collections: [Users, Media, Properties, Testimonials, Team],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'carat-groupe-secret-key-change-in-prod',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
  sharp,
  upload: { limits: { fileSize: 10000000 } },
})
