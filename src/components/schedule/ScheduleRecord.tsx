import { useState } from "react"
import { Button, Checkbox, FormControlLabel, Stack, TextField, Typography } from "@mui/material"

export type ScheduleRecordUpdate = {
  title: string
  content: string
  time: string
  allDay: boolean
  date: string
}

type ScheduleRecordProps = {
  title: string
  content: string
  author: string
  date: string
  time: string
  allDay: boolean
  onSave: (next: ScheduleRecordUpdate) => void
  onDelete: () => void
}

export const ScheduleRecord = ({
  title,
  content,
  author,
  date,
  time,
  allDay,
  onSave,
  onDelete,
}: ScheduleRecordProps) => {
  const [editing, setEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(title)
  const [draftContent, setDraftContent] = useState(content)
  const [draftDate, setDraftDate] = useState(date)
  const [draftTime, setDraftTime] = useState(time)
  const [draftAllDay, setDraftAllDay] = useState(allDay)

  const startEdit = () => {
    setDraftTitle(title)
    setDraftContent(content)
    setDraftDate(date)
    setDraftTime(time)
    setDraftAllDay(allDay)
    setEditing(true)
  }

  const save = () => {
    const nextTitle = draftTitle.trim()
    if (!nextTitle || !draftDate) return

    onSave({
      title: nextTitle,
      content: draftContent.trim(),
      date: draftDate,
      time: draftAllDay ? "" : draftTime,
      allDay: draftAllDay,
    })
    setEditing(false)
  }

  return (
    <Stack spacing={1}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
        <Stack spacing={0.25} sx={{ minWidth: 0, flex: 1 }}>
          {editing ? null : (
            <>
              <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em", overflowWrap: "anywhere" }}>
                {title}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {allDay ? "하루 종일" : time || "시간 미정"} · {author}
              </Typography>
            </>
          )}
        </Stack>
        <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
          <Button size="small" onClick={editing ? save : startEdit}>
            {editing ? "저장" : "수정"}
          </Button>
          <Button size="small" color="inherit" onClick={onDelete}>
            삭제
          </Button>
        </Stack>
      </Stack>
      {editing ? (
        <Stack spacing={1}>
          <TextField
            size="small"
            type="date"
            value={draftDate}
            onChange={(event) => setDraftDate(event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
            label="날짜"
          />
          <FormControlLabel
            control={<Checkbox checked={draftAllDay} onChange={(event) => setDraftAllDay(event.target.checked)} />}
            label="하루 종일"
          />
          {draftAllDay ? null : (
            <TextField
              size="small"
              type="time"
              value={draftTime}
              onChange={(event) => setDraftTime(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
              label="시간"
            />
          )}
          <TextField
            size="small"
            placeholder="일정 제목"
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
          />
          <TextField
            size="small"
            placeholder="메모 (선택)"
            multiline
            minRows={2}
            value={draftContent}
            onChange={(event) => setDraftContent(event.target.value)}
          />
        </Stack>
      ) : content ? (
        <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: "anywhere" }}>
          {content}
        </Typography>
      ) : null}
    </Stack>
  )
}
