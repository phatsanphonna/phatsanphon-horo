import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { authClient } from '@/lib/auth-client'
import { RiGithubFill, RiGoogleFill, RiSparklingFill } from '@remixicon/react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/signin')({
  component: RouteComponent,
})

function RouteComponent() {
  const signIn = (provider: string) => {
    return authClient.signIn.social({ provider })
  }

  return (
    <div className="flex min-h-[calc(100svh-5rem)] w-full items-center justify-center p-6 md:p-10 overflow-hidden">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex justify-center mb-2">
          <Link
            to="/"
            className="group text-2xl markdown-font font-medium tracking-tight inline-flex items-center select-none transition-colors"
          >
            <span className="transition-all duration-300 group-hover:text-primary dark:group-hover:text-teal-300">
              โหรา
            </span>
            <RiSparklingFill className="ml-1 text-yellow-400 transition-all duration-500 ease-out group-hover:scale-135 group-hover:rotate-180" />
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>เข้าสู่ระบบ</CardTitle>
            <CardDescription>
              เลือกช่องทางการเข้าสู่ระบบเพื่อใช้งานฟีเจอร์ต่างๆ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <Button variant="outline" onClick={() => signIn('gogle')}>
                <RiGoogleFill />
                ดำเนินการต่อด้วย Google
              </Button>
              <Button variant="outline" onClick={() => signIn('github')}>
                <RiGithubFill />
                ดำเนินการต่อด้วย GitHub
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
