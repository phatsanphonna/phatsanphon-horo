import { betterAuth } from "better-auth"
import { tanstackStartCookies } from "better-auth/tanstack-start"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { db } from "./db"
import * as schema from "./db/schema/auth"

export const auth = betterAuth({
  plugins: [tanstackStartCookies()],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  socialProviders: {
    line: {
      clientId: process.env.LINE_LOGIN_CHANNEL_ID!,
      clientSecret: process.env.LINE_LOGIN_CHANNEL_SECRET!,
      // LINE rarely returns an email and Better Auth requires one, so don't ask and use a placeholder
      // asks the user to add the Official Account linked to this channel as a friend
      authorizationEndpoint: "https://access.line.me/oauth2/v2.1/authorize?bot_prompt=aggressive",
      disableDefaultScope: true,
      scope: ["openid", "profile"],
      mapProfileToUser: (profile) => ({ email: `${profile.sub}@line.invalid` }),
    },
  },
})
