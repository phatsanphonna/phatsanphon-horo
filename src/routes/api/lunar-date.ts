import { getThaiLunarDate } from "@/lib/lunar-calc"
import { createFileRoute } from "@tanstack/react-router"
import SunCalc from "suncalc"
import { withApiKey } from "@/lib/middlewares/api-auth"

const BANGKOK_LAT = 13.752555
const BANGKOK_LONG = 100.494066

const toLocalTimeStr = (utcDate: Date): string =>
  new Date(utcDate.getTime() + 7 * 60 * 60 * 1000).toISOString().slice(11, 16)

export const Route = createFileRoute("/api/lunar-date")({
  server: {
    handlers: {
      GET: withApiKey(({ request }) => {
        const url = new URL(request.url)

        const date = url.searchParams.get("date") // format 1990-09-29

        if (!date) {
          return new Response(
            JSON.stringify({ error: "Missing date parameter" }),
            { status: 400 }
          )
        }

        const parts = date.split("-")
        if (parts.length !== 3) {
          return new Response(
            JSON.stringify({
              error: "Invalid date format. Expected YYYY-MM-DD",
            }),
            { status: 400 }
          )
        }

        const [year, month, day] = parts.map(Number)
        if (isNaN(year) || isNaN(month) || isNaN(day)) {
          return new Response(
            JSON.stringify({ error: "Invalid date values" }),
            { status: 400 }
          )
        }

        if (year < 1903 || year > 2460) {
          return new Response(
            JSON.stringify({ error: "Year must be between 1903 and 2460" }),
            { status: 400 }
          )
        }

        const solarDate = new Date(Date.UTC(year, month - 1, day))
        const lunarData = getThaiLunarDate(solarDate)

        if (!lunarData) {
          return new Response(
            JSON.stringify({ error: "Lunar data not available for this date" }),
            { status: 500 }
          )
        }

        // Sunrise / Sunset — use midday UTC anchor for stability (same pattern as calendar.ts)
        const middayAnchor = new Date(Date.UTC(year, month - 1, day, 12, 0, 0))
        const sunTimes = SunCalc.getTimes(
          middayAnchor,
          BANGKOK_LAT,
          BANGKOK_LONG
        )

        // dayOfWeek — calendar day of week (0=Sun … 6=Sat)
        // No birth time is provided so we return the calendar day; callers can shift
        // to the previous day if birth was before sunrise.
        const dayOfWeek = new Date(year, month - 1, day).getDay()

        return new Response(
          JSON.stringify({
            ...lunarData,
            dayOfWeek,
            sunriseTime: toLocalTimeStr(sunTimes.sunrise),
            sunsetTime: toLocalTimeStr(sunTimes.sunset),
          })
        )
      }),
    },
  },
})
