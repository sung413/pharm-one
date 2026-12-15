import { createContext, useContext, useState, type ReactNode } from "react"
import type { SoldoutRecordUpdate } from "@/components/soldout/SoldoutRecord"

export type SoldoutEntry = SoldoutRecordUpdate & {
  id: number
  author: string
  recordTime: string
}

type SoldoutsContextValue = {
  records: SoldoutEntry[]
  addRecord: (record: Omit<SoldoutEntry, "id">) => void
  updateRecord: (id: number, next: SoldoutRecordUpdate) => void
  deleteRecord: (id: number) => void
}

const SoldoutsContext = createContext<SoldoutsContextValue | null>(null)

export const SoldoutsProvider = ({ children }: { children: ReactNode }) => {
  const [records, setRecords] = useState<SoldoutEntry[]>([])

  const addRecord = (record: Omit<SoldoutEntry, "id">) => {
    setRecords((current) => [...current, { ...record, id: Date.now() }])
  }

  const updateRecord = (id: number, next: SoldoutRecordUpdate) => {
    setRecords((current) => current.map((record) => (record.id === id ? { ...record, ...next } : record)))
  }

  const deleteRecord = (id: number) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  return (
    <SoldoutsContext.Provider value={{ records, addRecord, updateRecord, deleteRecord }}>
      {children}
    </SoldoutsContext.Provider>
  )
}

export const useSoldouts = () => {
  const value = useContext(SoldoutsContext)
  if (!value) throw new Error("SoldoutsProvider가 필요합니다.")
  return value
}
