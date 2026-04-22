import { Card, CardHeader, CardTitle, CardContent, CardAction } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { RiCheckLine, RiErrorWarningLine, RiLoader4Line, RiMoonFill, RiSaveLine } from '@remixicon/react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import SevenNumberTable from './-seven-number-table'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { listSavedBirthDates, saveBirthDate } from '@/lib/functions/date-of-birth'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useServerFn } from '@tanstack/react-start'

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
    sunsetTime?: string
    isAnimalYearShifted?: boolean
    solarAnimalYear?: number
    isWednesdayNight?: boolean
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
  const saveBirthDateFn = useServerFn(saveBirthDate)
  const listSavedBirthDatesFn = useServerFn(listSavedBirthDates)
  const { data: session } = authClient.useSession()
  const queryClient = useQueryClient()

  const [year, month, day] = data.solarDate.split('-').map(Number)
  const calendarDayOfWeek = new Date(year, month - 1, day).getDay()
  const calendarDayName = THAI_DAYS[calendarDayOfWeek]
  const isAdjusted = data.dayOfWeek !== calendarDayOfWeek
  const isAnimalShifted = data.isAnimalYearShifted

  const { data: savedDates } = useQuery({
    queryKey: ['saved-birth-dates'],
    queryFn: () => listSavedBirthDatesFn(),
    enabled: !!session
  })

  const isAlreadySaved = savedDates?.some(d => 
    d.name === (name || 'ไม่ระบุชื่อ') && 
    d.year === year && 
    d.month === month && 
    d.day === day
  )

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!session) {
        toast.error('กรุณาเข้าสู่ระบบเพื่อบันทึกข้อมูล')
        return
      }
      return await saveBirthDateFn({
        data: {
          name: name || 'ไม่ระบุชื่อ',
          year,
          month,
          day
        }
      })
    },
    onSuccess: () => {
      toast.success('บันทึกข้อมูลเรียบร้อยแล้ว')
      queryClient.invalidateQueries({ queryKey: ['saved-birth-dates'] })
    },
    onError: (error) => {
      console.error('Save birth date error:', error)
      toast.error('เกิดข้อผิดพลาดในการบันทึกข้อมูล')
    }
  })

  const lunarPhase = data.isWaxing ? 'ข้างขึ้น' : 'ข้างแรม'
  const isWedNight = data.isWednesdayNight
  const rawDayName = THAI_DAYS[data.dayOfWeek]
  const effectiveDayName = (data.dayOfWeek === 3 && isWedNight) ? 'พุธกลางคืน (ราหู)' : rawDayName
  const animalYearLabel = data.animalYear ? (ANIMAL_YEARS[data.animalYear] ?? `ปีที่ ${data.animalYear}`) : '—'

  // Parse the solarDate string (e.g. "1996-09-09") to avoid timezone shifting with new Date()
  const solarAnimalYearLabel = data.solarAnimalYear ? (ANIMAL_YEARS[data.solarAnimalYear] ?? `ปีที่ ${data.solarAnimalYear}`) : '—'

  const solarDisplayTH = `${day} ${new Date(year, month - 1, day).toLocaleDateString('th-TH', { month: 'long' })} ${year + 543}`
  const solarDisplayAD = `${day}/${month}/${year}`
  const timeStr = `${String(data.timeHour).padStart(2, '0')}:${String(data.timeMinute).padStart(2, '0')}`

  // Age calculations
  const today = new Date()
  const ageYears = (() => {
    let y = today.getFullYear() - year
    if (today.getMonth() < month - 1 || (today.getMonth() === month - 1 && today.getDate() < day)) y -= 1
    return y
  })()
  const ageMonthsRemainder = (() => {
    let m = (today.getFullYear() - year) * 12 + (today.getMonth() - (month - 1))
    if (today.getDate() < day) m -= 1
    return m % 12
  })()
  const ageDaysComp = (() => {
    const prev = new Date(today.getFullYear(), today.getMonth(), 0)
    if (today.getDate() >= day) return today.getDate() - day
    return prev.getDate() - day + today.getDate()
  })()
  const ageYang = ageYears + 1

  return (
    <TooltipProvider>
      <Card className="w-full max-w-4xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className='flex gap-1 items-center'>
            <span>
              พื้นดวงชะตา
            </span>
            <Badge>
              {sex === 'M' ? 'ชาย' : 'หญิง'}
            </Badge>
          </CardTitle>
          <CardAction>
            {session ? (
              <Button 
                variant={isAlreadySaved ? 'outline' : 'secondary'}
                onClick={() => !isAlreadySaved && saveMutation.mutate()}
                disabled={saveMutation.isPending || isAlreadySaved}
              >
                {saveMutation.isPending ? (
                  <RiLoader4Line className="animate-spin" />
                ) : isAlreadySaved ? (
                  <RiCheckLine className="text-green-500" />
                ) : (
                  <RiSaveLine />
                )}
                {isAlreadySaved ? 'บันทึกแล้ว' : 'บันทึกวันเดือนปีเกิด'}
              </Button>
            ) : (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="cursor-not-allowed">
                    <Button variant='secondary' disabled className="pointer-events-none opacity-50">
                      <RiSaveLine />บันทึกวันเดือนปีเกิด
                    </Button>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>กรุณาเข้าสู่ระบบเพื่อบันทึกข้อมูล</p>
                </TooltipContent>
              </Tooltip>
            )}
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Name */}
            <div className="flex flex-col gap-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">เจ้าชะตา</span>
              <span className="text-2xl font-bold text-primary dark:text-teal-400">{name || 'ไม่ระบุชื่อ'}</span>
            </div>

            {/* Section 1: Birth Details — Solar */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">ข้อมูลการเกิด (สุริยคติ)</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 px-0 items-start">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">วันที่เกิด</span>
                  <span className="font-semibold text-base">{solarDisplayTH}</span>
                  <span className="text-xs text-muted-foreground mt-0.5">({solarDisplayAD})</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">เวลาเกิด</span>
                  <span className="font-semibold text-base">{timeStr} น.</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">วันเกิด (ปฏิทิน)</span>
                  <span className="font-semibold text-base">วัน{calendarDayName}</span>
                </div>

                {/* Age */}
                <div className="flex flex-col col-span-2 md:col-span-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">อายุ</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground mb-1">อายุ</span>
                      <span className="font-semibold text-base">
                        {ageYears} ปี {ageMonthsRemainder} เดือน {ageDaysComp} วัน
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground mb-1">อายุเต็ม / ราชการ</span>
                      <span className="font-semibold text-base">{ageYears} ปี</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground mb-1">อายุย่าง / โหร</span>
                      <span className="font-semibold text-base">{ageYang} ปี</span>
                      <span className="text-xs text-muted-foreground mt-0.5">เข้าปีที่ {ageYang}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Lunar Calendar */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">ข้อมูลปฏิทินจันทรคติ</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 px-0 items-start">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">วันจันทรคติ</span>
                  <span className="font-semibold text-base">{lunarPhase} {data.lunarDay} ค่ำ</span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">เดือนจันทรคติ</span>
                  <span className="font-semibold text-base">เดือน {data.lunarMonth}</span>
                </div>
              </div>
            </div>

            {/* Section 3: Astrological Data */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">ข้อมูลทางโหราศาสตร์</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 px-0 items-start">
                <div className="flex flex-col col-span-2 md:col-span-1">
                  <span className="text-xs text-muted-foreground mb-1">วันทางโหราศาสตร์</span>
                  <div className="flex items-center gap-1.5">
                    {(isAdjusted || isWedNight) ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-1.5 cursor-help">
                            <span className="font-semibold text-base text-red-500">
                              วัน{effectiveDayName}
                            </span>
                            <RiErrorWarningLine className="size-4 text-red-500" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <div className="space-y-1">
                            {isAdjusted && <p>ปรับวันเกิดจากวัน{calendarDayName} (ก่อนพระอาทิตย์ขึ้น)</p>}
                            {isWedNight && <p>วันพุธกลางคืน (ราหู)</p>}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <span className="font-semibold text-base">
                        วัน{effectiveDayName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground mb-1">ปีนักษัตร</span>
                  <div className="flex items-center gap-1.5">
                    {isAnimalShifted ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="flex items-center gap-1.5 cursor-help">
                            <span className="font-semibold text-base text-red-500">
                              {animalYearLabel}
                            </span>
                            <RiErrorWarningLine className="size-4 text-red-500" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>ปรับปีนักษัตรจาก{solarAnimalYearLabel}</p>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <span className="font-semibold text-base">
                        {animalYearLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col col-span-2 md:col-span-1">
                  <span className="text-xs text-muted-foreground mb-1">ข้อมูลดวงอาทิตย์</span>
                  <div className="flex flex-col gap-0.5">
                    {data.sunriseTime && (
                      <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                        พระอาทิตย์ขึ้น {data.sunriseTime} น.
                      </span>
                    )}
                    {data.sunsetTime && (
                      <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                        พระอาทิตย์ตก {data.sunsetTime} น.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Astrological Adjustments Section — Simplified with Badges */}
            {(isAdjusted || isAnimalShifted || isWedNight) && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-semibold text-muted-foreground mr-1">หมายเหตุหลักโหร:</span>
                {isAdjusted && (
                  <Badge variant="secondary">
                    ปรับวันเกิดจากวัน{calendarDayName}
                  </Badge>
                )}
                {isWedNight && (
                  <Badge variant="secondary">
                    <RiMoonFill /> พุธกลางคืน (ราหู)
                  </Badge>
                )}
                {isAnimalShifted && (
                  <Badge variant="secondary">
                    ปรับปีนักษัตรจาก{solarAnimalYearLabel}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Seven Number Table */}
      {data.matrix && data.matrix.length > 0 && (
        <>
          <SevenNumberTable matrix={data.matrix} />
        </>
      )}
    </TooltipProvider>
  )
}

export default SevenNumberChart