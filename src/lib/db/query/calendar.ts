import { eq } from "drizzle-orm"
import { db } from ".."
import { thaiCalendar } from "../schema/calendar"

export const queryThaiCalendarBySolarTime = async (solarDate: string) => {
  return await db
    .select()
    .from(thaiCalendar)
    .where(eq(thaiCalendar.solarDate, solarDate))
    .limit(1)
}
