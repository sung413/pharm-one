import { useState } from "react"
import { Button, Chip, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"

export const NOTICE_TYPES = ["일반 공지", "필독 공지"] as const

export type NoticeType = (typeof NOTICE_TYPES)[number]

export type NoticeRecordUpdate = {
  noticeType: NoticeType
  title: string
  content: string
}

type NoticeRecordProps = {
  noticeType: NoticeType
  author: string
  recordTime: string
  title: string
  content: string
  onSave: (next: NoticeRecordUpdate) => void
  onDelete: () => void
}

export const NoticeRecord = ({
  noticeType,
  author,
  recordTime,
  title,
  content,
  onSave,
  onDelete,
}: NoticeRecordProps) => {
  const [editing, setEditing] = useState(false)
  const [draftType, setDraftType] = useState<NoticeType>(noticeType)
  const [draftTitle, setDraftTitle] = useState(title)
  const [draftContent, setDraftContent] = useState(content)

  const startEdit = () => {
    setDraftType(noticeType)
    setDraftTitle(title)
    setDraftContent(content)
    setEditing(true)
  }

  const save = () => {
    const nextTitle = draftTitle.trim()
    const nextContent = draftContent.trim()
    if (!nextTitle || !nextContent) return

    onSave({
      noticeType: draftType,
      title: nextTitle,
      content: nextContent,
    })
    setEditing(false)
  }

  return (
    <Stack spacing={1.25}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Chip
          size="small"
          label={editing ? draftType : noticeType}
          color={(editing ? draftType : noticeType) === "필독 공지" ? "error" : "default"}
        />
        <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
          <Button size="small" onClick={editing ? save : startEdit}>{editing ? "저장" : "수정"}</Button>
          <Button size="small" color="inherit" onClick={onDelete}>삭제</Button>
        </Stack>
      </Stack>
      {editing ? (
        <Select
          size="small"
          value={draftType}
          onChange={(event) => setDraftType(event.target.value as NoticeType)}
        >
          {NOTICE_TYPES.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      ) : null}
      {editing ? (
        <TextField
          size="small"
          placeholder="공지사항 제목"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
        />
      ) : (
        <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em", overflowWrap: "anywhere" }}>{title}</Typography>
      )}
      {editing ? (
        <TextField
          size="small"
          placeholder="상세 내용을 입력해주세요"
          multiline
          minRows={3}
          value={draftContent}
          onChange={(event) => setDraftContent(event.target.value)}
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
