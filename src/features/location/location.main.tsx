import { useRef, useState } from "react"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import { Box, IconButton, List, ListItem, Menu, MenuItem, Stack, TextField, Typography } from "@mui/material"
import { usePageAction, usePageCompose } from "@/components/Body"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { ComposeFab } from "@/components/ComposeFab"
import { DefaultButton } from "@/components/DefaultButton"
import { PageHeading } from "@/components/PageHeading"
import { SectionLabel } from "@/components/SectionLabel"
import { emptyStateSx, modalTitleSx } from "@/components/ui"
import { LocationRecord } from "@/components/location/LocationRecord"
import { exportLocations, importLocations, parseLocation } from "@/features/location/location.excel"
import { useLocations } from "@/features/location/locations"

const importMessage = (added: number, skipped: number) => {
  if (added === 0 && skipped === 0) return "등록할 약 위치가 없습니다."
  if (skipped === 0) return `${added}건을 등록했습니다.`
  return `${added}건을 등록했습니다. ${skipped}건은 약 이름 또는 위치가 올바르지 않아 건너뛰었습니다.`
}

export const LocationMain = () => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [excelMenu, setExcelMenu] = useState<HTMLElement | null>(null)
  const [name, setName] = useState("")
  const [location, setLocation] = useState("")
  const [nameError, setNameError] = useState("")
  const [locationError, setLocationError] = useState("")
  const [query, setQuery] = useState("")
  const { records, addRecord, updateRecord, deleteRecord, importRecords } = useLocations()
  const [message, setMessage] = useState("")

  const register = () => {
    const nextName = name.trim()
    const nextLocation = parseLocation(location)
    if (!nextName || !nextLocation) {
      setNameError(nextName ? "" : "약 이름을 입력해 주세요.")
      setLocationError(nextLocation ? "" : "위치는 A3처럼 입력해 주세요.")
      return
    }

    addRecord({ name: nextName, location: nextLocation })
    setName("")
    setLocation("")
    setNameError("")
    setLocationError("")
    setMessage("")
    setOpen(false)
  }

  const importFile = async (file: File) => {
    try {
      const result = await importLocations(file)
      importRecords(result.records)
      setMessage(importMessage(result.records.length, result.skipped))
    } catch {
      setMessage("엑셀 파일을 읽지 못했습니다.")
    }
  }

  const keyword = query.trim().toLowerCase()
  const visibleRecords = records.filter((record) =>
    record.name.toLowerCase().includes(keyword),
  )
  const emptyText = records.length === 0 ? "등록된 약 위치가 없습니다" : "검색된 약 위치가 없습니다"

  const pageAction = usePageAction(
    <>
      <IconButton aria-label="엑셀 메뉴" onClick={(event) => setExcelMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      <Menu
        anchorEl={excelMenu}
        open={excelMenu !== null}
        onClose={() => setExcelMenu(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Box sx={{ px: 2, pt: 1, pb: 0.5, maxWidth: 240 }}>
          <Typography variant="caption" color="text.secondary">
            첫 행은 약 이름, 위치입니다. 위치는 A3처럼 입력합니다.
          </Typography>
        </Box>
        <MenuItem
          onClick={() => {
            setExcelMenu(null)
            fileInputRef.current?.click()
          }}
        >
          엑셀 등록
        </MenuItem>
        <MenuItem
          onClick={() => {
            setExcelMenu(null)
            void exportLocations(records)
          }}
        >
          엑셀 내보내기
        </MenuItem>
      </Menu>
    </>,
  )
  const compose = usePageCompose(<ComposeFab label="등록" onClick={() => setOpen(true)} />)

  return (
    <>
      {pageAction}
      {compose}
      <PageHeading title="약 위치" caption="약 이름으로 위치를 찾고 엑셀로 관리해요." />
      <BottomModal
        open={open}
        onClose={() => setOpen(false)}
        actions={<DefaultButton onClick={register}>등록</DefaultButton>}
      >
        <Stack spacing={1}>
          <Typography sx={modalTitleSx}>약 위치 등록</Typography>
          <TextField
            size="small"
            placeholder="약 이름"
            value={name}
            error={nameError !== ""}
            helperText={nameError}
            onChange={(event) => {
              setName(event.target.value)
              setNameError("")
            }}
          />
          <TextField
            size="small"
            placeholder="위치 (예: A3)"
            value={location}
            error={locationError !== ""}
            helperText={locationError || "열과 칸을 A3처럼 입력합니다."}
            onChange={(event) => {
              setLocation(event.target.value)
              setLocationError("")
            }}
          />
        </Stack>
      </BottomModal>

      <ComponentFrame>
        <SectionLabel>약 이름 검색</SectionLabel>
        <TextField
          size="small"
          placeholder="약 이름"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </ComponentFrame>

      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ""
          if (file) void importFile(file)
        }}
      />
      {message ? (
        <Typography variant="body2" color="text.secondary">
          {message}
        </Typography>
      ) : null}

      <ComponentFrame>
        <SectionLabel>위치 목록</SectionLabel>
        {visibleRecords.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            {emptyText}
          </Typography>
        ) : (
          <List disablePadding>
            {visibleRecords.map((record) => (
              <ListItem
                key={record.id}
                disablePadding
                sx={{ display: "block", py: 0.75 }}
              >
                <LocationRecord
                  name={record.name}
                  location={record.location}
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
