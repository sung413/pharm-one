import { useMemo, useState } from "react"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"
import ChevronRightIcon from "@mui/icons-material/ChevronRight"
import {
  Box,
  Checkbox,
  FormControlLabel,
  IconButton,
  List,
  ListItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material"
import { usePageCompose } from "@/components/Body"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { ComposeFab } from "@/components/ComposeFab"
import { DefaultButton } from "@/components/DefaultButton"
import { PageHeading } from "@/components/PageHeading"
import { SectionLabel } from "@/components/SectionLabel"
import { emptyStateSx, modalTitleSx } from "@/components/ui"
import { ScheduleRecord } from "@/components/schedule/ScheduleRecord"
import { useAuth } from "@/features/auth/auth"
import {
  holidayName,
  isSaturday,
  isSunday,
  parseDateKey,
  toDateKey,
} from "@/features/schedule/holidays"
import { useSchedules } from "@/features/schedule/schedules"

const WEEK_LABELS = ["일", "월", "화", "수", "목", "금", "토"] as const

const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1)

const buildMonthCells = (month: Date) => {
  const first = startOfMonth(month)
  const start = new Date(first)
  start.setDate(first.getDate() - first.getDay())

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return date
  })
}

const formatMonthTitle = (date: Date) =>
  new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" }).format(date)

const formatSelectedLabel = (key: string) => {
  const date = parseDateKey(key)
  const weekday = WEEK_LABELS[date.getDay()]
  const holiday = holidayName(key)
  const base = `${date.getMonth() + 1}월 ${date.getDate()}일 (${weekday})`
  return holiday ? `${base} · ${holiday}` : base
}

