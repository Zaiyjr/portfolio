import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createClient, type Client } from '@libsql/client'
import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql'

// Schema is attached in P07 (db schema PR); keep the generic open for now.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Database = LibSQLDatabase<any>

export interface DatabaseConfig {
  url: string
  authToken?: string
}

/** Create a libSQL client + Drizzle instance. Creates the parent folder for file: URLs. */
export function createDatabase({ url, authToken }: DatabaseConfig): { client: Client; db: Database } {
  if (url.startsWith('file:')) {
    mkdirSync(dirname(url.slice('file:'.length)), { recursive: true })
  }
  const client = createClient({ url, authToken: authToken || undefined })
  return { client, db: drizzle(client) }
}

let state: { client: Client; db: Database } | null = null

/** Process-wide database handle configured from private runtime config. */
export function useDatabase(): Database {
  if (!state) {
    const config = useRuntimeConfig()
    const url = (config.databaseUrl as string | undefined) || `file:${join(process.cwd(), 'data', 'portfolio.db')}`
    state = createDatabase({ url, authToken: config.databaseAuthToken as string | undefined })
  }
  return state.db
}
