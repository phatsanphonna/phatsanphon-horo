import { createFileRoute, Link } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import { RiKey2Line } from '@remixicon/react'

export const Route = createFileRoute('/docs/lunar-api')({
  component: LunarApiDocPage,
})

function LunarApiDocPage() {
  return (
    <div className="space-y-10 max-w-3xl">
      <div className="space-y-2 mb-10">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          API Documentation
        </h1>
        <p className="text-xl text-muted-foreground">
          คู่มือการใช้งาน API สำหรับนักพัฒนา
        </p>
      </div>

      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0 mt-10">
        Thai Lunar Calendar
      </h2>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        API สำหรับดึงข้อมูลปฏิทินจันทรคติไทย เวลาพระอาทิตย์ขึ้น-ตก และข้อมูลทางโหราศาสตร์เบื้องต้น ตามวันที่กำหนด
      </p>

      <div className="flex items-center gap-4 mt-6">
        <Badge variant="secondary" className="text-sm">GET</Badge>
        <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-primary">
          /api/lunar-date
        </code>
      </div>

      <div className="mt-6 p-4 border border-border rounded-lg bg-muted/20">
        <div className="flex items-center gap-2">
          <RiKey2Line className="size-5 text-muted-foreground" />
          <span className="font-semibold text-sm">Requires Authentication</span>
        </div>
        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
          API นี้ต้องการ API Key ในการเข้าถึง กรุณาอ่านวิธีการแนบ Key ได้ที่{' '}
          <Link to="/docs/authentication" className="text-primary font-medium hover:underline underline-offset-4">
            คู่มือการยืนยันตัวตน (Authentication)
          </Link>
        </p>
      </div>



      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight mt-10">
        Parameters
      </h3>
      <div className="my-6 w-full overflow-y-auto">
        <table className="w-full">
          <thead>
            <tr className="m-0 border-t p-0 even:bg-muted">
              <th className="border border-border px-4 py-2 text-left font-bold">Parameter</th>
              <th className="border border-border px-4 py-2 text-left font-bold">Type</th>
              <th className="border border-border px-4 py-2 text-left font-bold">Required</th>
              <th className="border border-border px-4 py-2 text-left font-bold">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="m-0 border-t p-0 even:bg-muted/50">
              <td className="border border-border px-4 py-2 font-mono">date</td>
              <td className="border border-border px-4 py-2 text-muted-foreground">string</td>
              <td className="border border-border px-4 py-2">Yes</td>
              <td className="border border-border px-4 py-2">วันที่ในรูปแบบ <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">YYYY-MM-DD</code></td>
            </tr>

          </tbody>
        </table>
      </div>

      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight mt-10">
        Example Request
      </h3>
      <div className="my-6 overflow-hidden rounded-md bg-zinc-950 dark:bg-zinc-900 border">
        <div className="p-4 overflow-x-auto">
          <pre className="font-mono text-sm text-zinc-50 leading-relaxed">
            <code>
<span className="text-zinc-400">curl</span> -X GET \
  <span className="text-zinc-300">"https://horo.phatsanphon.com/api/lunar-date?date=1996-09-09"</span> \
  -H <span className="text-zinc-300">"x-api-key: your_api_key_here"</span>
            </code>
          </pre>
        </div>
      </div>

      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight mt-10">
        Response
      </h3>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        ตัวอย่างข้อมูล JSON ที่ตอบกลับเมื่อเรียกใช้งานสำเร็จ (200 OK)
      </p>
      <div className="my-6 overflow-hidden rounded-md bg-zinc-950 dark:bg-zinc-900 border">
        <div className="p-4 overflow-x-auto">
          <pre className="font-mono text-sm text-zinc-50 leading-relaxed">
            <code>
{`{
  "lunarDay": 12,
  "lunarMonth": 10,
  "isWaxing": false,
  "animalYear": 1,
  "dayOfWeek": 1,
  "sunriseTime": "06:09",
  "sunsetTime": "18:23"
}`}
            </code>
          </pre>
        </div>
      </div>

    </div>
  )
}
