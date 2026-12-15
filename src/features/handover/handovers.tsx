import { createContext, useContext, useState, type ReactNode } from "react"

export type HandoverEntry = {
  id: number
  category: string
  author: string
  recordTime: string
  registeredAt: number
  title: string
  content: string
}

type HandoverInput = Omit<HandoverEntry, "id" | "registeredAt">

type HandoversContextValue = {
  records: HandoverEntry[]
  addRecord: (record: HandoverInput) => void
  updateRecord: (id: number, content: string) => void
  deleteRecord: (id: number) => void
}

const HandoversContext = createContext<HandoversContextValue | null>(null)

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()

/** 오늘 0시 이전에 등록된 인수인계. 오늘 등록분은 제외한다. */
export const registeredThroughYesterday = (registeredAt: number, now: Date) => registeredAt < startOfDay(now)

export const HandoversProvider = ({ children }: { children: ReactNode }) => {
  const [records, setRecords] = useState<HandoverEntry[]>([])

  const addRecord = (record: HandoverInput) => {
    const registeredAt = Date.now()
    setRecords((current) => [...current, { ...record, id: registeredAt, registeredAt }])
  }

  const updateRecord = (id: number, content: string) => {
    setRecords((current) => current.map((record) => (record.id === id ? { ...record, content } : record)))
  }

  const deleteRecord = (id: number) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  return (
    <HandoversContext.Provider value={{ records, addRecord, updateRecord, deleteRecord }}>
      {children}
    </HandoversContext.Provider>
  )
}

export const useHandovers = () => {
  const value = useContext(HandoversContext)
  if (!value) throw new Error("HandoversProvider가 필요합니다.")
  return value
}
