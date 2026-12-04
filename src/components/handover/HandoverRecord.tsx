import { useState } from "react"
import { Button, Stack, TextField, Typography } from "@mui/material"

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
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
        <Typography>구분 항목 {category}</Typography>
        <Stack direction="row" spacing={1}>
          <Button onClick={editing ? save : startEdit}>{editing ? "저장" : "수정"}</Button>
          <Button onClick={onDelete}>삭제</Button>
        </Stack>
      </Stack>
      <Typography>작성자 {author}</Typography>
      <Typography>작성일/시간 {recordTime}</Typography>
      <Typography>제목 {title}</Typography>
      {editing ? (
        <TextField
          size="small"
          multiline
          minRows={2}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
      ) : (
        <Typography>내용 {content}</Typography>
      )}
    </Stack>
  )
}
