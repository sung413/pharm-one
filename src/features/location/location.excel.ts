import { readSheet, type CellValue } from "read-excel-file/browser"
import writeXlsxFile from "write-excel-file/browser"

export type LocationDraft = {
  name: string
  location: string
}

export type LocationImportResult = {
  records: LocationDraft[]
  skipped: number
}

const NAME_HEADERS = new Set(["약이름", "약품명", "이름", "name"])
const LOCATION_HEADERS = new Set(["위치", "좌표", "location"])

const compact = (value: string) => value.replace(/\s+/g, "").toLowerCase()

export const parseLocation = (value: string) => {
  const matched = value.trim().match(/^([A-Za-z]+)\s*-?\s*(\d+)$/)
  if (!matched) return null
  return `${matched[1].toUpperCase()}${matched[2]}`
}

const cellText = (value: CellValue | null | undefined) => {
  if (value == null || value instanceof Date) return ""
  return String(value).trim()
}

export const importLocations = async (file: File): Promise<LocationImportResult> => {
  const rows = await readSheet(file, { worker: false })
  if (rows.length === 0) return { records: [], skipped: 0 }

  const header = rows[0].map((cell) => compact(cellText(cell)))
  const nameIndex = header.findIndex((cell) => NAME_HEADERS.has(cell))
  const locationIndex = header.findIndex((cell) => LOCATION_HEADERS.has(cell))
  const hasHeader = nameIndex >= 0 && locationIndex >= 0
  const body = hasHeader ? rows.slice(1) : rows
  const nameColumn = hasHeader ? nameIndex : 0
  const locationColumn = hasHeader ? locationIndex : 1

  const records: LocationDraft[] = []
  let skipped = 0

  for (const row of body) {
    const name = cellText(row[nameColumn])
    const location = parseLocation(cellText(row[locationColumn]))
    if (!name && !location && !cellText(row[locationColumn])) continue
    if (!name || !location) {
      skipped += 1
      continue
    }
    records.push({ name, location })
  }

  return { records, skipped }
}

export const exportLocations = (records: LocationDraft[]) => {
  const rows = [
    ["약 이름", "위치"],
    ...records.map((record) => [record.name, record.location]),
  ]

  return writeXlsxFile(rows, {
    sheet: "약 위치",
    columns: [{ width: 24 }, { width: 12 }],
  }).toFile("약위치.xlsx")
}
