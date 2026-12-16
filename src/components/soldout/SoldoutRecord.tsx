import { useState } from "react"
import { Button, Chip, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"

export const SOLDOUT_STATUSES = ["장기품절", "일시품절/재입고대기", "소량입고/제한출하"] as const

export type SoldoutRecordUpdate = {
  drugName: string
  status: string
  wholesalers: string[]
  notice: string
}

type SoldoutRecordProps = {
  drugName: string
  status: string
  wholesalers: string[]
  wholesalerOptions: string[]
  notice: string
  author: string
  recordTime: string
  onSave: (next: SoldoutRecordUpdate) => void
  onDelete: () => void
}

export const SoldoutRecord = ({
  drugName,
  status,
  wholesalers,
  wholesalerOptions,
  notice,
  author,
  recordTime,
  onSave,
  onDelete,
}: SoldoutRecordProps) => {
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState(drugName)
  const [draftStatus, setDraftStatus] = useState(status)
  const [draftWholesalers, setDraftWholesalers] = useState(wholesalers)
  const [draftNotice, setDraftNotice] = useState(notice)

  const wholesalerChoices = [...new Set([...wholesalerOptions, ...wholesalers])]

  const startEdit = () => {
    setDraftName(drugName)
    setDraftStatus(status)
    setDraftWholesalers(wholesalers)
    setDraftNotice(notice)
    setEditing(true)
  }

  const toggleWholesaler = (name: string) => {
    setDraftWholesalers((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    )
  }

  const save = () => {
    const nextName = draftName.trim()
    const nextWholesalers = wholesalerChoices.filter((name) => draftWholesalers.includes(name))
    if (!nextName || !draftStatus || nextWholesalers.length === 0) return

    onSave({
      drugName: nextName,
      status: draftStatus,
      wholesalers: nextWholesalers,
      notice: draftNotice.trim(),
    })
    setEditing(false)
  }

  return (
    <Stack spacing={1.25} sx={{ py: 1.25 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.75} sx={{ minWidth: 0 }}>
          <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em", overflowWrap: "anywhere" }}>
            {editing ? "품절 기록 수정" : drugName}
          </Typography>
          {editing ? null : <Chip size="small" label={status} sx={{ alignSelf: "flex-start" }} />}
        </Stack>
        <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
          <Button size="small" onClick={editing ? save : startEdit}>{editing ? "저장" : "수정"}</Button>
          <Button size="small" color="inherit" onClick={onDelete}>삭제</Button>
        </Stack>
      </Stack>
      {editing ? (
        <>
          <TextField
            size="small"
            placeholder="품절 약품명"
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
          />
          <Select
            size="small"
            displayEmpty
            value={draftStatus}
            onChange={(event) => setDraftStatus(event.target.value)}
            renderValue={(value) => value || "품절 구분 선택"}
            sx={{ color: draftStatus ? "text.primary" : "text.disabled" }}
          >
            {SOLDOUT_STATUSES.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", minWidth: 0 }}>
            {wholesalerChoices.map((name) => {
              const selected = draftWholesalers.includes(name)

              return (
                <Chip
                  key={name}
                  label={name}
                  size="small"
                  clickable
                  color={selected ? "primary" : "default"}
                  variant={selected ? "filled" : "outlined"}
                  aria-pressed={selected}
                  onClick={() => toggleWholesaler(name)}
                  sx={{ maxWidth: "100%", minWidth: 0 }}
                />
              )
            })}
          </Stack>
          <TextField
            size="small"
            placeholder="대체약 또는 조제 시 안내사항"
            value={draftNotice}
            onChange={(event) => setDraftNotice(event.target.value)}
          />
        </>
      ) : (
        <>
          <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap", minWidth: 0 }}>
            {wholesalers.map((name, index) => (
              <Chip key={`${name}-${index}`} size="small" variant="outlined" label={name} sx={{ maxWidth: "100%" }} />
            ))}
          </Stack>
          {notice ? (
            <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: "anywhere" }}>
              {notice}
            </Typography>
          ) : null}
        </>
      )}
      <Typography variant="caption" color="text.secondary">
        {author} · {recordTime}
      </Typography>
    </Stack>
  )
}
