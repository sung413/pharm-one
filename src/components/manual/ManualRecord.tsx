import { useState } from "react"
import { Button, Checkbox, Chip, FormControlLabel, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"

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
    <Stack spacing={1.25}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap", minWidth: 0 }}>
          <Chip size="small" label={editing ? draftCategory : category} />
          {(editing ? draftPinned : pinned) ? <Chip size="small" color="primary" label="고정" /> : null}
        </Stack>
        <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
          <Button size="small" onClick={editing ? save : startEdit}>{editing ? "저장" : "수정"}</Button>
          <Button size="small" color="inherit" onClick={onDelete}>삭제</Button>
        </Stack>
      </Stack>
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
      ) : null}
      {editing ? (
        <FormControlLabel
          control={<Checkbox checked={draftPinned} onChange={(event) => setDraftPinned(event.target.checked)} />}
          label="상단 고정"
        />
      ) : null}
      {editing ? (
        <TextField
          size="small"
          placeholder="매뉴얼 제목"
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
