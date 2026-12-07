import { HeadContent, Link, Scripts, createRootRoute, useRouterState } from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"
import { TanStackDevtools } from "@tanstack/react-devtools"

import appCss from "../styles.css?url"
import Navbar from "@/components/react/Navbar"
import Footer from "@/components/react/Footer"
import { buttonVariants } from "../components/ui/button"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "@/lib/tanstack-query-client"
import { Analytics } from "@vercel/analytics/react"

function RouterProgress() {
  const isLoading = useRouterState({ select: (s) => s.isLoading })

  return isLoading ? (
    <div className="route-progress" role="progressbar" aria-label="กำลังโหลด" />
  ) : null
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "ภัทร์สรรพ์พร.โหรา (Phatsanphon.horo)",
      },
      {
        property: "og:title",
        content: "ภัทร์สรรพ์พร.โหรา (Phatsanphon.horo)",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center py-20">
      <p className="text-8xl font-extrabold tracking-tight text-primary">
        404
      </p>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          ไม่พบหน้านี้
        </h1>
        <p className="text-muted-foreground max-w-sm mx-auto">
          หน้านี้อาจจะถูกย้ายหรือลบไปแล้ว
        </p>
      </div>
      <Link to="/" className={buttonVariants({ variant: "default" })}>
        กลับหน้าหลัก
      </Link>
    </div>
  );
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <div className="min-h-screen grid grid-rows-[auto_1fr_auto]">
              <Navbar />

              <main className="container mx-auto my-4 px-4 max-w-6xl">
                {children}
              </main>

              <Footer />
            </div>
          </TooltipProvider>

          <TanStackDevtools
            config={{
              position: "bottom-right",
            }}
            plugins={[
              {
                name: "Tanstack Router",
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        </QueryClientProvider>
        <Toaster richColors position="top-center" />

        <RouterProgress />
        <Analytics />
        <Scripts />
      </body>
    </html>
  )
}
