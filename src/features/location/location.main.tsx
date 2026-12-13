import { useRef, useState } from "react"
import { List, ListItem, Stack, TextField, Typography } from "@mui/material"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { DefaultButton } from "@/components/DefaultButton"
import { LocationRecord } from "@/components/location/LocationRecord"
import { exportLocations, importLocations, parseLocation } from "@/features/location/location.excel"

type DrugLocation = {
  id: number
  name: string
  location: string
}

const importMessage = (added: number, skipped: number) => {
  if (added === 0 && skipped === 0) return "등록할 약 위치가 없습니다."
  if (skipped === 0) return `${added}건을 등록했습니다.`
  return `${added}건을 등록했습니다. ${skipped}건은 약 이름 또는 위치가 올바르지 않아 건너뛰었습니다.`
}

export const LocationMain = () => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [location, setLocation] = useState("")
  const [nameError, setNameError] = useState("")
  const [locationError, setLocationError] = useState("")
  const [query, setQuery] = useState("")
  const [records, setRecords] = useState<DrugLocation[]>([])
  const [message, setMessage] = useState("")

  const register = () => {
    const nextName = name.trim()
    const nextLocation = parseLocation(location)
    if (!nextName || !nextLocation) {
      setNameError(nextName ? "" : "약 이름을 입력해 주세요.")
      setLocationError(nextLocation ? "" : "위치는 A3처럼 입력해 주세요.")
      return
    }

    setRecords((current) => [
      ...current,
      { id: Date.now(), name: nextName, location: nextLocation },
    ])
    setName("")
    setLocation("")
    setNameError("")
    setLocationError("")
    setMessage("")
    setOpen(false)
  }

  const updateRecord = (id: number, next: { name: string; location: string }) => {
    setRecords((current) =>
      current.map((record) => (record.id === id ? { ...record, ...next } : record)),
    )
  }

  const deleteRecord = (id: number) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  const importFile = async (file: File) => {
    try {
      const result = await importLocations(file)
      setRecords((current) => {
        const startedAt = Date.now()
        return [
          ...current,
          ...result.records.map((record, index) => ({
            id: startedAt + index,
            name: record.name,
            location: record.location,
          })),
        ]
      })
      setMessage(importMessage(result.records.length, result.skipped))
    } catch {
      setMessage("엑셀 파일을 읽지 못했습니다.")
    }
  }

  const keyword = query.trim().toLowerCase()
  const visibleRecords = records.filter((record) =>
    record.name.toLowerCase().includes(keyword),
  )
  const emptyText = records.length === 0 ? "등록된 약 위치가 없습니다." : "검색된 약 위치가 없습니다."

  return (
    <>
      <DefaultButton onClick={() => setOpen(true)}>약 위치 등록</DefaultButton>
      <BottomModal
        open={open}
        onClose={() => setOpen(false)}
        actions={<DefaultButton onClick={register}>등록</DefaultButton>}
      >
        <Stack spacing={1}>
          <Typography>약 위치 등록</Typography>
          <TextField
            size="small"
            placeholder="약 이름"
            value={name}
            error={nameError !== ""}
            helperText={nameError}
            onChange={(event) => {
              setName(event.target.value)
              setNameError("")
            }}
          />
          <TextField
            size="small"
            placeholder="위치 (예: A3)"
            value={location}
            error={locationError !== ""}
            helperText={locationError || "열과 칸을 A3처럼 입력합니다."}
            onChange={(event) => {
              setLocation(event.target.value)
              setLocationError("")
            }}
          />
        </Stack>
      </BottomModal>

      <ComponentFrame>
        <Typography>약 이름 검색</Typography>
        <TextField
          size="small"
          placeholder="약 이름"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </ComponentFrame>

      <ComponentFrame>
        <Typography>엑셀</Typography>
        <Typography variant="body2" color="text.secondary">
          첫 행은 약 이름, 위치입니다. 위치는 A3처럼 입력합니다.
        </Typography>
        <Stack direction="row" spacing={1}>
          <DefaultButton onClick={() => fileInputRef.current?.click()}>엑셀 등록</DefaultButton>
          <DefaultButton onClick={() => void exportLocations(records)}>엑셀 내보내기</DefaultButton>
        </Stack>
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ""
            if (file) void importFile(file)
          }}
        />
        {message ? (
          <Typography variant="body2" color="text.secondary">
            {message}
          </Typography>
        ) : null}
      </ComponentFrame>

      <ComponentFrame>
        {visibleRecords.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            {emptyText}
          </Typography>
        ) : (
          <List disablePadding>
            {visibleRecords.map((record, index) => (
              <ListItem
                key={record.id}
                disablePadding
                divider={index < visibleRecords.length - 1}
                sx={{ display: "block" }}
              >
                <LocationRecord
                  name={record.name}
                  location={record.location}
                  onSave={(next) => updateRecord(record.id, next)}
                  onDelete={() => deleteRecord(record.id)}
                />
              </ListItem>
            ))}
          </List>
        )}
      </ComponentFrame>
    </>
  )
}
