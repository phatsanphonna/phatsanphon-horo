import { sql } from "drizzle-orm";
import { text } from "drizzle-orm/pg-core";

export const textArray = () => text()
  .array()
  .notNull()
  .default(sql`ARRAY[]::text[]`)
