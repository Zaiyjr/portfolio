import { desc, eq } from 'drizzle-orm'
import { useDatabase, type Database } from '../../core/db'
import { messages, type MessageRow, type NewMessageRow } from '../../database/schema'

export function createContactRepository(db: Database = useDatabase()) {
  return {
    async insert(values: NewMessageRow): Promise<MessageRow> {
      const [row] = await db.insert(messages).values(values).returning()
      return row!
    },

    async list(limit = 50): Promise<MessageRow[]> {
      return db.select().from(messages).orderBy(desc(messages.createdAt)).limit(limit)
    },

    async findById(id: string): Promise<MessageRow | undefined> {
      const rows = await db.select().from(messages).where(eq(messages.id, id)).limit(1)
      return rows[0]
    },

    async setReadAt(id: string, readAt: string | null): Promise<MessageRow | undefined> {
      const rows = await db.update(messages).set({ readAt }).where(eq(messages.id, id)).returning()
      return rows[0]
    },
  }
}

export type ContactRepository = ReturnType<typeof createContactRepository>
