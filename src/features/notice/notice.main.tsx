import { useState } from "react"
import { List, ListItem, MenuItem, Select, Stack, TextField, Typography } from "@mui/material"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { DefaultButton } from "@/components/DefaultButton"
import { NOTICE_TYPES, NoticeRecord, type NoticeRecordUpdate, type NoticeType } from "@/components/notice/NoticeRecord"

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

type NoticeEntry = {
  id: number
  noticeType: NoticeType
  author: string
  recordTime: string
  title: string
  content: string
}

const noticeRank = (noticeType: NoticeType) => (noticeType === "필독 공지" ? 0 : 1)

const sortNotices = (items: NoticeEntry[]) =>
  [...items].sort((a, b) => noticeRank(a.noticeType) - noticeRank(b.noticeType))

export const NoticeMain = () => {
  const [open, setOpen] = useState(false)
  const [noticeType, setNoticeType] = useState<NoticeType>("일반 공지")
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [records, setRecords] = useState<NoticeEntry[]>([])

  const register = () => {
    const nextTitle = title.trim()
    const nextContent = content.trim()
    if (!nextTitle || !nextContent) return

    setRecords((current) =>
      sortNotices([
        ...current,
        {
          id: Date.now(),
          noticeType,
          author: "담당자",
          recordTime: formatRecordTime(new Date()),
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
  }

  return (
    <>
      <DefaultButton onClick={() => setOpen(true)}>새 공지사항 등록</DefaultButton>
      <BottomModal
        open={open}
        onClose={() => setOpen(false)}
        actions={<DefaultButton onClick={register}>등록</DefaultButton>}
      >
        <Stack spacing={1}>
          <Typography>새 공지사항 등록</Typography>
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

      {records.length > 0 ? (
        <ComponentFrame>
          <List disablePadding>
            {records.map((record, index) => (
              <ListItem
                key={record.id}
                disablePadding
                divider={index < records.length - 1}
                sx={{ display: "block", py: 1 }}
              >
                <NoticeRecord
                  noticeType={record.noticeType}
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
        </ComponentFrame>
      ) : null}
    </>
  )
}
