// @vitest-environment node
import { createHmac } from "node:crypto"
import { afterEach, expect, test, vi } from "vitest"
import { handleLineWebhook } from "./line.server"

const body = JSON.stringify({
  events: [
    { type: "message", replyToken: "t1", message: { type: "text" } },
    { type: "message", replyToken: "t2", message: { type: "sticker" } },
  ],
})
const sign = (secret: string) => createHmac("sha256", secret).update(body).digest("base64")
const post = (signature: string) =>
  handleLineWebhook(
    new Request("http://x", { method: "POST", body, headers: { "x-line-signature": signature } }),
  )

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

test("replies only to signed text messages", async () => {
  vi.stubEnv("LINE_CHANNEL_SECRET", "test-secret")
  vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "test-token")
  const fetchMock = vi.fn().mockResolvedValue(new Response("{}"))
  vi.stubGlobal("fetch", fetchMock)

  expect((await post(sign("wrong"))).status).toBe(401)
  expect(fetchMock).not.toHaveBeenCalled()

  expect((await post(sign("test-secret"))).status).toBe(200)
  expect(fetchMock).toHaveBeenCalledTimes(1)
  const sent = JSON.parse(fetchMock.mock.calls[0][1].body)
  expect(sent.replyToken).toBe("t1")
  expect(sent.messages[0].text).toContain("สีมงคล")
})
