import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RiFullscreenLine } from "@remixicon/react"

interface SevenNumberTableProps {
  matrix: number[][]
}

const STAR_POWER: Record<number, string> = {
  3: 'อังคารเล็ก',
  4: 'พุธเล็ก',
  5: 'พฤหัสบดีเล็ก',
  6: 'อาทิตย์',
  7: 'เสาร์เล็ก',
  8: 'อังคาร',
  9: 'เกตุ',
  10: 'เสาร์',
  11: 'ราชาโชค',
  12: 'ราหู',
  13: 'มหาอุจจ์',
  14: 'จักรพรรดิ',
  15: 'จันทร์',
  16: 'โสฬสมงคล',
  17: 'พุธ',
  18: 'มหาจักรพรรดิ',
  19: 'พฤหัสบดี',
  20: 'เสาร์กำลังสอง',
  21: 'ศุกร์'
}

const WORD_IN_CELL: string[][] = [
  ['อัตตะ', 'หินะ', 'ธานัง', 'ปิตา', 'มาตา', 'โภคา', 'มัชฌิมา'],
  ['ตนุ', 'กดุมภะ', 'สหัชชะ', 'พันธุ', 'ปุตตะ', 'อริ', 'ปัตนิ'],
  ['มรณะ', 'สุภะ', 'กัมมะ', 'ลาภะ', 'พยายะ', 'ทาสา', 'ทาสี'],
  Array.from({ length: 7 }, () => ''),
  Array.from({ length: 7 }, () => ''),
  Array.from({ length: 7 }, () => ''),
  Array.from({ length: 7 }, () => ''),
  ['อาตมะ', 'ทาสา', 'สิทธิโชค', 'โภคทรัพย์', 'โจร', 'อุบาทว์', 'อุปถัมภ์'],
  ['อัตตะ', 'สักกะ', 'ญาติ', 'ธะนัง', 'เคหัง', 'นาวัง', 'ภริยัง']
]

const fillBorder = (row: number, col: number): string => {
  const fill: string[] = []
  const borderColor = 'border-border'

  if (row === 0 && col === 3) {
    fill.push(`border-l border-r ${borderColor}`)
  } else if ((row === 1 && col === 2) || (row === 1 && col === 4)) {
    fill.push(`border-t border-b ${borderColor}`)
  } else if (row === 1 && col === 3) {
    fill.push(`border ${borderColor}`)
  } else if (row === 2 && col === 3) {
    fill.push(`border-l border-r ${borderColor}`)
  }

  if (row === 3) {
    fill.push(`border-b border-t ${borderColor}`)
  }

  if (row === 6) {
    fill.push(`border-b ${borderColor}`)
  }

  return fill.join(' ')
}

const SevenNumberTable = ({ matrix }: SevenNumberTableProps) => {
  const combined = WORD_IN_CELL.map((row, rowIndex) =>
    row.map((word, colIndex) => ({
      word,
      value: matrix[rowIndex]?.[colIndex] ?? 0
    }))
  )

  const renderTable = (isZoomed = false) => (
    <div className={cn("overflow-x-auto pb-4", isZoomed && "max-h-[70vh] overflow-y-auto")}>
      <table className={cn("w-full table-fixed border-collapse text-foreground", isZoomed && "min-w-[600px] md:min-w-full")}>
        <tbody>
          {combined.map((row, rowIndex) => {
            const isPredictiveRow = rowIndex === 3
            const isSummaryRow = rowIndex >= 7

            return (
              <tr
                key={rowIndex}
                className={cn(
                  "transition-colors hover:bg-muted/50",
                  isSummaryRow && "bg-muted/30"
                )}
              >
                <td className={cn(
                  "p-2 text-[10px] md:text-xs text-muted-foreground whitespace-nowrap align-middle border-r border-border/50",
                  !isZoomed && "hidden md:table-cell"
                )}>
                  ฐานที่ {rowIndex + 1}
                </td>
                {row.map((cell, colIndex) => (
                  <td
                    key={colIndex}
                    className={cn(
                      'p-1.5 md:p-2 text-center align-middle relative group',
                      fillBorder(rowIndex, colIndex)
                    )}
                  >
                    <div className="flex flex-col items-center gap-0.5">
                      <span className={cn(
                        "font-bold tracking-tight",
                        isZoomed ? "text-lg md:text-2xl" : "text-sm md:text-lg",
                        isPredictiveRow ? "text-primary dark:text-teal-400" : "text-foreground/90"
                      )}>
                        {cell.value}
                      </span>
                      {(cell.word || rowIndex === 3) && (
                        <span className={cn(
                          "leading-tight font-medium",
                          isZoomed ? "text-[10px] md:text-sm" : "text-[8px] md:text-[11px]",
                          isPredictiveRow ? "text-primary/70 dark:text-teal-400/70" : "text-muted-foreground/80"
                        )}>
                          {rowIndex === 3 ? (STAR_POWER[cell.value] ?? '') : cell.word}
                        </span>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-xl">
          ตารางเลขเจ็ดตัวเก้าฐาน
        </CardTitle>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <RiFullscreenLine className="size-5" />
              <span className="sr-only">Zoom chart</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[95vw] w-full md:max-w-6xl p-6">
            <DialogHeader>
              <DialogTitle className="text-xl">ตารางเลขเจ็ดตัวเก้าฐาน</DialogTitle>
            </DialogHeader>
            <div className="mt-2 min-w-0 w-full">
              {renderTable(true)}
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {renderTable(false)}
      </CardContent>
    </Card>
  )
}

export default SevenNumberTable
