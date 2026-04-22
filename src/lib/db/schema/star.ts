import {
  pgEnum,
  pgTable,
  primaryKey,
  smallint,
  text,
} from "drizzle-orm/pg-core"
import { textArray } from "."

export const elementEnum = pgEnum("element", ["FIRE", "SOIL", "WIND", "WATER"])
export const starTypeEnum = pgEnum("star_type", ["AUSPICIOUS", "MISFORTUNE"])
export const sexEnum = pgEnum("sex", ["F", "M", "X"])
export const directionEnum = pgEnum("direction", [
  "N",
  "NE",
  "E",
  "SE",
  "S",
  "SW",
  "W",
  "NW",
])


export const star = pgTable("star", {
  id: smallint().primaryKey(), // 0 = มฤตยู, 1 = อาทิตย์
  nameTH: text().notNull(),
  element: elementEnum(),
  type: starTypeEnum().notNull(),
  power: smallint(),
  peoples: textArray(),
  bodyTypes: textArray(),
  organs: textArray(),
  sex: sexEnum().default('X'),
  races: textArray(),
  places: textArray(),
  direction: directionEnum(),
  minerals: textArray(),
  colors: textArray(),
  taste: text(),
  fruits: textArray(),
  foods: textArray(),
  meanings: textArray(),
})

export const relationshipEnum = pgEnum("star_relationship", [
  "ENEMY",
  "FRIENDLY",
  "ELEMENTAL",
  "EQUILIBRIUM",
  "POWER",
  "NEUTRAL"
])

export const starPair = pgTable(
  "star_pair",
  {
    starA: smallint().references(() => star.id).notNull(),
    starB: smallint().references(() => star.id).notNull(),
    nameTH: text().notNull(),
    relationship: relationshipEnum().notNull(),
    meanings: textArray(),
  },
  (table) => [primaryKey({ columns: [table.starA, table.starB] })]
)
