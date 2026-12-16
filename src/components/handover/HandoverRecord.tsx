import { useState } from "react"
import { Button, Chip, Stack, TextField, Typography } from "@mui/material"

export type HandoverRecordUpdate = {
  content: string
  date: string
}

type HandoverRecordProps = {
  category: string
  author: string
  date: string
  recordTime: string
  title: string
  content: string
  onSave: (next: HandoverRecordUpdate) => void
  onDelete: () => void
}

export const HandoverRecord = ({
  category,
  author,
  date,
  recordTime,
  title,
  content,
  onSave,
  onDelete,
}: HandoverRecordProps) => {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(content)
  const [draftDate, setDraftDate] = useState(date)

  const startEdit = () => {
    setDraft(content)
    setDraftDate(date)
    setEditing(true)
  }

  const save = () => {
    const next = draft.trim()
    if (!next || !draftDate) return

    onSave({ content: next, date: draftDate })
    setEditing(false)
  }

  return (
    <Stack spacing={1}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Chip size="small" label={category} />
        <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
          <Button size="small" onClick={editing ? save : startEdit}>
            {editing ? "저장" : "수정"}
          </Button>
          <Button size="small" color="inherit" onClick={onDelete}>
            삭제
          </Button>
        </Stack>
      </Stack>
      <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em", overflowWrap: "anywhere" }}>{title}</Typography>
      {editing ? (
        <Stack spacing={1}>
          <TextField
            size="small"
            type="date"
            label="날짜"
            value={draftDate}
            onChange={(event) => setDraftDate(event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            size="small"
            multiline
            minRows={2}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}>
          {content}
        </Typography>
      )}
      <Typography variant="caption" color="text.secondary">
        {author} · {recordTime}
      </Typography>
    </Stack>
  )
}
