import { createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/docs/usage-quota')({
  component: UsageQuotaPage,
})

function UsageQuotaPage() {
  return (
    <div className="space-y-10 max-w-3xl">
      <div className="space-y-2 mb-10">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          โควตาการใช้งาน (Usage Quota)
        </h1>
        <p className="text-xl text-muted-foreground">
          ข้อจำกัดในการเรียกใช้งาน API และระดับผู้ใช้งาน
        </p>
      </div>

      <p className="leading-7 [&:not(:first-child)]:mt-6">
        เพื่อป้องกันการใช้งานที่ผิดปกติและเพื่อให้ระบบทำงานได้อย่างเสถียร เรามีการจำกัดจำนวนครั้งในการเรียกใช้งาน (Rate Limiting) ดังนี้:
      </p>

      <div className="my-6 w-full overflow-y-auto">
        <table className="w-full">
          <thead>
            <tr className="m-0 border-t p-0 even:bg-muted">
              <th className="border border-border px-4 py-2 text-left font-bold">Tier (ระดับผู้ใช้งาน)</th>
              <th className="border border-border px-4 py-2 text-left font-bold">โควต้าที่ใช้ได้</th>
            </tr>
          </thead>
          <tbody>
            <tr className="m-0 border-t p-0 even:bg-muted/50">
              <td className="border border-border px-4 py-2 font-medium">Guest <span className="text-muted-foreground font-normal text-sm">(IP-based)</span></td>
              <td className="border border-border px-4 py-2 text-primary font-mono text-sm whitespace-nowrap">100 ครั้ง / วัน</td>
            </tr>
            <tr className="m-0 border-t p-0 even:bg-muted/50">
              <td className="border border-border px-4 py-2 font-medium flex items-center gap-2">
                Developer <Badge variant="secondary" className="text-[10px] leading-none px-1.5 py-0">Free</Badge>
              </td>
              <td className="border border-border px-4 py-2 text-primary font-mono text-sm whitespace-nowrap">3,000 ครั้ง / เดือน</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  )
}
