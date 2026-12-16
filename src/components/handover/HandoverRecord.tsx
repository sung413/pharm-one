import { useState } from "react"
import { Button, Chip, Stack, TextField, Typography } from "@mui/material"

type HandoverRecordProps = {
  category: string
  author: string
  recordTime: string
  title: string
  content: string
  onSave: (content: string) => void
  onDelete: () => void
}

export const HandoverRecord = ({
  category,
  author,
  recordTime,
  title,
  content,
  onSave,
  onDelete,
}: HandoverRecordProps) => {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(content)

  const startEdit = () => {
    setDraft(content)
    setEditing(true)
  }

  const save = () => {
    const next = draft.trim()
    if (!next) return

    onSave(next)
    setEditing(false)
  }

  return (
    <Stack spacing={1}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Chip size="small" label={category} />
        <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
          <Button size="small" onClick={editing ? save : startEdit}>{editing ? "저장" : "수정"}</Button>
          <Button size="small" color="inherit" onClick={onDelete}>삭제</Button>
        </Stack>
      </Stack>
      <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em", overflowWrap: "anywhere" }}>{title}</Typography>
      {editing ? (
        <TextField
          size="small"
          multiline
          minRows={2}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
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
