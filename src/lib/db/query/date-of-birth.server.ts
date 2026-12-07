import { db } from "../index"
import { dateOfBirth } from "../schema/date-of-birth"
import { and, eq } from "drizzle-orm"

export type NewDateOfBirth = typeof dateOfBirth.$inferInsert

export async function createDateOfBirth(data: NewDateOfBirth) {
  const [result] = await db.insert(dateOfBirth).values(data).returning()
  return result
}

export async function findDateOfBirthByUserID(userId: string) {
  return await db
    .select()
    .from(dateOfBirth)
    .where(eq(dateOfBirth.ownerId, userId))
    .orderBy(dateOfBirth.createdAt)
}

export async function deleteDateOfBirth(id: string, userId: string) {
  const [result] = await db
    .delete(dateOfBirth)
    .where(and(eq(dateOfBirth.id, id), eq(dateOfBirth.ownerId, userId)))
    .returning()
  return result
}

export async function updateDateOfBirth(id: string, userId: string, data: Partial<Omit<NewDateOfBirth, 'id' | 'ownerId'>>) {
  const [result] = await db
    .update(dateOfBirth)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(dateOfBirth.id, id), eq(dateOfBirth.ownerId, userId)))
    .returning()
  return result
}
