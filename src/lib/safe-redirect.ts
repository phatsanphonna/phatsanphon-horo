// Only same-site paths, so a crafted /signin link cannot send people elsewhere.
export function safeRedirect(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.startsWith("/")) return undefined
  const base = "http://local.invalid"
  return new URL(value, base).origin === base ? value : undefined
}
