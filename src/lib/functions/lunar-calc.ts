/**
 * Thai Lunar Calendar Calculation Logic
 * Optimized for precision and consistency with Python/VBA implementations.
 * Supports years 1903 to 2460 (A.D.).
 */

const xlMod = (a: number, b: number) => a - b * Math.floor(a / b)

/** Standard Thai Astrology constants for month cycles. */
function getMonthCaps(totalDays: number): number[] {
  if (totalDays === 354) {
    return [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30]
  } else if (totalDays === 355) {
    return [29, 30, 29, 30, 29, 30, 30, 30, 29, 30, 29, 30]
  } else {
    // AthikaMas (384 days)
    return [29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30, 29, 30]
  }
}

interface YearProperties {
  isAthikaMas: boolean
  isAthikaVar: boolean
  deviation: number
  totalDays: number
}

const yearCache = new Map<number, YearProperties>()

/** Internal function to check AthikaMas purely on year index. */
function checkAthikaMas(year: number): boolean {
  const athi = xlMod(year - 78 - 0.45222, 2.7118886)
  return athi < 1
}

const DEVIATION_BASELINES: [number, number][] = [
  [1901, 0.122733000004352],
  [1906, 0.0191890000045229],
  [1911, -0.0843549999953059],
  [1916, -0.187898999995135],
  [1921, -0.291442999994964],
  [1926, 0.0744250000052413],
  [1931, -0.0291189999945876],
  [1936, -0.132662999994416],
  [1941, -0.236206999994245],
  [1946, -0.339750999994074],
  [1951, -0.443294999993903],
  [1956, -0.0774269999936981],
  [1961, -0.180970999993527],
  [1966, -0.284514999993356],
  [1971, -0.388058999993185],
  [1976, -0.491602999993014],
  [1981, -0.595146999992842],
  [1986, -0.698690999992671],
  [1991, -0.332822999992466],
  [1996, -0.436366999992295],
  [2001, -0.539910999992124],
  [2006, -0.643454999991953],
  [2011, 0.253001000008218],
  [2016, 0.149457000008389],
  [2021, -0.484674999991406],
  [2026, -0.588218999991235],
  [2031, 0.308237000008937],
  [2036, 0.204693000009108],
  [2041, 0.101149000009279],
  [2046, -0.00239499999055015],
  [2051, -0.105938999990379],
  [2056, 0.259929000009826],
  [2061, 0.156385000009997],
  [2066, 0.0528410000101682],
  [2071, -0.0507029999896607],
  [2076, -0.15424699998949],
  [2081, -0.257790999989318],
  [2086, 0.108077000010887],
  [2091, 0.00453300001105772],
  [2096, -0.0990109999887712],
  [2101, -0.2025549999886],
  [2106, -0.306098999988429],
  [2111, -0.409642999988258],
  [2116, -0.0437749999880528],
  [2121, -0.147318999987882],
  [2126, -0.250862999987711],
  [2131, -0.354406999987539],
  [2136, -0.457950999987368],
  [2141, -0.561494999987197],
  [2146, -0.665038999987026],
  [2151, -0.299170999986821],
  [2156, -0.40271499998665],
  [2161, -0.506258999986479],
  [2166, -0.609802999986308],
  [2171, -0.713346999986137],
  [2176, 0.183109000014035],
  [2181, -0.45102299998576],
  [2186, -0.554566999985589],
  [2191, 0.341889000014582],
  [2196, 0.238345000014753],
  [2201, 0.134801000014924],
  [2206, 0.0312570000150951],
  [2211, -0.0722869999847338],
  [2216, 0.293581000015471],
  [2221, 0.190037000015642],
  [2226, 0.0864930000158135],
  [2231, -0.0170509999840154],
  [2236, -0.120594999983844],
  [2241, -0.224138999983673],
  [2246, 0.141729000016532],
  [2251, 0.038185000016703],
  [2256, -0.0653589999831259],
  [2261, -0.168902999982955],
  [2266, -0.272446999982784],
  [2271, -0.375990999982613],
  [2276, -0.0101229999824075],
  [2281, -0.113666999982236],
  [2286, -0.217210999982065],
  [2291, -0.320754999981894],
  [2296, -0.424298999981723],
  [2301, -0.527842999981552],
  [2306, -0.631386999981381],
  [2311, -0.265518999981176],
  [2316, -0.369062999981005],
  [2321, -0.472606999980834],
  [2326, -0.576150999980662],
  [2331, -0.679694999980491],
  [2336, 0.21676100001968],
  [2341, -0.417370999980115],
  [2346, -0.520914999979944],
  [2351, -0.624458999979773],
  [2356, 0.271997000020398],
  [2361, 0.168453000020569],
  [2366, 0.0649090000207404],
  [2371, -0.0386349999790885],
  [2376, 0.327233000021117],
  [2381, 0.223689000021288],
  [2386, 0.120145000021459],
  [2391, 0.0166010000216299],
  [2396, -0.086942999978199],
  [2401, -0.190486999978028],
  [2406, 0.175381000022177],
  [2411, 0.0718370000223483],
  [2416, -0.0317069999774806],
  [2421, -0.135250999977309],
  [2426, -0.238794999977138],
  [2431, -0.342338999976967],
  [2436, 0.0235290000232378],
  [2441, -0.0800149999765911],
  [2446, -0.18355899997642],
  [2451, -0.287102999976249],
  [2456, -0.390646999976078],
]

