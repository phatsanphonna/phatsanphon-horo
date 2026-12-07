import { createServerFn } from "@tanstack/react-start"
import z from "zod"
import SunCalc from "suncalc"
import { calculateSevenNumber } from "../seven-number"
import { getThaiLunarDate } from "../lunar-calc"

const BANGKOK_LAT = 13.752555
const BANGKOK_LONG = 100.494066

export const getServerThaiCalendarBySolarTime = createServerFn({
  method: "POST",
})
  .inputValidator(
    z
      .object({
        date: z.number().min(1).max(31),
        month: z.number().min(1).max(12),
        year: z.number(),
        timeHour: z.number().min(0).max(23),
        timeMinute: z.number().min(0).max(59),
      })
      .refine(
        (data) => {
          const maxDays = new Date(data.year, data.month, 0).getDate()
          return data.date <= maxDays
        },
        {
          message: "วันที่ไม่ถูกต้องสำหรับเดือนนี้",
          path: ["date"],
        }
      )
  )
  .handler(async ({ data }) => {
    const dd = String(data.date).padStart(2, "0")
    const mo = String(data.month).padStart(2, "0")
    const hh = String(data.timeHour).padStart(2, "0")
    const mm = String(data.timeMinute).padStart(2, "0")

    const dateOfBirthStr = `${data.year}-${mo}-${dd}`
    // 1. Define physical target date (Local midnight)
    const targetDate = new Date(data.year, data.month - 1, data.date)

    // 2. Calculate sunrise and sunset for the physical birth date (using midday UTC anchor for stability)
    const middayAnchor = new Date(
      Date.UTC(data.year, data.month - 1, data.date, 12, 0, 0)
    )
    const sunTimes = SunCalc.getTimes(middayAnchor, BANGKOK_LAT, BANGKOK_LONG)
    const sunrise = sunTimes.sunrise
    const sunset = sunTimes.sunset

    // 3. Construct birth time with Bangkok's UTC+7 offset
    const birthTimeUTC = new Date(
      `${data.year}-${mo}-${dd}T${hh}:${mm}:00+07:00`
    )

    // 4. Determine Astrological Date (Shifts to previous day if before sunrise)
    const isBeforeSunrise = birthTimeUTC < sunrise
    const astrologicalDate = new Date(targetDate)
    if (isBeforeSunrise) {
      astrologicalDate.setDate(astrologicalDate.getDate() - 1)
    }

    // 5. Fetch Lunar Data for the Astrological Date
    const finalLunarData = getThaiLunarDate(astrologicalDate)
    const solarLunarData = getThaiLunarDate(targetDate)

    if (!finalLunarData || !solarLunarData) {
      return { error: "ไม่รองรับวันเดือนปีที่ต้องการ (รองรับ 1903 - 2460)" }
    }

    const isAnimalYearShifted =
      solarLunarData.animalYear !== finalLunarData.animalYear

    // 6. Calculate Matrix using Astrological properties
    const dayOfWeek = astrologicalDate.getDay() // 0=Sun, 3=Wed, etc.

    // 7. Check if it's Wednesday Night (Rahu)
    // Birth after sunset on Wednesday is Rahu.
    // sunset here is for the targetDate. If moved back, we might need Wednesday's sunset.
    let isWednesdayNight = false
    const currentSunset = sunset

    // If it's Wednesday astrologically and it's after Wednesday's sunset:
    if (dayOfWeek === 3) {
      // We need the sunset of the "astrological" Wednesday.
      // If we shifted from Thursday, the sunrise we used was Thursday sunrise.
      // The "sunset" of Wednesday needs to be retrieved.
      const wednesdayAnchor = new Date(
        Date.UTC(
          astrologicalDate.getFullYear(),
          astrologicalDate.getMonth(),
          astrologicalDate.getDate(),
          12,
          0,
          0
        )
      )
      const wednesdaySunTimes = SunCalc.getTimes(
        wednesdayAnchor,
        BANGKOK_LAT,
        BANGKOK_LONG
      )
      isWednesdayNight = birthTimeUTC >= wednesdaySunTimes.sunset
    }

    const matrix = calculateSevenNumber({
      dayOfWeek,
      lunarMonth: finalLunarData.lunarMonth,
      animalYear: finalLunarData.animalYear,
    })

    const sunriseTime = new Date(sunrise.getTime() + 7 * 60 * 60 * 1000)
      .toISOString()
      .slice(11, 16)

    const sunsetTimeStr = new Date(currentSunset.getTime() + 7 * 60 * 60 * 1000)
      .toISOString()
      .slice(11, 16)

    return {
      ...finalLunarData,
      solarDate: dateOfBirthStr,
      dayOfWeek,
      matrix,
      sunriseTime,
      sunsetTime: sunsetTimeStr,
      isBeforeSunrise,
      isWednesdayNight,
      isAnimalYearShifted,
      solarAnimalYear: solarLunarData.animalYear,
      timeHour: data.timeHour,
      timeMinute: data.timeMinute,
    }
  })
