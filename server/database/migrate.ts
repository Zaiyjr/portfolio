import { resolve } from 'node:path'
import { migrate } from 'drizzle-orm/libsql/migrator'
import { createDatabase } from '../core/db'

const url = process.env.NUXT_DATABASE_URL || `file:${resolve(process.cwd(), 'data/portfolio.db')}`
const { client, db } = createDatabase({ url, authToken: process.env.NUXT_DATABASE_AUTH_TOKEN })

await migrate(db, { migrationsFolder: resolve(process.cwd(), 'server/database/migrations') })
console.log(`migrations applied to ${url}`)
client.close()
