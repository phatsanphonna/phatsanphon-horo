import {
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
} from "drizzle-orm/pg-core"
import { textArray } from "."

export const effectEnum = pgEnum("seven_number_house_effect_enum", [
  "GOOD",
  "BAD",
  "NEUTRAL",
])

export const sevenNumberHouse = pgTable(
  "seven_number_house",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    nameTH: text().notNull(),
    meaning: text().notNull(),
    meanings: textArray(),
    effect: effectEnum().default("NEUTRAL"),
  },
  (table) => [index("nameTH_idx").on(table.nameTH)]
)

export const sevenNumberHousePair = pgTable(
  "seven_number_house_pair",
  {
    houseA: integer()
      .notNull()
      .references(() => sevenNumberHouse.id),
    houseB: integer()
      .notNull()
      .references(() => sevenNumberHouse.id),
    meaning: text(),
  },
  (table) => [primaryKey({ columns: [table.houseA, table.houseB] })]
)
