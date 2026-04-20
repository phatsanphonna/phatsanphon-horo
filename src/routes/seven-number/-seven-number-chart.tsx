import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import SevenNumberTable from './-seven-number-table'

interface SevenNumberChartProps {
  data: {
    solarDate: string
    lunarDay: number | null
    isWaxing: boolean | null
    lunarMonth: number | null
    animalYear: number | null
    dayOfWeek: number
    timeHour: number
    timeMinute: number
    matrix?: number[][]
    sunriseTime?: string
  }
  name?: string
  sex: 'M' | 'F'
}

const THAI_DAYS = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์']
const ANIMAL_YEARS: Record<number, string> = {
  1: 'ปีชวด',
  2: 'ปีฉลู',
  3: 'ปีขาล',
  4: 'ปีเถาะ',
  5: 'ปีมะโรง',
  6: 'ปีมะเส็ง',
  7: 'ปีมะเมีย',
  8: 'ปีมะแม',
  9: 'ปีวอก',
  10: 'ปีระกา',
  11: 'ปีจอ',
  12: 'ปีกุน'
}

const SevenNumberChart = ({ data, name, sex }: SevenNumberChartProps) => {
  const lunarPhase = data.isWaxing ? 'ข้างขึ้น' : 'ข้างแรม'
  const effectiveDayName = THAI_DAYS[data.dayOfWeek]
  const animalYearLabel = data.animalYear ? (ANIMAL_YEARS[data.animalYear] ?? `ปีที่ ${data.animalYear}`) : '—'

  // Parse the solarDate string (e.g. "1996-09-09") to avoid timezone shifting with new Date()
  const [year, month, day] = data.solarDate.split('-').map(Number)
  const calendarDayOfWeek = new Date(year, month - 1, day).getDay()
  const calendarDayName = THAI_DAYS[calendarDayOfWeek]
  const isAdjusted = data.dayOfWeek !== calendarDayOfWeek

  const solarDisplayTH = `${day} ${new Date(year, month - 1, day).toLocaleDateString('th-TH', { month: 'long' })} ${year + 543}`
  const solarDisplayAD = `${day}/${month}/${year}`
  const timeStr = `${String(data.timeHour).padStart(2, '0')}:${String(data.timeMinute).padStart(2, '0')} น.`

  return (
    <>
      <Card className="w-full max-w-4xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>พื้นดวงชะตา</CardTitle>
          <Badge>
            {sex === 'M' ? 'ชาย' : 'หญิง'}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Name */}
            <div className="flex flex-col gap-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">เจ้าชะตา</span>
              <span className="text-2xl font-bold text-primary dark:text-teal-400">{name || 'ไม่ระบุชื่อ'}</span>
            </div>

            {/* Birth Details — Solar */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">ข้อมูลการเกิด (สุริยคติ)</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-0">
                <div className="flex flex-col col-span-2 sm:col-span-1">
                  <span className="text-xs text-muted-foreground mb-1">วันที่เกิด</span>
                  <span className="font-semibold text-base">{solarDisplayTH}</span>
                  <span className="text-xs text-muted-foreground mt-0.5">({solarDisplayAD})</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">เวลาเกิด</span>
                  <span className="font-semibold text-base">{timeStr}</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">วันเกิด (ปฏิทิน)</span>
                  <span className="font-semibold text-base">วัน{calendarDayName}</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">ปีนักษัตร</span>
                  <span className="font-semibold text-base">{animalYearLabel}</span>
                </div>
              </div>
            </div>

            {/* Lunar Calendar */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">ข้อมูลปฏิทินจันทรคติ</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-0">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">วันจันทรคติ</span>
                  <span className="font-semibold text-base">{lunarPhase} {data.lunarDay} ค่ำ</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">เดือนจันทรคติ</span>
                  <span className="font-semibold text-base">เดือน {data.lunarMonth}</span>
                </div>

                <div className="flex flex-col col-span-2">
                  <span className="text-xs text-muted-foreground mb-1">วันที่มีผลต่อดวง</span>
                  <span className="font-semibold text-base">วัน{effectiveDayName}</span>
                  {data.sunriseTime && (
                    <span className="text-xs text-muted-foreground mt-1">พระอาทิตย์ขึ้น {data.sunriseTime} น.</span>
                  )}
                  {isAdjusted && (
                    <span className="text-xs text-amber-500 mt-0.5">
                      ⚠ ปรับจากวัน{calendarDayName} (เกิดก่อนพระอาทิตย์ขึ้น)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Seven Number Table */}
      {data.matrix && data.matrix.length > 0 && (
        <>
          <SevenNumberTable matrix={data.matrix} />
        </>
      )}
    </>
  )
}

export default SevenNumberChart