import { getThaiLunarDate, type ThaiLunarResult } from "./lunar-calc"

/**
 * Checks if a given lunar date is a Wan Phra (Buddhist Holy Day).
 * In Thailand, Wan Phra falls on:
 * - 8th day of the waxing moon
 * - 15th day of the waxing moon
 * - 8th day of the waning moon
 * - 15th day of the waning moon (or 14th if it's the last day of a short month)
 */
export function checkIsWanPhra(lunar: ThaiLunarResult): boolean {
  const is8th = lunar.lunarDay === 8
  const is15th = lunar.lunarDay === 15

  // Wan Phra on the waning moon:
  // 8th is always a Wan Phra.
  // 15th is a Wan Phra for 30-day months.
  // 14th is a Wan Phra for 29-day months (months 1, 3, 5, 7, 9, 11).
  const isLastDayOfShortMonth =
    !lunar.isWaxing &&
    lunar.lunarDay === 14 &&
    [1, 3, 5, 7, 9, 11].includes(lunar.lunarMonth)

  return is8th || is15th || isLastDayOfShortMonth
}

export interface DailyOmen {
  dateLabel: string
  dayName: string
  colorAuspicious: string[]
  colorForbidden: string
  directionAuspicious: string
  lunarPhase: string
  animalYearName: string
  isWanPhra: boolean
}

const ANIMAL_YEARS: Record<number, string> = {
  1: "ชวด",
  2: "ฉลู",
  3: "ขาล",
  4: "เถาะ",
  5: "มะโรง",
  6: "มะเส็ง",
  7: "มะเมีย",
  8: "มะแม",
  9: "วอก",
  10: "ระกา",
  11: "จอ",
  12: "กุน",
}

const DAYS_TH = [
  "อาทิตย์",
  "จันทร์",
  "อังคาร",
  "พุธ",
  "พฤหัสบดี",
  "ศุกร์",
  "เสาร์",
]

/**
 * Maps solar day (0-6) to auspicious colors and forbidden colors.
 * Standard Thai "Sii Mongkhon" (สีมงคล).
 */
const COLOR_MAP: Record<number, { good: string[]; bad: string }> = {
  0: { good: ["เขียว", "ม่วง"], bad: "น้ำเงิน" }, // Sunday
  1: { good: ["ม่วง", "ส้ม"], bad: "แดง" }, // Monday
  2: { good: ["ส้ม", "ทอง"], bad: "ขาว" }, // Tuesday
  3: { good: ["ทอง", "น้ำเงิน"], bad: "ชมพู" }, // Wednesday (Day)
  4: { good: ["แดง", "ขาว"], bad: "ม่วง" }, // Thursday
  5: { good: ["ชมพู", "เขียว"], bad: "ดำ" }, // Friday
  6: { good: ["น้ำเงิน", "แดง"], bad: "เขียว" }, // Saturday
}

const DIRECTION_MAP: Record<number, string> = {
  0: "ใต้",
  1: "ตะวันออก",
  2: "ใต้",
  3: "เหนือ",
  4: "ตะวันออกเฉียงเหนือ",
  5: "ตะวันออกเฉียงใต้",
  6: "ตะวันตกเฉียงใต้",
}

export function getDailyOmens(inputDate: Date = new Date()): DailyOmen {
  // Always use ICT (UTC+7) for consistency between server and client
  const ICT_OFFSET = 7 * 60 * 60 * 1000
  const utcTime =
    inputDate.getTime() + inputDate.getTimezoneOffset() * 60 * 1000
  const date = new Date(utcTime + ICT_OFFSET)

  const dow = date.getDay()
  const hour = date.getHours()

  // Handle Wednesday Night (Rahu) transition at 18:00 if needed
  let activeDow = dow
  let dayName = DAYS_TH[dow]

  if (dow === 3 && hour >= 18) {
    dayName = "พุธกลางคืน (ราหู)"
  }

  const lunar = getThaiLunarDate(date)
  let lunarPhase = "ไม่ทราบข้อมูล"
  let animalYearName = ""
  let isWanPhra = false

  if (lunar) {
    const phaseStr = lunar.isWaxing ? "ขึ้น" : "แรม"
    animalYearName = ANIMAL_YEARS[lunar.animalYear] || ""
    lunarPhase = `${phaseStr} ${lunar.lunarDay} ค่ำ เดือน ${lunar.lunarMonth} ปี${animalYearName}`
    isWanPhra = checkIsWanPhra(lunar)
  }

  return {
    dateLabel: inputDate.toLocaleDateString("th-TH", { dateStyle: "long", timeZone: "Asia/Bangkok" }),
    dayName,
    colorAuspicious: COLOR_MAP[activeDow].good,
    colorForbidden: COLOR_MAP[activeDow].bad,
    directionAuspicious: DIRECTION_MAP[dow],
    lunarPhase,
    animalYearName,
    isWanPhra,
  }
}
