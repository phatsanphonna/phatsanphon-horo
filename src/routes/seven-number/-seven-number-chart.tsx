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
  }
  name?: string
  sex: 'M' | 'F'
}

const SevenNumberChart = ({ data, name, sex }: SevenNumberChartProps) => {
  const lunarPhase = data.isWaxing ? 'ข้างขึ้น' : 'ข้างแรม'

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
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground italic uppercase tracking-wider">เจ้าชะตา</span>
            <span className="text-2xl font-bold text-primary">{name || 'ไม่ระบุชื่อ'}</span>
          </div>
          
          <Separator />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col p-3 bg-muted/30 rounded-lg">
              <span className="text-xs text-muted-foreground uppercase mb-1">วันที่เกิด (สุริยคติ)</span>
              <span className="font-semibold text-lg">{new Date(data.solarDate).toLocaleDateString('th-TH', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            
            <div className="flex flex-col p-3 bg-muted/30 rounded-lg">
              <span className="text-xs text-muted-foreground uppercase mb-1">ปีนักษัตร</span>
              <span className="font-semibold text-lg">{data.animalYear}</span>
            </div>
            
            <div className="flex flex-col col-span-1 sm:col-span-2 p-3 bg-primary/5 rounded-lg border border-primary/10">
              <span className="text-xs text-muted-foreground uppercase mb-1">ปฏิทินจันทรคติ</span>
              <span className="font-bold text-xl text-primary">
                {lunarPhase} {data.lunarDay} ค่ำ เดือน {data.lunarMonth}
              </span>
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