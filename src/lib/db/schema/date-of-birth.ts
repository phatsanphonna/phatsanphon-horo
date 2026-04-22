import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core"
import { user } from "./auth"
import { createId } from "@paralleldrive/cuid2"

export const dateOfBirth = pgTable("date_of_birth", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  ownerId: text()
    .references(() => user.id, { onDelete: "cascade" })
    .notNull(),
  name: text().notNull(),
  year: integer().notNull(),
  month: integer().notNull(),
  day: integer("day").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})
