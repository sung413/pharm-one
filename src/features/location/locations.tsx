import { createContext, useContext, useState, type ReactNode } from "react"

export type DrugLocation = {
  id: number
  name: string
  location: string
}

type LocationsContextValue = {
  records: DrugLocation[]
  addRecord: (record: Omit<DrugLocation, "id">) => void
  updateRecord: (id: number, next: { name: string; location: string }) => void
  deleteRecord: (id: number) => void
  importRecords: (records: Omit<DrugLocation, "id">[]) => void
}

const LocationsContext = createContext<LocationsContextValue | null>(null)

export const LocationsProvider = ({ children }: { children: ReactNode }) => {
  const [records, setRecords] = useState<DrugLocation[]>([])

  const addRecord = (record: Omit<DrugLocation, "id">) => {
    setRecords((current) => [...current, { ...record, id: Date.now() }])
  }

  const updateRecord = (id: number, next: { name: string; location: string }) => {
    setRecords((current) => current.map((record) => (record.id === id ? { ...record, ...next } : record)))
  }

  const deleteRecord = (id: number) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  const importRecords = (nextRecords: Omit<DrugLocation, "id">[]) => {
    setRecords((current) => {
      const startedAt = Date.now()
      return [
        ...current,
        ...nextRecords.map((record, index) => ({ ...record, id: startedAt + index })),
      ]
    })
  }

  return (
    <LocationsContext.Provider value={{ records, addRecord, updateRecord, deleteRecord, importRecords }}>
      {children}
    </LocationsContext.Provider>
  )
}

export const useLocations = () => {
  const value = useContext(LocationsContext)
  if (!value) throw new Error("LocationsProvider가 필요합니다.")
  return value
}
