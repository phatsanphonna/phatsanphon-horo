import { createHmac, timingSafeEqual } from "node:crypto"
import { getDailyOmens, type DailyOmen } from "./daily-omens"

export function isValidLineSignature(body: string, signature: string | null, secret: string) {
  if (!signature) return false
  const expected = createHmac("sha256", secret).update(body).digest()
  const actual = Buffer.from(signature, "base64")
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

export function formatDailyOmen(omen: DailyOmen) {
  return [
    `กาลโยคประจำวัน${omen.dayName}`,
    omen.lunarPhase + (omen.isWanPhra ? " (วันพระ)" : ""),
    `สีมงคล: ${omen.colorAuspicious.join(", ")}`,
    `สีต้องห้าม: ${omen.colorForbidden}`,
    `ทิศมงคล: ${omen.directionAuspicious}`,
  ].join("\n")
}

type LineEvent = { type: string; replyToken?: string; message?: { type: string } }

export async function handleLineWebhook(request: Request) {
  const secret = process.env.LINE_CHANNEL_SECRET
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN
  if (!secret || !token) return new Response("LINE is not configured", { status: 503 })

  // the signature covers the raw bytes, so verify before parsing
  const body = await request.text()
  if (!isValidLineSignature(body, request.headers.get("x-line-signature"), secret)) {
    return new Response("Invalid signature", { status: 401 })
  }

  const { events } = JSON.parse(body) as { events: LineEvent[] }
  // shortcut: every text message gets the omen, add keyword matching with a second command
  const replies = events.filter(
    (e) => e.replyToken && (e.type === "follow" || e.message?.type === "text"),
  )

  await Promise.all(
    replies.map(async ({ replyToken }) => {
      const res = await fetch("https://api.line.me/v2/bot/message/reply", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
        body: JSON.stringify({
          replyToken,
          messages: [{ type: "text", text: formatDailyOmen(getDailyOmens()) }],
        }),
      })
      // a reply token is single-use, so log instead of making LINE resend the batch
      if (!res.ok) console.error("LINE reply failed", res.status, await res.text())
    }),
  )

  return new Response("OK")
}
