import { createContext, useContext, useState, type ReactNode } from "react"

export type HandoverEntry = {
  id: number
  category: string
  author: string
  date: string
  recordTime: string
  registeredAt: number
  title: string
  content: string
}

type HandoverInput = Omit<HandoverEntry, "id" | "registeredAt">

type HandoverUpdate = {
  content: string
  date: string
  recordTime: string
}

type HandoversContextValue = {
  records: HandoverEntry[]
  addRecord: (record: HandoverInput) => void
  updateRecord: (id: number, next: HandoverUpdate) => void
  deleteRecord: (id: number) => void
}

const HandoversContext = createContext<HandoversContextValue | null>(null)

const sortRecords = (items: HandoverEntry[]) =>
  [...items].sort((a, b) => b.date.localeCompare(a.date) || b.registeredAt - a.registeredAt)

export const HandoversProvider = ({ children }: { children: ReactNode }) => {
  const [records, setRecords] = useState<HandoverEntry[]>([])

  const addRecord = (record: HandoverInput) => {
    const registeredAt = Date.now()
    setRecords((current) => sortRecords([...current, { ...record, id: registeredAt, registeredAt }]))
  }

  const updateRecord = (id: number, next: HandoverUpdate) => {
    setRecords((current) =>
      sortRecords(current.map((record) => (record.id === id ? { ...record, ...next } : record))),
    )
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
