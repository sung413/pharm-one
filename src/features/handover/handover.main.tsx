import { useState } from "react"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { DefaultButton } from "@/components/DefaultButton"
import { HandoverRecord } from "@/components/handover/HandoverRecord"
import { Button, Chip, List, ListItem, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const

const formatRecordTime = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  const weekday = WEEKDAYS[date.getDay()]
  const hours = String(date.getHours()).padStart(2, "0")
  const minutes = String(date.getMinutes()).padStart(2, "0")

  return `${year}.${month}.${day} (${weekday}) ${hours}:${minutes}`
}

type HandoverCategory = {
  id: number
  label: string
}

type HandoverEntry = {
  id: number
  category: string
  author: string
  recordTime: string
  title: string
  content: string
}

export const HandoverMain = () => {
  const [open, setOpen] = useState(false)
  const [itemName, setItemName] = useState("")
  const [items, setItems] = useState<HandoverCategory[]>([])
  const [selectedId, setSelectedId] = useState("")
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [records, setRecords] = useState<HandoverEntry[]>([])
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

  const register = () => {
    const category = items.find((item) => String(item.id) === selectedValue)
    const nextTitle = title.trim()
    const nextContent = content.trim()
    if (!category || !nextTitle || !nextContent) return

    setRecords((current) => [
      ...current,
      {
        id: Date.now(),
        category: category.label,
        author: "담당자",
        recordTime: formatRecordTime(new Date()),
        title: nextTitle,
        content: nextContent,
      },
    ])
    setTitle("")
    setContent("")
    setOpen(false)
  }

  const updateRecord = (id: number, nextContent: string) => {
    setRecords((current) =>
      current.map((record) => (record.id === id ? { ...record, content: nextContent } : record)),
    )
  }

  const deleteRecord = (id: number) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  return (
    <>
      <ComponentFrame>
        <Typography>근무 교대 및 환자/처방 인수인계 게시판</Typography>
        <Typography>외상/미수금, 차후 수령 약품, 예약 조제, 특이 환자 전달사항을 기록하고 확인 후 본인 이름을 터치해 주세요.</Typography>
      </ComponentFrame>

      <DefaultButton onClick={() => setOpen(true)}>인수인계 등록</DefaultButton>
      <BottomModal
        open={open}
        onClose={() => setOpen(false)}
        actions={<DefaultButton onClick={register}>등록</DefaultButton>}
      >
        <Stack spacing={1}>
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography>인수인계 등록</Typography>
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

      {records.length > 0 ? (
        <ComponentFrame>
          <List disablePadding>
            {records.map((record, index) => (
              <ListItem
                key={record.id}
                disablePadding
                divider={index < records.length - 1}
                sx={{ display: "block" }}
              >
                <HandoverRecord
                  category={record.category}
                  author={record.author}
                  recordTime={record.recordTime}
                  title={record.title}
                  content={record.content}
                  onSave={(nextContent) => updateRecord(record.id, nextContent)}
                  onDelete={() => deleteRecord(record.id)}
                />
              </ListItem>
            ))}
          </List>
        </ComponentFrame>
      ) : null}
    </>
  )
}
