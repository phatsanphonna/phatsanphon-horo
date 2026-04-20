import { createServerFn } from "@tanstack/react-start"
import z from "zod"
import { queryThaiCalendarBySolarTime } from "../db/query/calendar"
import SunCalc from "suncalc"
import { calculateSevenNumber } from "../seven-number"

const BANGKOK_LAT = 13.752555
const BANGKOK_LONG = 100.494066
export const getServerThaiCalendarBySolarTime = createServerFn({
  method: "POST",
})
  .inputValidator(
    z.object({
      date: z.number().min(1).max(31),
      month: z.number().min(1).max(12),
      year: z.number(),
      timeHour: z.number().min(0).max(23),
      timeMinute: z.number().min(0).max(59)
    })
  )
  .handler(async ({ data }) => {
    const dd = String(data.date).padStart(2, '0')
    const mo = String(data.month).padStart(2, '0')
    const hh = String(data.timeHour).padStart(2, '0')
    const mm = String(data.timeMinute).padStart(2, '0')

    // Use properly padded ISO date to avoid Invalid Date from new Date("2004-9-5")
    const dateOfBirth = `${data.year}-${mo}-${dd}`

    const query = await queryThaiCalendarBySolarTime(dateOfBirth)

    if (query.length === 0) {
      return { error: "ไม่พบวันเดือนปีที่ต้องการ" }
    }

    // SunCalc expects a real Date object — padded ISO string parses correctly as UTC midnight
    const sunrise = SunCalc.getTimes(
      new Date(dateOfBirth),
      BANGKOK_LAT,
      BANGKOK_LONG
    )

    const returnQuery = {
      ...query[0],
      timeHour: data.timeHour,
      timeMinute: data.timeMinute,
    }

    // Construct birth time with Bangkok's UTC+7 offset so comparison against
    // SunCalc's UTC sunrise is accurate regardless of the server's local timezone.
    const birthTimeUTC = new Date(`${data.year}-${mo}-${dd}T${hh}:${mm}:00+07:00`)

    if (birthTimeUTC < sunrise.sunrise) {
      const prevDay = new Date(dateOfBirth)
      prevDay.setDate(prevDay.getDate() - 1)
      const prevDayStr = prevDay.toISOString().split('T')[0]
      const prevDayQuery = await queryThaiCalendarBySolarTime(prevDayStr)
      if (prevDayQuery.length > 0) {
        // Compute day-of-week from date components to avoid server timezone issues
        const effectiveDate = new Date(data.year, data.month - 1, data.date - 1)
        const dayOfWeek = effectiveDate.getDay()
        const matrix = returnQuery.animalYear
          ? calculateSevenNumber({ dayOfWeek, lunarMonth: returnQuery.lunarMonth ?? data.month, animalYear: returnQuery.animalYear })
          : undefined
        // Convert SunCalc UTC sunrise to Bangkok time (UTC+7) as HH:MM string
        const sunriseTime = new Date(sunrise.sunrise.getTime() + 7 * 60 * 60 * 1000)
          .toISOString().slice(11, 16)
        return { ...returnQuery, dayOfWeek, matrix, sunriseTime }
      }
    }

    // Born after sunrise — use the calendar date as-is
    const effectiveDate = new Date(data.year, data.month - 1, data.date)
    const dayOfWeek = effectiveDate.getDay()
    const matrix = returnQuery.animalYear
      ? calculateSevenNumber({ dayOfWeek, lunarMonth: returnQuery.lunarMonth ?? data.month, animalYear: returnQuery.animalYear })
      : undefined
    // Convert SunCalc UTC sunrise to Bangkok time (UTC+7) as HH:MM string
    const sunriseTime = new Date(sunrise.sunrise.getTime() + 7 * 60 * 60 * 1000)
      .toISOString().slice(11, 16)
    return { ...returnQuery, dayOfWeek, matrix, sunriseTime }
  })
