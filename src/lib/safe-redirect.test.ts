import { describe, expect, it } from "vitest"
import { safeRedirect } from "./safe-redirect"

describe("safeRedirect", () => {
  it("keeps same-site paths", () => {
    expect(safeRedirect("/date-of-birth?a=1")).toBe("/date-of-birth?a=1")
  })

  it("drops anything that leaves the site", () => {
    for (const value of [
      "https://evil.com",
      "//evil.com",
      String.raw`/\evil.com`,
      "/\t/evil.com",
      "javascript:alert(1)",
      undefined,
    ]) {
      expect(safeRedirect(value)).toBeUndefined()
    }
  })
})