/** Chronological year property calculation (resolves circular dependency). */
export function getYearProperties(year: number): YearProperties {
  if (yearCache.has(year)) return yearCache.get(year)!

  let fYear = 1901
  let fDev = 0
  for (let i = DEVIATION_BASELINES.length - 1; i >= 0; i--) {
    if (year >= DEVIATION_BASELINES[i][0]) {
      fYear = DEVIATION_BASELINES[i][0]
      fDev = DEVIATION_BASELINES[i][1]
      break
    }
  }

  let activeDev = fDev
  for (let y = fYear; y <= year; y++) {
    if (yearCache.has(y)) {
      const cached = yearCache.get(y)!
      activeDev = cached.deviation
      const inc = cached.isAthikaMas
        ? -0.102356
        : cached.isAthikaVar
          ? -0.632944
          : 0.367056
      activeDev += inc
      continue
    }

    const isAthiMas = checkAthikaMas(y)
    let isAthiVar = false

    if (!isAthiMas) {
      let cutOff = -0.0142223099315486
      if (checkAthikaMas(y + 1)) {
        cutOff = 0.0169501433191599
      }
      isAthiVar = activeDev > cutOff
    }

    const totalDays = isAthiMas ? 384 : isAthiVar ? 355 : 354
    const props: YearProperties = {
      isAthikaMas: isAthiMas,
      isAthikaVar: isAthiVar,
      deviation: activeDev,
      totalDays,
    }
    yearCache.set(y, props)

    const increment = isAthiMas ? -0.102356 : isAthiVar ? -0.632944 : 0.367056
    activeDev += increment
  }
  return yearCache.get(year)!
}

const CALENDAR_BASELINES: [number, number, number, number][] = [
  [1902, 1902, 10, 30],
  [1912, 1912, 11, 8],
  [1922, 1922, 10, 19],
  [1932, 1932, 10, 27],
  [1942, 1942, 11, 7],
  [1952, 1952, 10, 16],
  [1962, 1962, 10, 26],
  [1972, 1972, 11, 5],
  [1982, 1982, 10, 15],
  [1992, 1992, 10, 24],
  [2002, 2002, 11, 4],
  [2012, 2012, 10, 13],
  [2022, 2022, 10, 23],
  [2032, 2032, 11, 2],
  [2042, 2042, 11, 12],
  [2052, 2052, 10, 21],
  [2062, 2062, 11, 1],
  [2072, 2072, 11, 9],
  [2082, 2082, 10, 20],
  [2092, 2092, 10, 28],
  [2102, 2102, 11, 9],
  [2112, 2112, 10, 18],
  [2122, 2122, 10, 28],
  [2132, 2132, 11, 7],
  [2142, 2142, 10, 17],
  [2152, 2152, 10, 26],
  [2162, 2162, 11, 6],
  [2172, 2172, 10, 15],
  [2182, 2182, 10, 25],
  [2192, 2192, 11, 4],
  [2202, 2202, 11, 15],
  [2212, 2212, 10, 24],
  [2222, 2222, 11, 4],
  [2232, 2232, 11, 12],
  [2242, 2242, 10, 23],
  [2252, 2252, 11, 1],
  [2262, 2262, 11, 11],
  [2272, 2272, 10, 20],
  [2282, 2282, 10, 30],
  [2292, 2292, 11, 9],
  [2302, 2302, 10, 20],
  [2312, 2312, 10, 29],
  [2322, 2322, 11, 9],
  [2332, 2332, 10, 18],
  [2342, 2342, 10, 28],
  [2352, 2352, 11, 7],
  [2362, 2362, 11, 17],
  [2372, 2372, 10, 26],
  [2382, 2382, 11, 6],
  [2392, 2392, 11, 14],
  [2402, 2402, 10, 25],
  [2412, 2412, 11, 3],
  [2422, 2422, 11, 13],
  [2432, 2432, 10, 23],
  [2442, 2442, 11, 2],
  [2452, 2452, 11, 11],
]

