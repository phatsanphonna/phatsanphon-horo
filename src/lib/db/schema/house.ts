import { integer, pgEnum, pgTable, text } from "drizzle-orm/pg-core"
import { textArray } from "."

export const effectEnum = pgEnum("seven_number_house_effect_enum", [
  "GOOD",
  "BAD",
  "NEUTRAL",
])

export const sevenNumberHouse = pgTable("seven_number_house", {
  id: integer().primaryKey(),
  nameTH: text().notNull(),
  meanings: textArray(),
})
