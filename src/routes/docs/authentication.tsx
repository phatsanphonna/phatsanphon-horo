import { createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/docs/authentication')({
  component: AuthDocPage,
})

function AuthDocPage() {
  return (
    <div className="space-y-10 max-w-3xl">
      <div className="space-y-2 mb-10">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          Authentication
        </h1>
        <p className="text-xl text-muted-foreground">
          วิธีการยืนยันตัวตนเพื่อเข้าใช้งาน API ของเรา
        </p>
      </div>

      <p className="leading-7 [&:not(:first-child)]:mt-6">
        เพื่อความปลอดภัยและการจัดการทรัพยากรที่มีประสิทธิภาพ การเรียกใช้งาน API ทั้งหมดบนแพลตฟอร์มนี้จำเป็นต้องมีการยืนยันตัวตน (Authentication)
        โดยใช้ <strong>API Key</strong> ซึ่งคุณสามารถจัดการคีย์ของคุณได้ตามรายละเอียดด้านล่าง
      </p>

      {/* How to create API Key */}
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0 mt-10">
        วิธีการสร้าง API Key
      </h2>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        คุณสามารถสร้างและจัดการ API Key ของคุณเองได้ง่ายๆ ตามขั้นตอนดังนี้:
      </p>
      <div className="my-6 ml-6 space-y-4">
        <div className="flex gap-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">1</div>
          <p className="leading-7"><strong>เข้าสู่ระบบ</strong> เข้าสู่บัญชีผู้ใช้งานของคุณบนเว็บไซต์</p>
        </div>
        <div className="flex gap-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">2</div>
          <p className="leading-7">ไปที่หน้า <strong>"API Keys"</strong> ผ่านทางเมนูผู้ใช้งาน (คลิกที่รูปโปรไฟล์มุมขวาบน)</p>
        </div>
        <div className="flex gap-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">3</div>
          <p className="leading-7">คลิกปุ่ม <strong>"สร้าง API Key"</strong> แล้วระบุชื่อคีย์เพื่อช่วยในการจดจำ (เช่น "Production Server" หรือ "Test App")</p>
        </div>
        <div className="flex gap-4 border-l-4 border-yellow-500 bg-yellow-500/10 p-4 rounded-r-lg">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-500 text-white font-bold text-sm">4</div>
          <p className="leading-7 text-yellow-900 dark:text-yellow-100 font-medium"><strong>สำคัญ:</strong> ระบบจะแสดง API Key ตัวเต็มให้คุณเห็น<strong>เพียงครั้งเดียวเท่านั้น</strong> โปรดคัดลอกและเก็บรักษาไว้ในที่ปลอดภัยทันที</p>
        </div>
      </div>

      <p className="leading-7 [&:not(:first-child)]:mt-6">
        หลังจากที่คุณได้ API Key แล้ว คุณสามารถเลือกใช้งานได้ 2 รูปแบบ:
      </p>

      {/* HTTP Header Method */}
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0 mt-10">
        1. ผ่านทาง HTTP Header (แนะนำ)
      </h2>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        วิธีนี้เป็นวิธีที่ปลอดภัยที่สุดและเป็นมาตรฐานสากล โดยการแนบ API Key ไปใน Header ของ HTTP Request ภายใต้ชื่อ <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">x-api-key</code>
      </p>

      <div className="my-6 overflow-hidden rounded-md bg-zinc-950 dark:bg-zinc-900 border">
        <div className="p-4 overflow-x-auto">
          <pre className="font-mono text-sm text-zinc-50 leading-relaxed">
            <code>
              <span className="text-zinc-400">curl</span> -X GET \
              <span className="text-zinc-300">"https://horo.phatsanphon.com/api/lunar-date?date=1996-09-09"</span> \
              -H <span className="text-yellow-300">"x-api-key: YOUR_API_KEY"</span>
            </code>
          </pre>
        </div>
      </div>

      <div className="my-6 overflow-hidden rounded-md bg-zinc-950 dark:bg-zinc-900 border">
        <div className="p-4 overflow-x-auto">
          <pre className="font-mono text-sm text-zinc-50 leading-relaxed">
            <code>
              <span className="text-blue-400">fetch</span>(<span className="text-green-400">'https://horo.phatsanphon.com/api/lunar-date?date=1996-09-09'</span>, {'{'}
              <span className="text-sky-300">method</span>: <span className="text-green-400">'GET'</span>,
              <span className="text-sky-300">headers</span>: {'{'}
              <span className="text-green-400">'x-api-key'</span>: <span className="text-green-400">'YOUR_API_KEY'</span>
              {'}'}
              {'}'})
              .<span className="text-blue-400">then</span>(response {`=>`} response.<span className="text-blue-400">json</span>())
              .<span className="text-blue-400">then</span>(data {`=>`} <span className="text-zinc-400">console</span>.<span className="text-blue-400">log</span>(data));
            </code>
          </pre>
        </div>
      </div>

      {/* Query Parameter Method */}
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0 mt-10">
        2. ผ่านทาง Query Parameter
      </h2>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        สำหรับกรณีที่ไม่สะดวกในการปรับแต่ง HTTP Header (เช่น การเรียกใช้ผ่าน Image Tag หรือลิงก์โดยตรง) คุณสามารถแนบ API Key ไปที่ URL ของ Request ผ่าน Parameter ชื่อ <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">appid</code>
      </p>

      <div className="my-6 overflow-hidden rounded-md bg-zinc-950 dark:bg-zinc-900 border">
        <div className="p-4 overflow-x-auto">
          <pre className="font-mono text-sm text-zinc-50 leading-relaxed">
            <code>
              <span className="text-zinc-400">curl</span> -X GET \
              <span className="text-green-400">"https://horo.phatsanphon.com/api/lunar-date?date=1996-09-09&</span><span className="text-yellow-300">appid=YOUR_API_KEY</span><span className="text-green-400">"</span>
            </code>
          </pre>
        </div>
      </div>

      {/* Error Responses */}
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0 mt-10 text-red-500">
        Error Responses (ข้อผิดพลาด)
      </h2>
      <p className="leading-7 [&:not(:first-child)]:mt-6">
        หากการยืนยันตัวตนล้มเหลว API จะตอบกลับด้วย HTTP Status Code <Badge variant="destructive">401 Unauthorized</Badge> พร้อมกับข้อความอธิบายดังต่อไปนี้:
      </p>

      <div className="my-6 w-full overflow-y-auto">
        <table className="w-full">
          <thead>
            <tr className="m-0 border-t p-0 even:bg-muted">
              <th className="border border-border px-4 py-2 text-left font-bold">Error Message</th>
              <th className="border border-border px-4 py-2 text-left font-bold">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="m-0 border-t p-0 even:bg-muted/50">
              <td className="border border-border px-4 py-2 font-mono text-sm">Missing API Key</td>
              <td className="border border-border px-4 py-2">คุณไม่ได้แนบ API Key เข้ามาใน Request</td>
            </tr>
            <tr className="m-0 border-t p-0 even:bg-muted/50">
              <td className="border border-border px-4 py-2 font-mono text-sm">Invalid API Key</td>
              <td className="border border-border px-4 py-2">API Key ที่ส่งมาไม่ถูกต้อง หรือถูกยกเลิกไปแล้ว</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  )
}
