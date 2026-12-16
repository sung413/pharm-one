/** 양력 고정 공휴일 + 음력 연휴(연도별 표) + 알려진 대체공휴일 */

const pad = (value: number) => String(value).padStart(2, "0")

export const toDateKey = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const parseDateKey = (key: string) => {
  const [year, month, day] = key.split("-").map(Number)
  return new Date(year, month - 1, day)
}

const FIXED: { month: number; day: number; name: string }[] = [
  { month: 1, day: 1, name: "신정" },
  { month: 3, day: 1, name: "삼일절" },
  { month: 5, day: 5, name: "어린이날" },
  { month: 6, day: 6, name: "현충일" },
  { month: 8, day: 15, name: "광복절" },
  { month: 10, day: 3, name: "개천절" },
  { month: 10, day: 9, name: "한글날" },
  { month: 12, day: 25, name: "크리스마스" },
]

/** 설·추석·부처님오신날 및 대체공휴일 (2024–2032) */
const YEARLY: Record<number, { key: string; name: string }[]> = {
  2024: [
    { key: "2024-02-09", name: "설날 연휴" },
    { key: "2024-02-10", name: "설날" },
    { key: "2024-02-11", name: "설날 연휴" },
    { key: "2024-02-12", name: "대체공휴일" },
    { key: "2024-05-06", name: "대체공휴일" },
    { key: "2024-05-15", name: "부처님오신날" },
    { key: "2024-09-16", name: "추석 연휴" },
    { key: "2024-09-17", name: "추석" },
    { key: "2024-09-18", name: "추석 연휴" },
  ],
  2025: [
    { key: "2025-01-27", name: "임시공휴일" },
    { key: "2025-01-28", name: "설날 연휴" },
    { key: "2025-01-29", name: "설날" },
    { key: "2025-01-30", name: "설날 연휴" },
    { key: "2025-03-03", name: "대체공휴일" },
    { key: "2025-05-05", name: "어린이날·부처님오신날" },
    { key: "2025-05-06", name: "대체공휴일" },
    { key: "2025-10-05", name: "추석 연휴" },
    { key: "2025-10-06", name: "추석" },
    { key: "2025-10-07", name: "추석 연휴" },
    { key: "2025-10-08", name: "대체공휴일" },
  ],
  2026: [
    { key: "2026-02-16", name: "설날 연휴" },
    { key: "2026-02-17", name: "설날" },
    { key: "2026-02-18", name: "설날 연휴" },
    { key: "2026-05-24", name: "부처님오신날" },
    { key: "2026-05-25", name: "대체공휴일" },
    { key: "2026-09-24", name: "추석 연휴" },
    { key: "2026-09-25", name: "추석" },
    { key: "2026-09-26", name: "추석 연휴" },
    { key: "2026-10-09", name: "한글날" },
  ],
  2027: [
    { key: "2027-02-06", name: "설날 연휴" },
    { key: "2027-02-07", name: "설날" },
    { key: "2027-02-08", name: "설날 연휴" },
    { key: "2027-02-09", name: "대체공휴일" },
    { key: "2027-05-13", name: "부처님오신날" },
    { key: "2027-09-14", name: "추석 연휴" },
    { key: "2027-09-15", name: "추석" },
    { key: "2027-09-16", name: "추석 연휴" },
    { key: "2027-10-04", name: "대체공휴일" },
    { key: "2027-10-11", name: "대체공휴일" },
  ],
  2028: [
    { key: "2028-01-26", name: "설날 연휴" },
    { key: "2028-01-27", name: "설날" },
    { key: "2028-01-28", name: "설날 연휴" },
    { key: "2028-05-02", name: "부처님오신날" },
    { key: "2028-10-02", name: "추석 연휴" },
    { key: "2028-10-03", name: "추석·개천절" },
    { key: "2028-10-04", name: "추석 연휴" },
    { key: "2028-10-05", name: "대체공휴일" },
  ],
  2029: [
    { key: "2029-02-12", name: "설날 연휴" },
    { key: "2029-02-13", name: "설날" },
    { key: "2029-02-14", name: "설날 연휴" },
    { key: "2029-05-20", name: "부처님오신날" },
    { key: "2029-05-21", name: "대체공휴일" },
    { key: "2029-09-21", name: "추석 연휴" },
    { key: "2029-09-22", name: "추석" },
    { key: "2029-09-23", name: "추석 연휴" },
    { key: "2029-09-24", name: "대체공휴일" },
  ],
  2030: [
    { key: "2030-02-02", name: "설날 연휴" },
    { key: "2030-02-03", name: "설날" },
    { key: "2030-02-04", name: "설날 연휴" },
    { key: "2030-02-05", name: "대체공휴일" },
    { key: "2030-05-06", name: "대체공휴일" },
    { key: "2030-05-09", name: "부처님오신날" },
    { key: "2030-09-11", name: "추석 연휴" },
    { key: "2030-09-12", name: "추석" },
    { key: "2030-09-13", name: "추석 연휴" },
  ],
  2031: [
    { key: "2031-01-22", name: "설날 연휴" },
    { key: "2031-01-23", name: "설날" },
    { key: "2031-01-24", name: "설날 연휴" },
    { key: "2031-04-28", name: "부처님오신날" },
    { key: "2031-09-30", name: "추석 연휴" },
    { key: "2031-10-01", name: "추석" },
    { key: "2031-10-02", name: "추석 연휴" },
  ],
  2032: [
    { key: "2032-02-10", name: "설날 연휴" },
    { key: "2032-02-11", name: "설날" },
    { key: "2032-02-12", name: "설날 연휴" },
    { key: "2032-05-16", name: "부처님오신날" },
    { key: "2032-05-17", name: "대체공휴일" },
    { key: "2032-09-19", name: "추석 연휴" },
    { key: "2032-09-20", name: "추석" },
    { key: "2032-09-21", name: "추석 연휴" },
  ],
}

const holidayCache = new Map<number, Map<string, string>>()

const holidaysForYear = (year: number) => {
  const cached = holidayCache.get(year)
  if (cached) return cached

  const map = new Map<string, string>()
  for (const item of FIXED) {
    map.set(`${year}-${pad(item.month)}-${pad(item.day)}`, item.name)
  }
  for (const item of YEARLY[year] ?? []) {
    map.set(item.key, item.name)
  }
  holidayCache.set(year, map)
  return map
}

export const holidayName = (date: Date | string) => {
  const key = typeof date === "string" ? date : toDateKey(date)
  const year = Number(key.slice(0, 4))
  return holidaysForYear(year).get(key) ?? null
}

export const isWeekend = (date: Date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}

export const isSunday = (date: Date) => date.getDay() === 0
export const isSaturday = (date: Date) => date.getDay() === 6
