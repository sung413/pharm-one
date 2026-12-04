import { useState } from "react"
import { Button, Checkbox, FormControlLabel, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"

export const MANUAL_CATEGORIES = [
  "핵심 주의사항",
  "조제 / 복약지도",
  "접수 / 청구 / 보험",
  "재고 / 발주 / 반품",
  "오픈 / 마감 / 청소",
] as const

export type ManualCategory = (typeof MANUAL_CATEGORIES)[number]

export type ManualRecordUpdate = {
  category: ManualCategory
  pinned: boolean
  title: string
  content: string
}

type ManualRecordProps = {
  category: ManualCategory
  pinned: boolean
  author: string
  recordTime: string
  title: string
  content: string
  onSave: (next: ManualRecordUpdate) => void
  onDelete: () => void
}

export const ManualRecord = ({
  category,
  pinned,
  author,
  recordTime,
  title,
  content,
  onSave,
  onDelete,
}: ManualRecordProps) => {
  const [editing, setEditing] = useState(false)
  const [draftCategory, setDraftCategory] = useState<ManualCategory>(category)
  const [draftPinned, setDraftPinned] = useState(pinned)
  const [draftTitle, setDraftTitle] = useState(title)
  const [draftContent, setDraftContent] = useState(content)

  const startEdit = () => {
    setDraftCategory(category)
    setDraftPinned(pinned)
    setDraftTitle(title)
    setDraftContent(content)
    setEditing(true)
  }

  const save = () => {
    const nextTitle = draftTitle.trim()
    const nextContent = draftContent.trim()
    if (!nextTitle || !nextContent) return

    onSave({
      category: draftCategory,
      pinned: draftPinned,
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
          value={draftCategory}
          onChange={(event) => setDraftCategory(event.target.value as ManualCategory)}
        >
          {MANUAL_CATEGORIES.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      ) : (
        <Typography>매뉴얼 항목 {category}</Typography>
      )}
      {editing ? (
        <FormControlLabel
          control={<Checkbox checked={draftPinned} onChange={(event) => setDraftPinned(event.target.checked)} />}
          label="상단 고정"
        />
      ) : pinned ? (
        <Typography>상단 고정</Typography>
      ) : null}
      {editing ? (
        <TextField
          size="small"
          placeholder="매뉴얼 제목"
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
