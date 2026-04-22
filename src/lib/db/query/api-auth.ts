import { eq, and } from "drizzle-orm"
import { db } from ".."
import { apiKey } from "../schema/api-auth"

export const findAPIKeyByKey = async (key: string) => {
  const result = await db
    .select()
    .from(apiKey)
    .where(eq(apiKey.key, key))
    .limit(1)

  if (result.length === 0) {
    return null
  }

  return result[0]
}

export const findAPIKeysByUserID = async (userId: string) => {
  const results = await db
    .select()
    .from(apiKey)
    .where(eq(apiKey.ownerId, userId))

  return results
}

export const createAPIKey = async (data: { ownerId: string; key: string; comment?: string | null; expiresAt?: Date | null }) => {
  const result = await db.insert(apiKey).values(data).returning()
  return result[0]
}

export const deleteAPIKey = async (id: string, ownerId: string) => {
  const result = await db
    .delete(apiKey)
    .where(and(eq(apiKey.id, id), eq(apiKey.ownerId, ownerId)))
    .returning()
  return result[0]
}
