import { useState } from "react"
import { Button, Stack, TextField, Typography } from "@mui/material"
import { recordTitleSx } from "@/components/ui"
import { parseLocation } from "@/features/location/location.excel"

type LocationRecordProps = {
  name: string
  location: string
  onSave: (next: { name: string; location: string }) => void
  onDelete: () => void
}

export const LocationRecord = ({ name, location, onSave, onDelete }: LocationRecordProps) => {
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState(name)
  const [draftLocation, setDraftLocation] = useState(location)
  const [nameError, setNameError] = useState("")
  const [locationError, setLocationError] = useState("")

  const startEdit = () => {
    setDraftName(name)
    setDraftLocation(location)
    setNameError("")
    setLocationError("")
    setEditing(true)
  }

  const save = () => {
    const nextName = draftName.trim()
    const nextLocation = parseLocation(draftLocation)
    if (!nextName || !nextLocation) {
      setNameError(nextName ? "" : "약 이름을 입력해 주세요.")
      setLocationError(nextLocation ? "" : "위치는 A3처럼 입력해 주세요.")
      return
    }

    onSave({ name: nextName, location: nextLocation })
    setEditing(false)
  }

  return (
    <Stack spacing={1} sx={{ py: 1 }}>
      {editing ? (
        <Stack direction="row" spacing={1}>
          <TextField
            size="small"
            placeholder="약 이름"
            value={draftName}
            error={nameError !== ""}
            helperText={nameError}
            onChange={(event) => {
              setDraftName(event.target.value)
              setNameError("")
            }}
            sx={{ flex: 1 }}
          />
          <TextField
            size="small"
            placeholder="A3"
            value={draftLocation}
            error={locationError !== ""}
            helperText={locationError}
            onChange={(event) => {
              setDraftLocation(event.target.value)
              setLocationError("")
            }}
            sx={{ width: 140 }}
          />
        </Stack>
      ) : (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography sx={[recordTitleSx, { flex: 1, minWidth: 0 }]}>
            {name}
          </Typography>
          <Typography
            sx={{
              flexShrink: 0,
              px: 1.25,
              py: 0.5,
              borderRadius: "10px",
              bgcolor: "primary.light",
              color: "primary.dark",
              fontSize: "0.8125rem",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            {location}
          </Typography>
        </Stack>
      )}
      <Stack direction="row" spacing={0.5}>
        <Button size="small" onClick={editing ? save : startEdit}>{editing ? "저장" : "수정"}</Button>
        <Button size="small" color="inherit" onClick={onDelete}>삭제</Button>
      </Stack>
    </Stack>
  )
}
