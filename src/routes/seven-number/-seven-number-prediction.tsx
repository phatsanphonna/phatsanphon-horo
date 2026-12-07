import { ChevronDownIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSuspenseQuery } from "@tanstack/react-query"
import { useServerFn } from "@tanstack/react-start"
import { getHousePairMeaningsFn } from "@/lib/house.functions"
import { useMemo } from "react"


const HOUSE_NAMES: Record<number, string> = {
  2: "อัตตะ (ตัวของเจ้าชะตา)", 3: "หินะ (ความชั่วร้าย)", 4: "ธานัง (สิ่งของเครื่องใช้)", 5: "ปิตา (พ่อ ผู้ใหญ่ผู้ชาย)", 6: "มาตา (แม่ ผู้ใหญ่ผู้หญิง)", 7: "โภคา (ที่ดิน)", 8: "มัชฌิมา (ความพอประมาณ)",
  9: "ตนุ (ตัวของเจ้าชะตา)", 10: "กดุมภะ (รายได้)", 11: "สหัชชะ (เพื่อน)", 12: "พันธุ (ญาติ พี่น้อง)", 13: "ปุตตะ (ลูก หลาน เด็ก)", 14: "อริ (ศัตรู คู่แข่ง)", 15: "ปัตนิ (คู่ครอง หุ้นส่วน)",
  16: "มรณะ (ความตาย เจ็บป่วย)", 17: "สุภะ (ความดี ยศตำแหน่ง ชื่อเสียง)", 18: "กัมมะ (งานที่ทำ)", 19: "ลาภะ (ลาภผลที่ได้ ความสำเร็จ)", 20: "พยายะ (ความเจ็บป่วย)", 21: "ทาสา (บริวารเพศเดียวกับเจ้าชะตา การกระทำเพื่อส่วนรวม)", 22: "ทาสี (บริวารเพศตรงข้ามกับเจ้าชะตา การกระทำเพื่อตนเอง)"
}

// "อัตตะ (ตัวของเจ้าชะตา)" -> "อัตตะ"
const shortName = (name: string) => name.split(" (")[0]

interface SevenNumberPredictionProps {
  matrix: number[][]
}

const SevenNumberPrediction = ({ matrix }: SevenNumberPredictionProps) => {
  const getMeanings = useServerFn(getHousePairMeaningsFn)

  // Generate pairs based on Row 0 (Houses 2-8) and where their planets land
  const columnConnections = useMemo(() => {
    const connections: { mainHouseId: number, pairs: { a: number, b: number }[] }[] = []

    for (let col = 0; matrix.length >= 3 && col < 7; col++) {
      const mainHouseId = 2 + col
      const planet = matrix[0][col]
      const houses: number[] = [mainHouseId]

      // Find where this same planet lands in Row 1 and Row 2
      const row1Col = matrix[1].indexOf(planet)
      if (row1Col !== -1) houses.push(9 + row1Col)

      const row2Col = matrix[2].indexOf(planet)
      if (row2Col !== -1) houses.push(16 + row2Col)

      if (houses.length >= 2) {
        const pPairs: { a: number, b: number }[] = []
        pPairs.push({ a: houses[0], b: houses[1] })
        if (houses.length === 3) {
          pPairs.push({ a: houses[0], b: houses[2] })
          pPairs.push({ a: houses[1], b: houses[2] })
        }
        connections.push({ mainHouseId, pairs: pPairs })
      }
    }
    return connections
  }, [matrix])

  // Flatten all pairs for fetching
  const allPairs = useMemo(() => {
    return columnConnections.flatMap(c => c.pairs)
  }, [columnConnections])

  const { data: meanings } = useSuspenseQuery({
    queryKey: ['house-pair-meanings', allPairs],
    queryFn: () => getMeanings({ data: allPairs })
  })

  // Group meanings by main house (Row 0)
  const results = useMemo(() => {
    return columnConnections.map(c => {
      const pMeanings = c.pairs.map(p => {
        const found = meanings.find(m =>
          (m.houseA === p.a && m.houseB === p.b) ||
          (m.houseA === p.b && m.houseB === p.a)
        )
        return {
          nameA: HOUSE_NAMES[p.a],
          nameB: HOUSE_NAMES[p.b],
          found: !!found?.meaning,
          meaning: found?.meaning
        }
      })

      // Get the unique house names involved in this planet's path
      const uniqueHouseIds = [c.mainHouseId]
      c.pairs.forEach(p => {
        if (!uniqueHouseIds.includes(p.a)) uniqueHouseIds.push(p.a)
        if (!uniqueHouseIds.includes(p.b)) uniqueHouseIds.push(p.b)
      })
      const houseNames = uniqueHouseIds.map(id => HOUSE_NAMES[id])

      return {
        mainHouseId: c.mainHouseId,
        houseNames,
        meanings: pMeanings
      }
    })
  }, [meanings, columnConnections])

  if (matrix.length < 3) return null

  return (
    <Card className="w-full max-w-6xl">
      <CardHeader>
        <CardTitle>วิเคราะห์ความสัมพันธ์ของเรือนชะตา</CardTitle>
      </CardHeader>
      <CardContent className="divide-y">
        {results.map((res, id) => {
          const known = res.meanings.filter((item) => item.found)

          return (
            <details key={res.mainHouseId} open={id === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {res.houseNames.map(shortName).join(" · ")}
                <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>

              <div className="space-y-5 pb-5">
                <ul className="space-y-1 text-muted-foreground">
                  {res.houseNames.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>

                {known.map((item) => (
                  <div key={item.nameA + item.nameB}>
                    <h4 className="mb-1 font-medium text-primary">
                      {shortName(item.nameA)} + {shortName(item.nameB)}
                    </h4>
                    <p className="text-base leading-relaxed">{item.meaning}</p>
                  </div>
                ))}

                {known.length === 0 && <p>ยังไม่มีคำทำนายสำหรับเรือนกลุ่มนี้</p>}
              </div>
            </details>
          )
        })}

        {results.length === 0 && (
          <div className="p-12 text-center text-muted-foreground">
            <p>ยังไม่มีข้อมูลคำทำนายในขณะนี้</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default SevenNumberPrediction
