import { db } from "@/lib/db";
import { sevenNumberHousePair } from "@/lib/db/schema/house";
import { and, eq, or } from "drizzle-orm";

export async function getHousePairMeanings(pairs: { a: number, b: number }[]) {
  if (pairs.length === 0) return [];

  const conditions = pairs.map(p => {
    // Ensure a < b as per database constraint
    const [hA, hB] = p.a < p.b ? [p.a, p.b] : [p.b, p.a];
    return and(
      eq(sevenNumberHousePair.houseA, hA),
      eq(sevenNumberHousePair.houseB, hB)
    );
  });

  return await db
    .select()
    .from(sevenNumberHousePair)
    .where(or(...conditions));
}
