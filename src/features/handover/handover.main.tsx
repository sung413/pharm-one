import { useState } from "react"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { DefaultButton } from "@/components/DefaultButton"
import { PageHeading } from "@/components/PageHeading"
import { SectionLabel } from "@/components/SectionLabel"
import { emptyStateSx, modalTitleSx } from "@/components/ui"
import { HandoverRecord } from "@/components/handover/HandoverRecord"
import { useAuth } from "@/features/auth/auth"
import { useHandovers } from "@/features/handover/handovers"
import { toDateKey } from "@/features/schedule/holidays"
import { Button, Chip, List, ListItem, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const

const formatRecordTime = (dateKey: string, now = new Date()) => {
  const [year, month, day] = dateKey.split("-").map(Number)
  const date = new Date(year, month - 1, day)
  const weekday = WEEKDAYS[date.getDay()]
  const hours = String(now.getHours()).padStart(2, "0")
  const minutes = String(now.getMinutes()).padStart(2, "0")

  return `${year}.${String(month).padStart(2, "0")}.${String(day).padStart(2, "0")} (${weekday}) ${hours}:${minutes}`
}

type HandoverCategory = {
  id: number
  label: string
}

export const HandoverMain = () => {
  const { profile } = useAuth()
  const [open, setOpen] = useState(false)
  const [itemName, setItemName] = useState("")
  const [items, setItems] = useState<HandoverCategory[]>([])
  const [selectedId, setSelectedId] = useState("")
  const [date, setDate] = useState(() => toDateKey(new Date()))
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const { records, addRecord, updateRecord, deleteRecord } = useHandovers()
  const [editing, setEditing] = useState(false)

  const addItem = () => {
    const label = itemName.trim()
    if (!label) return

    setItems((current) => [...current, { id: Date.now(), label }])
    setItemName("")
  }

  const removeItem = (id: number) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  const selectedValue = items.some((item) => String(item.id) === selectedId) ? selectedId : ""

  const resetForm = () => {
    setTitle("")
    setContent("")
    setDate(toDateKey(new Date()))
  }

  const register = () => {
    const category = items.find((item) => String(item.id) === selectedValue)
    const nextTitle = title.trim()
    const nextContent = content.trim()
    if (!category || !nextTitle || !nextContent || !date) return

    addRecord({
      category: category.label,
      author: profile?.name?.trim() || "알 수 없음",
      date,
      recordTime: formatRecordTime(date),
      title: nextTitle,
      content: nextContent,
    })
    resetForm()
    setOpen(false)
  }

  return (
    <>
      <PageHeading title="인수인계" caption="외상, 미수령 약, 예약 조제, 환자 전달을 남겨 주세요." />
      <ComponentFrame>
        <DefaultButton
          fullWidth
          onClick={() => {
            setDate(toDateKey(new Date()))
            setOpen(true)
          }}
        >
          인수인계 등록
        </DefaultButton>
        <BottomModal
          open={open}
          onClose={() => {
            resetForm()
            setOpen(false)
          }}
          actions={<DefaultButton onClick={register}>등록</DefaultButton>}
        >
          <Stack spacing={1}>
            <Stack direction="row" sx={{ justifyContent: "space-between" }}>
              <Typography sx={modalTitleSx}>인수인계 등록</Typography>
              <Button onClick={() => setEditing((current) => !current)}>구분 항목 편집</Button>
            </Stack>
            {editing ? (
              <Stack spacing={1}>
                <Typography>등록된 인수 인계 항목</Typography>
                <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", minWidth: 0 }}>
                  {items.map((item) => (
                    <Chip
                      key={item.id}
                      label={item.label}
                      onDelete={() => removeItem(item.id)}
                      sx={{ maxWidth: "100%" }}
                    />
                  ))}
                </Stack>
                <Stack spacing={1}>
                  <TextField
                    size="small"
                    placeholder="새 항목명 (예: 조제 예약)"
                    value={itemName}
                    onChange={(event) => setItemName(event.target.value)}
                  />
                  <DefaultButton onClick={addItem}>추가</DefaultButton>
                </Stack>
              </Stack>
            ) : null}
            <Select
              size="small"
              displayEmpty
              value={selectedValue}
              onChange={(event) => setSelectedId(event.target.value)}
              renderValue={(value) =>
                value ? items.find((item) => String(item.id) === value)?.label ?? "" : "인수 인계 항목 선택"
              }
              sx={{ color: selectedValue ? "text.primary" : "text.disabled" }}
            >
              {items.map((item) => (
                <MenuItem key={item.id} value={String(item.id)}>
                  {item.label}
                </MenuItem>
              ))}
            </Select>
            <TextField
              size="small"
              type="date"
              label="날짜"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              size="small"
              placeholder="인수 인계 제목 (예: 김성민님 미수령 약품 보관중)"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <TextField
              size="small"
              placeholder="상세 내용을 입력해주세요"
              value={content}
              onChange={(event) => setContent(event.target.value)}
            />
          </Stack>
        </BottomModal>
        <SectionLabel>인수인계 목록</SectionLabel>
        {records.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            등록된 인수인계가 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {records.map((record) => (
              <ListItem
                key={record.id}
                disablePadding
                sx={{ display: "block", py: 1.1 }}
              >
                <HandoverRecord
                  category={record.category}
                  author={record.author}
                  date={record.date}
                  recordTime={record.recordTime}
                  title={record.title}
                  content={record.content}
                  onSave={(next) =>
                    updateRecord(record.id, {
                      content: next.content,
                      date: next.date,
                      recordTime: formatRecordTime(next.date),
                    })
                  }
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
