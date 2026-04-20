import { createFileRoute, Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RiMagicLine, RiNumbersLine, RiArrowRightLine, RiSparklingFill } from "@remixicon/react"

export const Route = createFileRoute("/")({ component: App })

function App() {
  return (
    <div className="flex flex-col gap-16 py-8 md:py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2 border border-primary/20">
          <RiSparklingFill className="w-4 h-4" />
          <span>Next-Gen Astrology Platform</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          Astrology as a <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-teal-400">Service</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed markdown-font">
          ปลดล็อกคำทำนายที่แม่นยำด้วยเทคโนโลยีโหราศาสตร์ระดับพรีเมียม 
          ทันสมัย ใช้งานง่าย และรักษาความเป็นส่วนตัวของคุณ 100%
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
          <Button size="lg" asChild className="rounded-full px-8">
            <Link to="/seven-number">เริ่มต้นใช้งานฟรี</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full px-8">
            <a href="https://phatsanphon.com/blog" target="_blank">บล็อก</a>
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tarot Card */}
          <Link to="/tarot" className="group">
            <Card className="h-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 border-border/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <RiMagicLine className="w-6 h-6" />
                </div>
                <CardTitle className="text-2xl">ไพ่ยิปซี</CardTitle>
                <CardDescription className="text-base">
                  สำรวจจิตใต้สำนึกผ่านสัญลักษณ์สากล รับฟังคำทำนายที่เป็นเข็มทิศให้กับชีวิตคุณ
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="inline-flex items-center text-sm font-medium text-primary gap-1 group-hover:gap-2 transition-all">
                  เริ่มทำนาย <RiArrowRightLine className="w-4 h-4" />
                </span>
              </CardContent>
            </Card>
          </Link>

          {/* Seven Number Card */}
          <Link to="/seven-number" className="group">
            <Card className="h-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 border-border/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <RiNumbersLine className="w-6 h-6" />
                </div>
                <CardTitle className="text-2xl">เลขเจ็ดตัวเก้าฐาน</CardTitle>
                <CardDescription className="text-base">
                  คำนวณฐานดวงชะตาแบบไทยโบราณที่แม่นยำ วิเคราะห์กราฟชีวิตเพื่อการวางแผนที่ดียิ่งขึ้น
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="inline-flex items-center text-sm font-medium text-primary gap-1 group-hover:gap-2 transition-all">
                  เริ่มคำนวณ <RiArrowRightLine className="w-4 h-4" />
                </span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>
    </div>
  )
}
