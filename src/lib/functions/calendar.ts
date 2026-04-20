import { createServerFn } from "@tanstack/react-start"
import z from "zod"
import { queryThaiCalendarBySolarTime } from "../db/query/calendar"

export const getServerThaiCalendarBySolarTime = createServerFn({
  method: "POST",
})
  .inputValidator(
    z.object({
      date: z.number().min(1).max(31),
      month: z.number().min(1).max(12),
      year: z.number(),
    })
  )
  .handler(async ({ data }) => {
    const dateOfBirth = `${data.year}-${data.month}-${data.date}`

    const query = await queryThaiCalendarBySolarTime(dateOfBirth)

    if (query.length === 0) {
      return { error: "ไม่พบวันเดือนปีที่ต้องการ" }
    }

    return query[0]
  })
