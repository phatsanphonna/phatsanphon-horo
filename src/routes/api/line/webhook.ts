import { createFileRoute } from "@tanstack/react-router"
import { handleLineWebhook } from "@/lib/line"

export const Route = createFileRoute("/api/line/webhook")({
  server: {
    handlers: {
      POST: ({ request }) => handleLineWebhook(request),
    },
  },
})
