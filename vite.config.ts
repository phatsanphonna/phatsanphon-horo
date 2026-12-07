import { defineConfig } from "vite"
import { devtools } from "@tanstack/devtools-vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { nitro } from "nitro/vite"

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    // CDN cache for pages that render the same HTML for every visitor
    nitro({
      routeRules: {
        // short: the daily omen changes at midnight and Wed 18:00 (ICT)
        "/": { headers: { "cache-control": "public, max-age=0, s-maxage=300" } },
      },
    }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
