import { integer, pgEnum, pgTable, text } from "drizzle-orm/pg-core"

export const tarotTypeEnum = pgEnum("tarot_type", [
  "MAJOR",
  "PENTACLE",
  "WAND",
  "SWORD",
  "CUP"
])

export const tarotCard = pgTable("tarot_card", {
  id: integer().primaryKey(),
  nameEN: text().notNull(),
  nameTH: text().notNull(),
  type: tarotTypeEnum().notNull(),
  picture: text().notNull(),
  index: integer(),
})
