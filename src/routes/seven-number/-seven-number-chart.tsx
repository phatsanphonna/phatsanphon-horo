import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface SevenNumberChartProps {
  data: {
    solarDate: string
    lunarDay: number
    isWaxing: boolean
    lunarMonth: number
    animalYear: string
    dayOfWeek: number
  }
  name?: string
  sex: 'M' | 'F'
}

const THAI_DAYS = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์']

const WORD_IN_CELL = [
		['อัตตะ', 'หินะ', 'ธานัง', 'ปิตา', 'มาตา', 'โภคา', 'มัชฌิมา'],
		['ตนุ', 'กดุมภะ', 'สหัชชะ', 'พันธุ', 'ปุตตะ', 'อริ', 'ปัตนิ'],
		['มรณะ', 'สุภะ', 'กัมมะ', 'ลาภะ', 'พยายะ', 'ทาสา', 'ทาสี'],
		Array.from({ length: 7 }, () => ''),
		Array.from({ length: 7 }, () => ''),
		Array.from({ length: 7 }, () => ''),
		Array.from({ length: 7 }, () => ''),
		['อาตมะ', 'ทาสา', 'สิทธิโชค', 'โภคทรัพย์', 'โจร', 'อุบาทว์', 'อุปถัมภ์'],
		['อัตตะ', 'สักกะ', 'ญาติ', 'ธะนัง', 'เคหัง', 'นาวัง', 'ภริยัง']
	];

const SevenNumberChart = ({ data, name, sex }: SevenNumberChartProps) => {
  const lunarPhase = data.isWaxing ? 'ข้างขึ้น' : 'ข้างแรม'
  const effectiveDayName = THAI_DAYS[data.dayOfWeek]

  // Parse the solarDate string (e.g. "1996-09-09") to avoid timezone shifting with new Date()
  const [year, month, day] = data.solarDate.split('-').map(Number)
  const calendarDayOfWeek = new Date(year, month - 1, day).getDay()
  const calendarDayName = THAI_DAYS[calendarDayOfWeek]
  const isAdjusted = data.dayOfWeek !== calendarDayOfWeek

  const solarDisplayTH = `${day} ${new Date(year, month - 1, day).toLocaleDateString('th-TH', { month: 'long' })} ${year + 543}`
  const solarDisplayAD = `${day}/${month}/${year}`

  return (
    <Card className="w-full max-w-4xl shadow-lg border-l-4 border-l-secondary animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b mb-4">
        <CardTitle className="text-2xl font-bold">พื้นดวงชะตา</CardTitle>
        <Badge variant={sex === 'M' ? 'default' : 'secondary'} className="px-3 py-1">
          {sex === 'M' ? 'ชาย' : 'หญิง'}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Name */}
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">เจ้าชะตา</span>
            <span className="text-2xl font-bold text-primary">{name || 'ไม่ระบุชื่อ'}</span>
          </div>

          <Separator />

          {/* Birth Details — Solar */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">ข้อมูลการเกิด (สุริยคติ)</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex flex-col p-3 bg-muted/30 rounded-lg col-span-2 sm:col-span-1">
                <span className="text-xs text-muted-foreground mb-1">วันที่เกิด</span>
                <span className="font-semibold text-base">{solarDisplayTH}</span>
                <span className="text-xs text-muted-foreground mt-0.5">({solarDisplayAD})</span>
              </div>

              <div className="flex flex-col p-3 bg-muted/30 rounded-lg">
                <span className="text-xs text-muted-foreground mb-1">วันเกิด (ปฏิทิน)</span>
                <span className="font-semibold text-base">วัน{calendarDayName}</span>
              </div>

              <div className="flex flex-col p-3 bg-muted/30 rounded-lg">
                <span className="text-xs text-muted-foreground mb-1">ปีนักษัตร</span>
                <span className="font-semibold text-base">{data.animalYear}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Lunar Calendar */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">ข้อมูลปฏิทินจันทรคติ</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col p-3 bg-primary/5 rounded-lg border border-primary/10">
                <span className="text-xs text-muted-foreground mb-1">วันจันทรคติ</span>
                <span className="font-bold text-xl text-primary">{lunarPhase} {data.lunarDay} ค่ำ</span>
              </div>

              <div className="flex flex-col p-3 bg-primary/5 rounded-lg border border-primary/10">
                <span className="text-xs text-muted-foreground mb-1">เดือนจันทรคติ</span>
                <span className="font-bold text-xl text-primary">เดือน {data.lunarMonth}</span>
              </div>

              <div className="flex flex-col p-3 bg-primary/5 rounded-lg border border-primary/10">
                <span className="text-xs text-muted-foreground mb-1">วันที่มีผลต่อดวง</span>
                <span className="font-bold text-xl text-primary">วัน{effectiveDayName}</span>
                {isAdjusted && (
                  <span className="text-xs text-amber-500 mt-1">
                    ⚠ ปรับจากวัน{calendarDayName} (เกิดก่อนพระอาทิตย์ขึ้น)
                  </span>
                )}
              </div>
            </div>
          </div>

          <Separator />

          <div className="pt-2 text-center">
            <p className="text-sm text-muted-foreground italic">ระบบกำลังรวบรวมข้อมูลเพื่อคำนวณฐานเลขเจ็ดตัว...</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default SevenNumberChart