import { SparkleIcon } from "lucide-react"
import { RiLineFill } from "@remixicon/react"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'
import { authClient } from '@/lib/auth-client'
import { safeRedirect } from '@/lib/safe-redirect'

import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/signin')({
  validateSearch: (search): { redirect?: string } => ({
    redirect: safeRedirect(search.redirect),
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const { redirect } = Route.useSearch()
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null)

  const signIn = async (provider: string) => {
    setLoadingProvider(provider)
    try {
      await authClient.signIn.social({ provider, callbackURL: redirect })
    } finally {
      // Reset state if the redirect fails or is cancelled
      setLoadingProvider(null)
    }
  }

  return (
    <div className="flex min-h-[calc(100svh-7rem)] w-full items-center justify-center py-6 md:py-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex justify-center items-center gap-3 md:gap-4 mb-2">
          <Link
            to="/"
            className="group text-xl md:text-2xl font-medium tracking-tight inline-flex items-center select-none transition-colors"
          >
            <span className="transition-all duration-300 group-hover:text-primary">
              horapat
            </span>
            <SparkleIcon fill="currentColor" size={24} className="ml-1 text-primary transition-all duration-500 ease-out group-hover:scale-135 group-hover:rotate-180" />
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>เข้าสู่ระบบ</CardTitle>
            <CardDescription>
              เข้าสู่ระบบด้วย LINE เพื่อใช้งานฟีเจอร์ต่างๆ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <Button variant="outline" onClick={() => signIn('line')} disabled={loadingProvider === 'line'}>
                {loadingProvider === 'line' ? <Spinner /> : <RiLineFill />}
                ดำเนินการต่อด้วย LINE
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary">
          การคลิกดำเนินการต่อ แสดงว่าคุณยอมรับ<a href="#">ข้อตกลงการให้บริการ</a>และ<a href="#">นโยบายความเป็นส่วนตัว</a>ของเรา
        </div>
      </div>
    </div>
  )
}
