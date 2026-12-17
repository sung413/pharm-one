import { useState } from "react"
import { Checkbox, FormControlLabel, List, ListItem, MenuItem, Radio, RadioGroup, Select, Stack, TextField, Typography } from "@mui/material"
import { emptyStateSx, modalTitleSx, segmentSx } from "@/components/ui"
import { usePageCompose } from "@/components/Body"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { ComposeFab } from "@/components/ComposeFab"
import { DefaultButton } from "@/components/DefaultButton"
import { PageHeading } from "@/components/PageHeading"
import { SectionLabel } from "@/components/SectionLabel"
import { MANUAL_CATEGORIES, ManualRecord, type ManualCategory, type ManualRecordUpdate } from "@/components/manual/ManualRecord"
import { useAuth } from "@/features/auth/auth"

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

type ManualEntry = {
  id: number
  category: ManualCategory
  pinned: boolean
  author: string
  recordTime: string
  title: string
  content: string
}

type CategoryFilter = "all" | ManualCategory

const sortManuals = (items: ManualEntry[]) =>
  [...items].sort((a, b) => Number(b.pinned) - Number(a.pinned))

export const ManualMain = () => {
  const { profile } = useAuth()
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState<ManualCategory>("핵심 주의사항")
  const [pinned, setPinned] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [records, setRecords] = useState<ManualEntry[]>([])
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all")
  const [query, setQuery] = useState("")

  const register = () => {
    const nextTitle = title.trim()
    const nextContent = content.trim()
    if (!nextTitle || !nextContent) return

    setRecords((current) =>
      sortManuals([
        ...current,
        {
          id: Date.now(),
          category,
          pinned,
          author: profile?.name?.trim() || "",
          recordTime: formatRecordTime(new Date()),
          title: nextTitle,
          content: nextContent,
        },
      ]),
    )
    setTitle("")
    setContent("")
    setPinned(false)
    setOpen(false)
  }

  const updateRecord = (id: number, next: ManualRecordUpdate) => {
    setRecords((current) =>
      sortManuals(current.map((record) => (record.id === id ? { ...record, ...next } : record))),
    )
  }

  const deleteRecord = (id: number) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  const normalizedQuery = query.trim().toLowerCase()
  const filteredRecords = records.filter((record) => {
    const categoryMatched = categoryFilter === "all" || record.category === categoryFilter
    const keywordMatched =
      !normalizedQuery ||
      record.title.toLowerCase().includes(normalizedQuery) ||
      record.content.toLowerCase().includes(normalizedQuery)
    return categoryMatched && keywordMatched
  })

  const compose = usePageCompose(<ComposeFab label="등록" onClick={() => setOpen(true)} />)

  return (
    <>
      {compose}
      <PageHeading title="매뉴얼" caption="조제·청구·재고 등 약국 운영 규칙을 정리해 두세요." />
      <BottomModal
        open={open}
        onClose={() => setOpen(false)}
        actions={<DefaultButton onClick={register}>등록</DefaultButton>}
      >
        <Stack spacing={1}>
          <Typography sx={modalTitleSx}>새 매뉴얼 등록</Typography>
          <Select
            size="small"
            value={category}
            onChange={(event) => setCategory(event.target.value as ManualCategory)}
          >
            {MANUAL_CATEGORIES.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          <FormControlLabel
            control={<Checkbox checked={pinned} onChange={(event) => setPinned(event.target.checked)} />}
            label="상단 고정"
          />
          <TextField
            size="small"
            placeholder="매뉴얼 제목"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <TextField
            size="small"
            placeholder="상세 내용을 입력해주세요"
            multiline
            minRows={3}
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
        </Stack>
      </BottomModal>

      <ComponentFrame>
        <SectionLabel>분류 · 검색</SectionLabel>
        <RadioGroup
          row
          name="manual-category"
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value as CategoryFilter)}
          sx={{ gap: 0.75 }}
        >
          <FormControlLabel value="all" control={<Radio sx={{ display: "none" }} />} label="전체" sx={segmentSx} />
          {MANUAL_CATEGORIES.map((option) => (
            <FormControlLabel key={option} value={option} control={<Radio sx={{ display: "none" }} />} label={option} sx={segmentSx} />
          ))}
        </RadioGroup>
        <TextField
          size="small"
          placeholder="제목 또는 내용"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </ComponentFrame>

      <ComponentFrame>
        <SectionLabel>매뉴얼 목록</SectionLabel>
        {records.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            등록된 매뉴얼이 없습니다
          </Typography>
        ) : filteredRecords.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            검색된 매뉴얼이 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {filteredRecords.map((record) => (
              <ListItem
                key={record.id}
                disablePadding
                sx={{ display: "block", py: 1.1 }}
              >
                <ManualRecord
                  category={record.category}
                  pinned={record.pinned}
                  author={record.author}
                  recordTime={record.recordTime}
                  title={record.title}
                  content={record.content}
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
