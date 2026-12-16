import { createContext, useContext, useState, type ReactNode } from "react"
import { toDateKey } from "@/features/schedule/holidays"

export type ScheduleEntry = {
  id: number
  date: string
  title: string
  content: string
  author: string
  authorId: string
  time: string
  allDay: boolean
  registeredAt: number
}

type ScheduleInput = {
  date: string
  title: string
  content: string
  author: string
  authorId: string
  time: string
  allDay: boolean
}

type ScheduleUpdate = {
  title: string
  content: string
  time: string
  allDay: boolean
  date: string
}

type SchedulesContextValue = {
  records: ScheduleEntry[]
  addRecord: (input: ScheduleInput) => void
  updateRecord: (id: number, next: ScheduleUpdate) => void
  deleteRecord: (id: number) => void
  forDate: (date: Date | string) => ScheduleEntry[]
}

const SchedulesContext = createContext<SchedulesContextValue | null>(null)

const sortSchedules = (items: ScheduleEntry[]) =>
  [...items].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date)
    if (a.allDay !== b.allDay) return a.allDay ? -1 : 1
    if (a.time !== b.time) return a.time.localeCompare(b.time)
    return a.registeredAt - b.registeredAt
  })

export const SchedulesProvider = ({ children }: { children: ReactNode }) => {
  const [records, setRecords] = useState<ScheduleEntry[]>([])

  const addRecord = (input: ScheduleInput) => {
    const registeredAt = Date.now()
    setRecords((current) =>
      sortSchedules([
        ...current,
        {
          ...input,
          id: registeredAt,
          registeredAt,
        },
      ]),
    )
  }

  const updateRecord = (id: number, next: ScheduleUpdate) => {
    setRecords((current) =>
      sortSchedules(current.map((record) => (record.id === id ? { ...record, ...next } : record))),
    )
  }

  const deleteRecord = (id: number) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  const forDate = (date: Date | string) => {
    const key = typeof date === "string" ? date : toDateKey(date)
    return records.filter((record) => record.date === key)
  }

  return (
    <SchedulesContext.Provider value={{ records, addRecord, updateRecord, deleteRecord, forDate }}>
      {children}
    </SchedulesContext.Provider>
  )
}

export const useSchedules = () => {
  const value = useContext(SchedulesContext)
  if (!value) throw new Error("SchedulesProvider가 필요합니다.")
  return value
}
