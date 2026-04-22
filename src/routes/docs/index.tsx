import { createFileRoute, Link } from '@tanstack/react-router'
import { RiTerminalBoxLine, RiKey2Line, RiBarChartBoxLine, RiArrowRightSLine } from '@remixicon/react'

export const Route = createFileRoute('/docs/')({
  component: DocsIndexPage,
})

function DocsIndexPage() {
  return (
    <div className="space-y-10 max-w-3xl">
      <div className="space-y-4 mb-12">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          API Documentation
        </h1>
        <p className="text-xl text-muted-foreground">
          เลือกหัวข้อเอกสารเพื่อดูรายละเอียดและคู่มือการใช้งาน API
        </p>
      </div>

      <div className="flex flex-col gap-2">
        {/* API Docs */}
        <Link 
          to="/docs/lunar-api" 
          className="group relative flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl p-4 transition-all hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <RiTerminalBoxLine className="size-6 text-primary" />
          </div>
          <div className="flex flex-col gap-1 pr-8">
            <h3 className="font-semibold text-lg tracking-tight">Thai Lunar Calendar API</h3>
            <p className="text-muted-foreground text-sm">
              คู่มือการใช้งาน API สำหรับดึงข้อมูลปฏิทินจันทรคติไทยและเวลาพระอาทิตย์ขึ้น-ตก
            </p>
          </div>
          <RiArrowRightSLine className="absolute right-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 hidden sm:block" />
        </Link>

        {/* Authentication Docs */}
        <Link 
          to="/docs/authentication" 
          className="group relative flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl p-4 transition-all hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <RiKey2Line className="size-6 text-primary" />
          </div>
          <div className="flex flex-col gap-1 pr-8">
            <h3 className="font-semibold text-lg tracking-tight">Authentication</h3>
            <p className="text-muted-foreground text-sm">
              วิธีการยืนยันตัวตนเพื่อเข้าใช้งาน API อย่างปลอดภัยด้วย API Key
            </p>
          </div>
          <RiArrowRightSLine className="absolute right-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 hidden sm:block" />
        </Link>

        {/* Usage Quota Docs */}
        <Link 
          to="/docs/usage-quota" 
          className="group relative flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl p-4 transition-all hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <RiBarChartBoxLine className="size-6 text-primary" />
          </div>
          <div className="flex flex-col gap-1 pr-8">
            <h3 className="font-semibold text-lg tracking-tight">Usage Quota</h3>
            <p className="text-muted-foreground text-sm">
              ตรวจสอบข้อจำกัดในการเรียกใช้งาน API และโควตาสำหรับผู้ใช้งานแต่ละระดับ
            </p>
          </div>
          <RiArrowRightSLine className="absolute right-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 hidden sm:block" />
        </Link>
      </div>
    </div>
  )
}


