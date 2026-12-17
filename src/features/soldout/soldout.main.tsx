import { useState } from "react"
import { usePageCompose } from "@/components/Body"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { ComposeFab } from "@/components/ComposeFab"
import { DefaultButton } from "@/components/DefaultButton"
import { PageHeading } from "@/components/PageHeading"
import { SectionLabel } from "@/components/SectionLabel"
import { emptyStateSx, modalTitleSx } from "@/components/ui"
import { SOLDOUT_STATUSES, SoldoutRecord } from "@/components/soldout/SoldoutRecord"
import { useAuth } from "@/features/auth/auth"
import { useSoldouts } from "@/features/soldout/soldouts"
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

type Wholesaler = {
  id: number
  label: string
}

export const SoldoutMain = () => {
  const { profile } = useAuth()
  const [open, setOpen] = useState(false)
  const [adding, setAdding] = useState(false)
  const [wholesalerName, setWholesalerName] = useState("")
  const [wholesalers, setWholesalers] = useState<Wholesaler[]>([])
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [drugName, setDrugName] = useState("")
  const [status, setStatus] = useState("")
  const [notice, setNotice] = useState("")
  const { records, addRecord, updateRecord, deleteRecord } = useSoldouts()
  const [query, setQuery] = useState("")

  const addWholesaler = () => {
    const label = wholesalerName.trim()
    if (!label) return

    setWholesalers((current) => [...current, { id: Date.now(), label }])
    setWholesalerName("")
  }

  const removeWholesaler = (id: number) => {
    setWholesalers((current) => current.filter((item) => item.id !== id))
    setSelectedIds((current) => current.filter((item) => item !== id))
  }

  const toggleWholesaler = (id: number) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const register = () => {
    const nextDrugName = drugName.trim()
    const selectedWholesalers = wholesalers
      .filter((item) => selectedIds.includes(item.id))
      .map((item) => item.label)
    if (!nextDrugName || !status || selectedWholesalers.length === 0) return

    addRecord({
      drugName: nextDrugName,
      status,
      wholesalers: selectedWholesalers,
      notice: notice.trim(),
      author: profile?.name?.trim() || "",
      recordTime: formatRecordTime(new Date()),
    })
    setDrugName("")
    setNotice("")
    setSelectedIds([])
    setOpen(false)
  }

  const normalizedQuery = query.trim().toLowerCase()
  const filteredRecords = normalizedQuery
    ? records.filter((record) => {
        const drugMatched = record.drugName.toLowerCase().includes(normalizedQuery)
        const wholesalerMatched = record.wholesalers.some((name) =>
          name.toLowerCase().includes(normalizedQuery),
        )
        return drugMatched || wholesalerMatched
      })
    : records

  const compose = usePageCompose(<ComposeFab label="등록" onClick={() => setOpen(true)} />)

  return (
    <>
      {compose}
      <PageHeading title="품절 약" caption="품절·제한 출하 약품과 대체 안내를 모아 두세요." />
      <BottomModal
        open={open}
        onClose={() => setOpen(false)}
        actions={<DefaultButton onClick={register}>등록</DefaultButton>}
      >
        <Stack spacing={1}>
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Typography sx={modalTitleSx}>품절 약 현황 등록</Typography>
            <Button onClick={() => setAdding((current) => !current)}>도매상 추가</Button>
          </Stack>
          {adding ? (
            <Stack spacing={1}>
              <Typography>등록된 도매상</Typography>
              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", minWidth: 0 }}>
                {wholesalers.map((item) => (
                  <Chip
                    key={item.id}
                    label={item.label}
                    onDelete={() => removeWholesaler(item.id)}
                    sx={{ maxWidth: "100%" }}
                  />
                ))}
              </Stack>
              <Stack spacing={1}>
                <TextField
                  size="small"
                  placeholder="도매상명 (예: 슈다페드정)"
                  value={wholesalerName}
                  onChange={(event) => setWholesalerName(event.target.value)}
                />
                <DefaultButton onClick={addWholesaler}>추가</DefaultButton>
              </Stack>
            </Stack>
          ) : null}
          <TextField
            size="small"
            placeholder="품절 약품명"
            value={drugName}
            onChange={(event) => setDrugName(event.target.value)}
          />
          <Select
            size="small"
            displayEmpty
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            renderValue={(value) => value || "품절 구분 선택"}
            sx={{ color: status ? "text.primary" : "text.disabled" }}
          >
            {SOLDOUT_STATUSES.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ flexWrap: "wrap", width: "100%", minWidth: 0, overflow: "hidden" }}
          >
            {wholesalers.map((item) => {
              const selected = selectedIds.includes(item.id)

              return (
                <Chip
                  key={item.id}
                  label={item.label}
                  clickable
                  color={selected ? "primary" : "default"}
                  variant={selected ? "filled" : "outlined"}
                  aria-pressed={selected}
                  onClick={() => toggleWholesaler(item.id)}
                  sx={{ maxWidth: "100%", minWidth: 0 }}
                />
              )
            })}
          </Stack>
          <TextField
            size="small"
            placeholder="대체약 또는 조제 시 안내사항"
            value={notice}
            onChange={(event) => setNotice(event.target.value)}
          />
        </Stack>
      </BottomModal>

      <ComponentFrame>
        <SectionLabel>품절 검색</SectionLabel>
        <TextField
          size="small"
          placeholder="품절약 또는 도매상"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </ComponentFrame>

      <ComponentFrame>
        <SectionLabel>품절 목록</SectionLabel>
        {records.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            등록된 품절 약이 없습니다
          </Typography>
        ) : filteredRecords.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            검색된 품절 약이 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {filteredRecords.map((record) => (
              <ListItem
                key={record.id}
                disablePadding
                sx={{ display: "block", py: 0.5 }}
              >
                <SoldoutRecord
                  drugName={record.drugName}
                  status={record.status}
                  wholesalers={record.wholesalers}
                  wholesalerOptions={wholesalers.map((item) => item.label)}
                  notice={record.notice}
                  author={record.author}
                  recordTime={record.recordTime}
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
