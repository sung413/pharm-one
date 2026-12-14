const DAY = 24 * 60 * 60 * 1000

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

export type OrderArrival = {
  key: string
  title: string
  sort: number
}

export const orderArrival = (registeredAt: number, now: Date): OrderArrival => {
  const registered = new Date(registeredAt)
  const minutes = registered.getHours() * 60 + registered.getMinutes()
  const day = startOfDay(registered)
  let hour: 15 | 20 | null = null

  if (minutes < 13 * 60) {
    hour = 15
  } else if (minutes < 20 * 60) {
    hour = 20
  } else {
    day.setDate(day.getDate() + 1)
  }

  const diffDays = Math.round((day.getTime() - startOfDay(now).getTime()) / DAY)
  const when =
    diffDays === 0 ? "오늘" : diffDays === 1 ? "내일" : diffDays === -1 ? "어제" : `${day.getMonth() + 1}월 ${day.getDate()}일`
  const title =
    hour === 15 ? `${when} 오후 3시 도착` : hour === 20 ? `${when} 오후 8시 도착` : `${when} 도착`

  return {
    key: `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}-${hour ?? "day"}`,
    title,
    sort: day.getTime() + (hour ?? 24) * 60 * 60 * 1000,
  }
}
