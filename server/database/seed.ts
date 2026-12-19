import { resolve } from 'node:path'
import { createDatabase } from '../core/db'
import { achievements, projects, siteProfile } from './schema'

/**
 * Idempotent development seed. Real content is authored in the admin dashboard and
 * replaces these placeholders before launch (P24).
 */
const url = process.env.NUXT_DATABASE_URL || `file:${resolve(process.cwd(), 'data/portfolio.db')}`
const { client, db } = createDatabase({ url, authToken: process.env.NUXT_DATABASE_AUTH_TOKEN })

await db
  .insert(siteProfile)
  .values({
    id: 1,
    name: 'Your Name',
    headline: { lo: 'ນັກພັດທະນາຊອບແວ', en: 'Software Developer' },
    bio: {
      lo: 'ແກ້ໄຂຂໍ້ຄວາມນີ້ໃນໜ້າ admin. ຂຽນປະຫວັດຫຍໍ້ຂອງເຈົ້າສອງພາສາ.',
      en: 'Replace this text in the admin dashboard. Write a short bio in both languages.',
    },
    email: 'hello@example.com',
    githubUrl: 'https://github.com/Zaiyjr',
    linkedinUrl: null,
    avatarUrl: null,
  })
  .onConflictDoNothing()

const seedProjects = [
  {
    id: 'seed-project-portfolio',
    slug: 'portfolio-3d',
    title: { lo: 'ພອດຟໂລລິໂອ 3D', en: '3D Portfolio' },
    category: { lo: 'ເວັບໄຊຕ໌', en: 'Web' },
    summary: {
      lo: 'ພອດຟໂລລິໂອສ່ວນຕົວທີ່ສ້າງດ້ວຍ Nuxt 4 ແລະ Drizzle.',
      en: 'Personal portfolio built with Nuxt 4 and Drizzle.',
    },
    description: {
      lo: 'ຕົວຢ່າງຂໍ້ມູນສຳລັບການພັດທະນາ. ແກ້ໄຂ ຫຼື ລຶບໄດ້ໃນໜ້າ admin.',
      en: 'Development sample content. Edit or delete it in the admin dashboard.',
    },
    coverImage: null,
    gallery: [],
    tech: ['Nuxt 4', 'Vue 3', 'Drizzle', 'Cloudflare'],
    demoUrl: null,
    repoUrl: null,
    year: 2026,
    featured: true,
    status: 'published' as const,
    sortOrder: 0,
  },
  {
    id: 'seed-project-sample',
    slug: 'sample-project',
    title: { lo: 'ໂຄງການຕົວຢ່າງ', en: 'Sample Project' },
    category: { lo: 'ເນື້ອຫາຕົວຢ່າງ', en: 'Sample content' },
    summary: {
      lo: 'ຂໍ້ມູນຕົວຢ່າງສຳລັບ dev — ປ່ຽນເປັນໂຄງການຈິງຂອງເຈົ້າ.',
      en: 'Dev placeholder — replace with a real project of yours.',
    },
    description: {
      lo: 'ຂໍ້ມູນຕົວຢ່າງສຳລັບການພັດທະນາ.',
      en: 'Placeholder content for development.',
    },
    coverImage: null,
    gallery: [],
    tech: ['TypeScript'],
    demoUrl: null,
    repoUrl: null,
    year: 2026,
    featured: true,
    status: 'published' as const,
    sortOrder: 1,
  },
]

for (const project of seedProjects) {
  await db.insert(projects).values(project).onConflictDoNothing()
}

await db
  .insert(achievements)
  .values({
    id: 'seed-achievement-sample',
    title: { lo: 'ລາງວັນຕົວຢ່າງ', en: 'Sample achievement' },
    role: { lo: 'ບົດບາດຕົວຢ່າງ', en: 'Sample role' },
    achievement: {
      lo: 'ຂໍ້ມູນຕົວຢ່າງ — ປ່ຽນໃນໜ້າ admin',
      en: 'Placeholder — replace in the admin dashboard',
    },
    year: 2026,
    sortOrder: 0,
  })
  .onConflictDoNothing()

console.log('seed complete')
client.close()
