import { createFileRoute, Link } from "@tanstack/react-router"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  RiMagicLine,
  RiNumbersLine,
  RiArrowRightLine,
  RiMoonClearFill,
  RiPaletteFill,
  RiCompass3Fill,
} from "@remixicon/react"
import { getDailyOmens } from "@/lib/daily-omens"
import { useMemo } from "react"

export const Route = createFileRoute("/")({ component: App })

function App() {
  const omens = useMemo(() => getDailyOmens(), [])

  return (
    <div className="min-h-screen flex flex-col items-center py-12 md:py-24 px-6 bg-background">

      {/* 1. Minimal Hero: Information as Art */}
      <section className="w-full max-w-4xl flex flex-col items-center text-center gap-12">
        <div className="flex flex-col items-center gap-4">
          <div className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-medium">
            กาลโยคประจำวัน
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight">
            วัน{omens.dayName}
          </h1>
          <div className="h-px w-12 bg-primary/30" />
        </div>

        {/* 2. Simplified Daily Omen: Clean Status Bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 py-4 px-8 rounded-full border border-border/40 bg-card/30 backdrop-blur-sm text-sm font-medium">
          <div className="flex items-center gap-2 text-muted-foreground">
            <RiMoonClearFill className="w-4 h-4 text-blue-400" />
            {omens.lunarPhase}
          </div>
          <div className="w-px h-4 bg-border/60 hidden md:block" />
          <div className="flex items-center gap-2 text-muted-foreground">
            <RiCompass3Fill className="w-4 h-4 text-emerald-500" />
            <span className="text-muted-foreground">ทิศมงคล:</span>
            <span className="text-foreground">
              {omens.directionAuspicious}
            </span>
          </div>
          <div className="w-px h-4 bg-border/60 hidden md:block" />
          <div className="flex items-center gap-2">
            <RiPaletteFill className="w-4 h-4 text-(--gold)" />
            <span className="text-muted-foreground">สีมงคล:</span>
            <span className="text-foreground">{omens.colorAuspicious.join(", ")}</span>
          </div>
          <div className="w-px h-4 bg-border/60 hidden md:block" />
          <div className="flex items-center gap-2">
            <RiPaletteFill className="w-4 h-4 text-red-500/70" />
            <span className="text-muted-foreground">สีไม่มงคล:</span>
            <span className="text-foreground">{omens.colorForbidden}</span>
          </div>
          {omens.isWanPhra && (
            <>
              <div className="w-px h-4 bg-border/60" />
              <div className="text-orange-500 font-bold">วันพระ</div>
            </>
          )}
        </div>
      </section>

      {/* 3. The Path: Simple Cards with Zero Noise */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mt-20">
        <Link to="/seven-number" className="group">
          <Card className="h-full border-border/40 bg-transparent hover:bg-card/50 transition-colors duration-300 shadow-none hover:border-primary/50 group-hover:shadow-lg group-hover:shadow-primary/5">
            <CardHeader className="p-10">
              <div className="mb-6 opacity-40 group-hover:opacity-100 transition-opacity">
                <RiNumbersLine className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-medium mb-3">เลขเจ็ดตัวเก้าฐาน</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                วิเคราะห์กราฟชีวิตและพื้นดวงชะตาไทยโบราณ
              </CardDescription>
              <div className="pt-6 flex items-center text-sm font-semibold text-primary/0 group-hover:text-primary transition-all">
                เริ่มต้นคำนวณ <RiArrowRightLine className="ml-2 w-4 h-4" />
              </div>
            </CardHeader>
          </Card>
        </Link>

        <Link to="/tarot" className="group">
          <Card className="h-full border-border/40 bg-transparent hover:bg-card/50 transition-colors duration-300 shadow-none hover:border-(--gold)/50 group-hover:shadow-lg group-hover:shadow-(--gold)/5">
            <CardHeader className="p-10">
              <div className="mb-6 opacity-40 group-hover:opacity-100 transition-opacity">
                <RiMagicLine className="w-8 h-8 text-(--gold)" />
              </div>
              <CardTitle className="text-2xl font-medium mb-3">ไพ่ยิปซีสากล</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                สำรวจคำชี้แนะผ่านสัญลักษณ์ไพ่ทาโรต์
              </CardDescription>
              <div className="pt-6 flex items-center text-sm font-semibold text-(--gold)/0 group-hover:text-(--gold) transition-all">
                สุ่มเลือกไพ่ <RiArrowRightLine className="ml-2 w-4 h-4" />
              </div>
            </CardHeader>
          </Card>
        </Link>
      </section>

      {/* 4. Minimal Footer / CTA */}
      <footer className="mt-auto pt-24 pb-12 flex flex-col items-center gap-8 text-center">
        <div className="flex items-center gap-6">
          <Link to="/docs" className="text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors uppercase">
            Developer API
          </Link>
          <div className="w-1 h-1 rounded-full bg-border" />
          <a href="https://phatsanphon.com/blog" className="text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors uppercase">
            Articles
          </a>
        </div>
      </footer>

    </div>
  )
}
