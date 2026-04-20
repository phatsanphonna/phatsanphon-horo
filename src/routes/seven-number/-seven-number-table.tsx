import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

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

  return (
    <Card className="w-full overflow-x-auto">
      <CardHeader>
        <CardTitle>
          ตารางเลขเจ็ดตัวเก้าฐาน
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full table-fixed border-collapse text-foreground">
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
                    <td className="p-2 text-[10px] md:text-xs text-muted-foreground hidden md:table-cell whitespace-nowrap align-middle border-r border-border/50">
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
                            "text-sm md:text-lg font-bold tracking-tight",
                            isPredictiveRow ? "text-primary dark:text-teal-400" : "text-foreground/90"
                          )}>
                            {cell.value}
                          </span>
                          {(cell.word || rowIndex === 3) && (
                            <span className={cn(
                              "text-[8px] md:text-[11px] leading-tight font-medium",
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
      </CardContent>
    </Card>
  )
}

export default SevenNumberTable