export const ScheduleMain = () => {
  const { profile } = useAuth()
  const { records, addRecord, updateRecord, deleteRecord, forDate } = useSchedules()
  const todayKey = toDateKey(new Date())
  const [cursor, setCursor] = useState(() => startOfMonth(new Date()))
  const [selectedKey, setSelectedKey] = useState(todayKey)
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [time, setTime] = useState("")
  const [allDay, setAllDay] = useState(true)

  const cells = useMemo(() => buildMonthCells(cursor), [cursor])
  const counts = useMemo(() => {
    const map = new Map<string, number>()
    for (const record of records) {
      map.set(record.date, (map.get(record.date) ?? 0) + 1)
    }
    return map
  }, [records])

  const selectedSchedules = forDate(selectedKey)
  const selectedHoliday = holidayName(selectedKey)

  const shiftMonth = (delta: number) => {
    setCursor((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1))
  }

  const resetForm = () => {
    setTitle("")
    setContent("")
    setTime("")
    setAllDay(true)
  }

  const register = () => {
    const nextTitle = title.trim()
    if (!nextTitle || !selectedKey) return

    addRecord({
      date: selectedKey,
      title: nextTitle,
      content: content.trim(),
      author: profile?.name?.trim() || "알 수 없음",
      authorId: profile?.id ?? "",
      time: allDay ? "" : time,
      allDay,
    })
    resetForm()
    setOpen(false)
  }

  const compose = usePageCompose(<ComposeFab label="등록" onClick={() => setOpen(true)} />)

  return (
    <>
      {compose}
      <PageHeading title="일정관리" caption="달력으로 일정을 등록하고 약국에 공유해요." />
      <BottomModal
        open={open}
        onClose={() => {
          resetForm()
          setOpen(false)
        }}
        actions={<DefaultButton onClick={register}>등록</DefaultButton>}
      >
        <Stack spacing={1.25}>
          <Typography sx={modalTitleSx}>일정 등록</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, lineHeight: 1.55 }}>
            {formatSelectedLabel(selectedKey)} · 등록하면 약국 전원에게 공유됩니다
          </Typography>
          <TextField
            size="small"
            type="date"
            label="날짜"
            value={selectedKey}
            onChange={(event) => setSelectedKey(event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <FormControlLabel
            control={<Checkbox checked={allDay} onChange={(event) => setAllDay(event.target.checked)} />}
            label="하루 종일"
          />
          {allDay ? null : (
            <TextField
              size="small"
              type="time"
              label="시간"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          )}
          <TextField
            size="small"
            placeholder="일정 제목"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <TextField
            size="small"
            placeholder="메모 (선택)"
            multiline
            minRows={3}
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
        </Stack>
      </BottomModal>

      <ComponentFrame>
        <SectionLabel>달력</SectionLabel>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
          <IconButton aria-label="이전 달" onClick={() => shiftMonth(-1)}>
            <ChevronLeftIcon />
          </IconButton>
          <Typography sx={{ fontSize: "1.05rem", fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.3 }}>
            {formatMonthTitle(cursor)}
          </Typography>
          <IconButton aria-label="다음 달" onClick={() => shiftMonth(1)}>
            <ChevronRightIcon />
          </IconButton>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
            gap: 0.5,
          }}
        >
          {WEEK_LABELS.map((label, index) => (
            <Typography
              key={label}
              sx={{
                textAlign: "center",
                fontSize: 12,
                fontWeight: 800,
                color: index === 0 ? "error.main" : index === 6 ? "#7A9EC8" : "text.secondary",
                py: 0.5,
              }}
            >
              {label}
            </Typography>
          ))}
          {cells.map((date) => {
            const key = toDateKey(date)
            const inMonth = date.getMonth() === cursor.getMonth()
            const selected = key === selectedKey
            const today = key === todayKey
            const holiday = holidayName(key)
            const count = counts.get(key) ?? 0
            const sunday = isSunday(date)
            const saturday = isSaturday(date)
            const accent = holiday || sunday ? "error.main" : saturday ? "#7A9EC8" : "text.primary"

            return (
              <Box
                key={key}
                component="button"
                type="button"
                onClick={() => setSelectedKey(key)}
                sx={{
                  minHeight: 52,
                  border: 0,
                  borderRadius: "12px",
                  bgcolor: selected ? "primary.light" : "transparent",
                  color: inMonth ? accent : "text.disabled",
                  cursor: "pointer",
                  font: "inherit",
                  p: 0.5,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0.25,
                  outline: today && !selected ? "1.5px solid" : "none",
                  outlineColor: "primary.main",
                  "&:hover": { bgcolor: selected ? "primary.light" : "action.hover" },
                }}
              >
                <Typography sx={{ fontSize: 13, fontWeight: selected || today ? 800 : 700, lineHeight: 1.2 }}>
                  {date.getDate()}
                </Typography>
                {holiday && inMonth ? (
                  <Typography
                    sx={{
                      fontSize: 9,
                      fontWeight: 700,
                      lineHeight: 1.1,
                      color: "error.main",
                      maxWidth: "100%",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {holiday}
                  </Typography>
                ) : (
                  <Box sx={{ height: 10 }} />
                )}
                <Stack direction="row" spacing={0.25} sx={{ minHeight: 6, alignItems: "center" }}>
                  {count > 0
                    ? Array.from({ length: Math.min(count, 3) }, (_, index) => (
                        <Box
                          key={index}
                          sx={{
                            width: 5,
                            height: 5,
                            borderRadius: "50%",
                            bgcolor: "primary.main",
                          }}
                        />
                      ))
                    : null}
                </Stack>
              </Box>
            )
          })}
        </Box>

        <Stack direction="row" spacing={1.5} sx={{ flexWrap: "wrap" }}>
          <Typography variant="caption" color="error.main" sx={{ fontWeight: 700 }}>
            일요일·공휴일
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 700, color: "#7A9EC8" }}>
            토요일
          </Typography>
          <Typography variant="caption" color="primary.dark" sx={{ fontWeight: 700 }}>
            ● 등록 일정
          </Typography>
        </Stack>
      </ComponentFrame>

      <ComponentFrame>
        <Stack spacing={0.35}>
          <SectionLabel>선택 일정</SectionLabel>
          <Typography sx={{ fontSize: "0.975rem", fontWeight: 700, letterSpacing: "-0.028em", lineHeight: 1.35 }}>
            {formatSelectedLabel(selectedKey)}
          </Typography>
          {selectedHoliday ? (
            <Typography variant="body2" color="error.main" sx={{ fontWeight: 700 }}>
              공휴일 · {selectedHoliday}
            </Typography>
          ) : null}
        </Stack>
        {selectedSchedules.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            이 날의 일정이 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {selectedSchedules.map((record) => (
              <ListItem
                key={record.id}
                disablePadding
                sx={{ display: "block", py: 1.1 }}
              >
                <ScheduleRecord
                  title={record.title}
                  content={record.content}
                  author={record.author}
                  date={record.date}
                  time={record.time}
                  allDay={record.allDay}
                  onSave={(next) => updateRecord(record.id, next)}
                  onDelete={() => deleteRecord(record.id)}
                />
              </ListItem>
            ))}
          </List>
        )}
      </ComponentFrame>
    </>
  )
}
