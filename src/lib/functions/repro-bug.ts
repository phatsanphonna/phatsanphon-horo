import { getThaiLunarDate, getYearProperties } from "../lunar-calc"

const testDates = [
  {
    date: new Date(2004, 8, 29),
    label: "2004-09-29 (Should be แรม 1 ค่ำ เดือน 10)",
  },
  {
    date: new Date(2005, 2, 31),
    label: "2005-03-31 (Should be แรม 8 ค่ำ เดือน 4)",
  },
  {
    date: new Date(2005, 3, 1),
    label: "2005-04-01 (Should be แรม 9 ค่ำ เดือน 4)",
  },
]

console.log("--- Thai Lunar Debugging ---")
;[2002, 2003, 2004, 2005].forEach((y) => {
  const p = getYearProperties(y)
  console.log(
    `Year ${y}: Mas=${p.isAthikaMas}, Var=${p.isAthikaVar}, Days=${p.totalDays}, Dev=${p.deviation.toFixed(4)}`
  )
})

testDates.forEach((t) => {
  const result = getThaiLunarDate(t.date)
  console.log(`${t.label}:`, result)
})
