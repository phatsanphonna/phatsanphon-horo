import { pgTable, text, timestamp } from "drizzle-orm/pg-core"
import { user } from "./auth"
import { createId } from "@paralleldrive/cuid2"

// unused since the public API was removed; kept so db:push does not drop the table
export const apiKey = pgTable("api_key", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  ownerId: text("ownerId")
    .references(() => user.id)
    .notNull(),
  key: text("key").notNull(), // 32 bit hash or something
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  expiresAt: timestamp("expires_at"),
})
