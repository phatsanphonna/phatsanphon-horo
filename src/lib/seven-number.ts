/**
 * Calculates the Seven Number (เลขเจ็ดตัวเก้าฐาน) matrix from birth data.
 *
 * NOTE: `calculateMonthOfSevenNumber` uses a simple modulo cycle (Jan=1…Jul=7, Aug=1…).
 * Verify this against your original Svelte implementation if results differ.
 */

/** Maps solar month (1–12) to a Seven Number base (1–7). */
function calculateMonthOfSevenNumber(month: number): number {
  return ((month - 1) % 7) + 1
}

interface SevenNumberInput {
  /** 0=Sun … 6=Sat, already adjusted for pre-sunrise births */
  dayOfWeek: number
  /** Lunar month 1–12 from the Thai calendar DB */
  lunarMonth: number
  /** Animal year from DB (1=ชวด … 12=กุน), replaces calculateThaiZodiac */
  animalYear: number
}

export function calculateSevenNumber({ dayOfWeek, lunarMonth, animalYear }: SevenNumberInput): number[][] {
  // Base inputs (all 1–7 in Thai seven-number convention)
  // dayOfWeek: 0=Sun, 1=Mon ... 6=Sat
  const sevenNumberDOW = dayOfWeek === 0 ? 1 : dayOfWeek + 1
  const sevenNumberMonth = calculateMonthOfSevenNumber(lunarMonth)
  const sevenNumberZodiac = ((animalYear - 1) % 7) + 1

  const matrix: number[][] = []

  /** Generates a 7-element row starting from `start`, cycling 1–7. */
  const makeRow = (start: number): number[] =>
    Array.from({ length: 7 }, (_, i) => {
      const base = ((start + i - 1) % 7) + 1
      return base === 0 ? 7 : base
    })

  // Base 1 — Day of week row. Example: sevenNumberDOW=4 → [4,5,6,7,1,2,3]
  matrix.push(makeRow(sevenNumberDOW))

  // Base 2 — Month row. Example: sevenNumberMonth=3 → [3,4,5,6,7,1,2]
  matrix.push(makeRow(sevenNumberMonth))

  // Base 3 — Zodiac row. Example: sevenNumberZodiac=5 → [5,6,7,1,2,3,4]
  matrix.push(makeRow(sevenNumberZodiac))

  // Base 4 — Sum of bases 1+2+3 column by column
  matrix.push(matrix[0].map((_, col) => matrix[0][col] + matrix[1][col] + matrix[2][col]))

  // Base 5 — Base 4 normalised to 1–7
  matrix.push(matrix[3].map(v => ((v - 1) % 7) + 1))

  // Base 6 — Base 5 × 2, normalised to 1–7
  matrix.push(matrix[4].map(v => ((v * 2 - 1) % 7) + 1))

  // Base 7 — Base 6 × 2, normalised to 1–7
  matrix.push(matrix[5].map(v => ((v * 2 - 1) % 7) + 1))

  // Base 8 — Starts with base5[0], then follows base 7 from that position forward
  const base8Start = matrix[4][0]
  const base8StartIdx = matrix[6].findIndex(n => n === base8Start)
  const base8 = [base8Start, ...Array.from({ length: 6 }, (_, i) =>
    matrix[6][(base8StartIdx + i + 1) % 7]
  )]
  matrix.push(base8)

  // Base 9 — Ends with (base5[6] + base8[6] - 1) % 7 + 1, then traverses base 7 reversed
  const base9LastNum = (matrix[4][6] + matrix[7][6] - 1) % 7 + 1
  const base9LastIdx = matrix[6].findIndex(n => n === base9LastNum)
  const base9 = [base9LastNum, ...Array.from({ length: 6 }, (_, i) =>
    matrix[6][(base9LastIdx + i + 1) % 7]
  )].reverse()
  matrix.push(base9)

  return matrix
}
