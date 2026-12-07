import { createFileRoute, Link } from "@tanstack/react-router"
import { RiArrowRightLine } from "@remixicon/react"
import { buttonVariants } from "@/components/ui/button"
import { getDailyOmens } from "@/lib/daily-omens"

export const Route = createFileRoute("/")({
  loader: () => getDailyOmens(),
  component: App,
})

function App() {
  const omens = Route.useLoaderData()
  const details = [
    { label: "สีมงคล", value: omens.colorAuspicious.join(", ") },
    { label: "สีไม่มงคล", value: omens.colorForbidden },
    { label: "ทิศมงคล", value: omens.directionAuspicious },
  ]

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-12 py-12 text-center md:py-20">
      <section className="flex w-full flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">{omens.dateLabel}</p>
        <h1 className="text-5xl tracking-tight md:text-6xl">วัน{omens.dayName}</h1>
        <p className="text-muted-foreground">{omens.lunarPhase}</p>
        {omens.isWanPhra && (
          <p className="rounded-full border border-primary/40 px-4 py-1 text-sm text-primary">วันพระ</p>
        )}

        <dl className="mt-6 grid w-full grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card py-5">
          {details.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1 px-2">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="font-medium text-balance">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex w-full flex-col items-center gap-3">
        <Link to="/seven-number" className={buttonVariants({ size: "lg", className: "h-12 w-full text-base" })}>
          ดูดวงเลขเจ็ดตัว <RiArrowRightLine />
        </Link>
        <p className="text-sm text-muted-foreground">วิเคราะห์กราฟชีวิตและพื้นดวงชะตาไทยโบราณ</p>
      </section>
    </div>
  )
}
