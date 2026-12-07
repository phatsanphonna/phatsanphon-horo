import { createServerFn } from "@tanstack/react-start"
import { authMiddleware } from "../middlewares/auth"
import { 
  createDateOfBirth, 
  deleteDateOfBirth, 
  findDateOfBirthByUserID, 
  updateDateOfBirth 
} from "../db/query/date-of-birth"
import { z } from "zod"

const dateOfBirthSchema = z.object({
  name: z.string().min(1, "Name is required"),
  year: z.number().int(),
  month: z.number().int().min(1).max(12),
  day: z.number().int().min(1).max(31),
})

export const listSavedBirthDates = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return await findDateOfBirthByUserID(context.session.user.id)
  })

export const saveBirthDate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(dateOfBirthSchema)
  .handler(async ({ data, context }) => {
    return await createDateOfBirth({
      ownerId: context.session.user.id,
      ...data
    })
  })

export const removeBirthDate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(z.string())
  .handler(async ({ data, context }) => {
    return await deleteDateOfBirth(data, context.session.user.id)
  })

export const updateBirthDate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(z.object({
    id: z.string(),
    data: dateOfBirthSchema.partial()
  }))
  .handler(async ({ data, context }) => {
    return await updateDateOfBirth(data.id, context.session.user.id, data.data)
  })