export interface ThaiLunarResult {
  lunarDay: number
  isWaxing: boolean
  lunarMonth: number
  animalYear: number
}

/**
 * Main Thai Lunar Calendar engine.
 *
 * NOTE: This function calculates the lunar properties for the given solar date starting at
 * theoretical midnight. In Thai astrology, the day changes at sunrise (approx 06:00 AM).
 * If a person is born before sunrise, the caller should pass the previous day's Date object
 * to align with their astrological birth chart (วันที่มีผลต่อดวง).
 *
 * @param solarDate The solar date to calculate (Local date recommended).
 * @returns Structured Thai lunar data including Day, Month, and Animal Year.
 */
export function getThaiLunarDate(solarDate: Date): ThaiLunarResult | null {
  const year = solarDate.getFullYear()
  if (year < 1903 || year > 2460) return null

  let baseline = CALENDAR_BASELINES[0]
  const cYear = year - 1
  for (let i = CALENDAR_BASELINES.length - 1; i >= 0; i--) {
    if (cYear >= CALENDAR_BASELINES[i][0]) {
      baseline = CALENDAR_BASELINES[i]
      break
    }
  }

  const MS_PER_DAY = 1000 * 60 * 60 * 24
  let prevYearBirth = Date.UTC(baseline[1], baseline[2], baseline[3])
  const startYear = baseline[1]

  for (let i = startYear + 1; i <= year - 1; i++) {
    const props = getYearProperties(i)
    prevYearBirth += props.totalDays * MS_PER_DAY
  }

  // Exact reproduction of VBA's DayFromOne = RDayPrev + DayOfYear + 1
  // RDayPrev = DateDiff("d", prevYearBirth, Dec 31 of prev year)
  const dec31PrevYear = Date.UTC(year - 1, 11, 31)
  const rDayPrev = Math.round((dec31PrevYear - prevYearBirth) / MS_PER_DAY)

  // DayOfYear = DateDiff("d", Jan 1 of this year, targetDate)
  const jan1ThisYear = Date.UTC(year, 0, 1)
  const targetDateUTC = Date.UTC(
    year,
    solarDate.getMonth(),
    solarDate.getDate()
  )
  const dayOfYear = Math.round((targetDateUTC - jan1ThisYear) / MS_PER_DAY)

  const dofY = rDayPrev + dayOfYear + 1
  if (dofY < 1) return null

  const props = getYearProperties(year)
  let thM = 0
  let remainingDays = dofY
  const monthCaps = getMonthCaps(props.totalDays)

  for (let j = 0; j < monthCaps.length; j++) {
    thM = j + 1
    if (remainingDays <= monthCaps[j] && remainingDays > 0) break
    remainingDays -= monthCaps[j]
  }

  let isNextYear = false
  if (props.isAthikaMas) {
    if (thM > 13) {
      thM -= 13
      isNextYear = true
    }
    if (thM === 9) thM = 88
    else if (thM > 9) thM -= 1
  } else {
    if (thM > 12) {
      thM -= 12
      isNextYear = true
    }
  }

  const isWaxing = remainingDays <= 15
  const lunarDay = isWaxing ? remainingDays : remainingDays - 15

  let zodiacYear = year
  if (thM < 5 && !isNextYear) zodiacYear -= 1

  let animalYear = (zodiacYear % 12) - 3
  if (animalYear < 1) animalYear += 12

  return { lunarDay, isWaxing, lunarMonth: thM, animalYear }
}
