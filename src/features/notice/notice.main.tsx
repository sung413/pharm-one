import { useState } from "react"
import { Box, List, ListItem, ListItemButton, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"
import { usePageCompose } from "@/components/Body"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { ComposeFab } from "@/components/ComposeFab"
import { DefaultButton } from "@/components/DefaultButton"
import { PageHeading } from "@/components/PageHeading"
import { SectionLabel } from "@/components/SectionLabel"
import { emptyStateSx, modalTitleSx, recordMetaSx, recordTitleSx } from "@/components/ui"
import { NOTICE_TYPES, NoticeRecord, type NoticeRecordUpdate, type NoticeType } from "@/components/notice/NoticeRecord"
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

const WEEK_MS = 7 * 24 * 60 * 60 * 1000

const isNewNotice = (registeredAt: number, now = Date.now()) => now - registeredAt < WEEK_MS

type NoticeEntry = {
  id: number
  noticeType: NoticeType
  author: string
  recordTime: string
  registeredAt: number
  title: string
  content: string
}

const noticeRank = (noticeType: NoticeType) => (noticeType === "필독 공지" ? 0 : 1)

const sortNotices = (items: NoticeEntry[]) =>
  [...items].sort((a, b) => noticeRank(a.noticeType) - noticeRank(b.noticeType))

export const NoticeMain = () => {
  const { profile } = useAuth()
  const [open, setOpen] = useState(false)
  const [noticeType, setNoticeType] = useState<NoticeType>("일반 공지")
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [records, setRecords] = useState<NoticeEntry[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const register = () => {
    const nextTitle = title.trim()
    const nextContent = content.trim()
    if (!nextTitle || !nextContent) return

    const registeredAt = Date.now()
    setRecords((current) =>
      sortNotices([
        ...current,
        {
          id: registeredAt,
          noticeType,
          author: profile?.name?.trim() || "알 수 없음",
          recordTime: formatRecordTime(new Date(registeredAt)),
          registeredAt,
          title: nextTitle,
          content: nextContent,
        },
      ]),
    )
    setTitle("")
    setContent("")
    setOpen(false)
  }

  const updateRecord = (id: number, next: NoticeRecordUpdate) => {
    setRecords((current) =>
      sortNotices(current.map((record) => (record.id === id ? { ...record, ...next } : record))),
    )
  }

  const deleteRecord = (id: number) => {
    setRecords((current) => current.filter((record) => record.id !== id))
    setSelectedId((current) => (current === id ? null : current))
  }

  const selected = records.find((record) => record.id === selectedId) ?? null

  const compose = usePageCompose(<ComposeFab label="등록" onClick={() => setOpen(true)} />)

  return (
    <>
      {compose}
      <PageHeading title="공지사항" caption="약국 공지와 필독 안내를 남겨 두세요." />
      <BottomModal
        open={open}
        onClose={() => setOpen(false)}
        actions={<DefaultButton onClick={register}>등록</DefaultButton>}
      >
        <Stack spacing={1}>
          <Typography sx={modalTitleSx}>새 공지사항 등록</Typography>
          <Select
            size="small"
            value={noticeType}
            onChange={(event) => setNoticeType(event.target.value as NoticeType)}
          >
            {NOTICE_TYPES.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          <TextField
            size="small"
            placeholder="공지사항 제목"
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
        <SectionLabel>공지 목록</SectionLabel>
        {records.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            등록된 공지가 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {records.map((record) => (
              <ListItem
                key={record.id}
                disablePadding
                sx={{ display: "block" }}
              >
                <ListItemButton onClick={() => setSelectedId(record.id)} sx={{ px: 0, py: 1.25, alignItems: "flex-start" }}>
                  <Stack spacing={0.5} sx={{ minWidth: 0 }}>
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", minWidth: 0 }}>
                      {isNewNotice(record.registeredAt) ? (
                        <Box
                          role="img"
                          aria-label="새 공지"
                          sx={{
                            width: 20,
                            height: 20,
                            flexShrink: 0,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: "50%",
                            bgcolor: "primary.main",
                            color: "primary.contrastText",
                            fontSize: 11,
                            fontWeight: 800,
                            letterSpacing: "-0.02em",
                            lineHeight: 1,
                          }}
                        >
                          N
                        </Box>
                      ) : null}
                      <Typography sx={[recordTitleSx, { minWidth: 0 }]}>{record.title}</Typography>
                    </Stack>
                    <Typography variant="caption" sx={recordMetaSx}>
                      {record.author} · {record.recordTime}
                    </Typography>
                  </Stack>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </ComponentFrame>
      <BottomModal open={selected !== null} onClose={() => setSelectedId(null)}>
        {selected ? (
          <NoticeRecord
            noticeType={selected.noticeType}
            author={selected.author}
            recordTime={selected.recordTime}
            title={selected.title}
            content={selected.content}
            onSave={(next) => updateRecord(selected.id, next)}
            onDelete={() => deleteRecord(selected.id)}
          />
        ) : null}
      </BottomModal>
    </>
  )
}
