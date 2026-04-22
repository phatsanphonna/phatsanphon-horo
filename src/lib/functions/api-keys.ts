import { createServerFn } from "@tanstack/react-start"
import { authMiddleware } from "../middlewares/auth"
import { createAPIKey, deleteAPIKey, findAPIKeysByUserID } from "../db/query/api-auth"
import crypto from "node:crypto"
import { z } from "zod"

export const listAPIKeys = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return await findAPIKeysByUserID(context.session.user.id)
  })

export const generateServerAPIKey = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(z.object({ comment: z.string().optional() }))
  .handler(async ({ data, context }) => {
    // Generate a secure prefixed key
    const key = `sk_${crypto.randomBytes(24).toString('hex')}`
    
    const result = await createAPIKey({
      ownerId: context.session.user.id,
      key,
      comment: data.comment
    })

    return {
      ...result,
      key // We return the full key here only once during creation
    }
  })

export const revokeServerAPIKey = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .inputValidator(z.string())
  .handler(async ({ data, context }) => {
    return await deleteAPIKey(data, context.session.user.id)
  })
