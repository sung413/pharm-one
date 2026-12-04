import { useState } from "react"
import { Button, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"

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
    <Stack spacing={1}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
        <Typography>작성자 {author}</Typography>
        <Stack direction="row" spacing={1} sx={{ flexShrink: 0 }}>
          <Button onClick={editing ? save : startEdit}>{editing ? "저장" : "수정"}</Button>
          <Button onClick={onDelete}>삭제</Button>
        </Stack>
      </Stack>
      <Typography>작성일/시간 {recordTime}</Typography>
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
      ) : (
        <Typography>공지 구분 {noticeType}</Typography>
      )}
      {editing ? (
        <TextField
          size="small"
          placeholder="공지사항 제목"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
        />
      ) : (
        <Typography sx={{ overflowWrap: "anywhere" }}>제목 {title}</Typography>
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
        <Typography sx={{ overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}>내용 {content}</Typography>
      )}
    </Stack>
  )
}
