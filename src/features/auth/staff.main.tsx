import { useState } from "react"
import { Button, List, ListItem, ListItemButton, ListItemText, Stack, TextField, Typography } from "@mui/material"
import { Navigate } from "react-router"
import { usePageAction } from "@/components/Body"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { DefaultButton } from "@/components/DefaultButton"
import { buildInviteUrl, useAuth } from "@/features/auth/auth"

type Editor = { mode: "create" } | { mode: "edit"; id: string } | { mode: "share" } | null

const copyText = async (value: string) => {
  await navigator.clipboard.writeText(value)
}

const digits = (value: string) => value.replace(/\D/g, "").slice(0, 4)

export const StaffMain = () => {
  const { status, profile, profiles, pharmacyCode, inviteLink, addStaff, updateStaff, deleteStaff } = useAuth()
  const [editor, setEditor] = useState<Editor>(null)
  const [name, setName] = useState("")
  const [pin, setPin] = useState("")
  const [pinConfirm, setPinConfirm] = useState("")
  const [error, setError] = useState("")
  const [shareUrl, setShareUrl] = useState("")
  const [notice, setNotice] = useState("")

  const owner = profiles.find((item) => item.role === "owner") ?? null
  const staff = profiles.filter((item) => item.role === "staff")
  const editing = editor?.mode === "edit" ? profiles.find((item) => item.id === editor.id) ?? null : null

  const openCreate = () => {
    setName("")
    setPin("")
    setPinConfirm("")
    setError("")
    setShareUrl("")
    setEditor({ mode: "create" })
  }

  const copy = async (value: string, message: string) => {
    try {
      await copyText(value)
      setNotice(message)
    } catch {
      setNotice("링크를 길게 눌러 복사해 주세요")
    }
  }

  const openEdit = (id: string, nextName: string) => {
    setName(nextName)
    setPin("")
    setPinConfirm("")
    setError("")
    setEditor({ mode: "edit", id })
  }

  const close = () => setEditor(null)

  const save = async () => {
    const nextName = name.trim()
    if (!nextName) {
      setError("이름을 입력해 주세요")
      return
    }
    const pinTouched = pin.length > 0 || pinConfirm.length > 0
    if (editor?.mode === "create" || pinTouched) {
      if (!/^\d{4}$/.test(pin)) {
        setError("PIN은 숫자 4자리로 입력해 주세요")
        return
      }
      if (pin !== pinConfirm) {
        setError("PIN이 서로 다릅니다")
        return
      }
    }
    if (!editor) return

    if (editor.mode === "create") {
      const result = await addStaff({ name: nextName, pin })
      if (result.message || !result.profile) {
        setError(result.message ?? "등록하지 못했습니다")
        return
      }
      setShareUrl(
        buildInviteUrl({
          code: pharmacyCode,
          id: result.profile.id,
          name: result.profile.name,
          role: result.profile.role,
          pinHash: result.profile.pinHash,
        }),
      )
      setEditor({ mode: "share" })
      return
    }

    if (editor.mode !== "edit") return
    const message = await updateStaff(editor.id, { name: nextName, pin: pinTouched ? pin : undefined })
    if (message) {
      setError(message)
      return
    }
    close()
  }

  const remove = () => {
    if (editor?.mode !== "edit") return
    deleteStaff(editor.id)
    close()
  }

  const pageAction = usePageAction(profile?.role === "owner" ? <DefaultButton onClick={openCreate}>등록</DefaultButton> : null)

  if (status === "ready" && profile?.role !== "owner") return <Navigate to="/guide" replace />

  return (
    <>
      {pageAction}
      <BottomModal
        open={editor !== null}
        onClose={close}
        actions={
          editor?.mode === "share" ? (
            <DefaultButton onClick={() => void copy(shareUrl, "초대 링크를 복사했습니다")}>링크 복사</DefaultButton>
          ) : (
            <DefaultButton onClick={() => void save()}>{editor?.mode === "create" ? "등록" : "저장"}</DefaultButton>
          )
        }
      >
        <Stack spacing={1}>
          {editor?.mode === "share" ? (
            <>
              <Typography>초대 링크</Typography>
              <Typography variant="body2" color="text.secondary">
                링크를 전달하고, 만들어 둔 PIN을 알려 주세요. 약국코드 {pharmacyCode}
              </Typography>
              <TextField
                size="small"
                value={shareUrl}
                slotProps={{ htmlInput: { readOnly: true, "aria-label": "초대 링크" } }}
              />
              {notice ? (
                <Typography variant="body2" color="primary">
                  {notice}
                </Typography>
              ) : null}
            </>
          ) : (
            <>
          <Typography>{editor?.mode === "create" ? "직원 등록" : editing?.role === "owner" ? "약국장 수정" : "직원 수정"}</Typography>
          <TextField
            size="small"
            placeholder="이름"
            value={name}
            onChange={(event) => setName(event.target.value)}
            slotProps={{ htmlInput: { "aria-label": "이름" } }}
          />
          <TextField
            size="small"
            placeholder={editor?.mode === "edit" ? "새 PIN 4자리" : "PIN 4자리"}
            type="password"
            value={pin}
            onChange={(event) => setPin(digits(event.target.value))}
            slotProps={{ htmlInput: { "aria-label": "PIN", inputMode: "numeric", maxLength: 4, autoComplete: "off" } }}
          />
          <TextField
            size="small"
            placeholder="PIN 확인"
            type="password"
            value={pinConfirm}
            onChange={(event) => setPinConfirm(digits(event.target.value))}
            slotProps={{ htmlInput: { "aria-label": "PIN 확인", inputMode: "numeric", maxLength: 4, autoComplete: "off" } }}
          />
          {editor?.mode === "edit" ? (
            <Typography variant="body2" color="text.secondary">
              PIN을 바꾸지 않으면 비워 두세요
            </Typography>
          ) : null}
          {error ? (
            <Typography variant="body2" color="error">
              {error}
            </Typography>
          ) : null}
          {editing?.role === "staff" ? (
            <Button color="error" onClick={remove}>
              삭제
            </Button>
          ) : null}
            </>
          )}
        </Stack>
      </BottomModal>

      <ComponentFrame>
        <Typography>약국코드</Typography>
        <Typography sx={{ fontWeight: 800, letterSpacing: "0.22em", fontSize: "1.6rem", color: "primary.main" }}>{pharmacyCode}</Typography>
        <Typography variant="body2" color="text.secondary">
          초대 링크에 이 코드와 계정 정보가 담깁니다
        </Typography>
        <DefaultButton onClick={() => void copy(pharmacyCode, "약국코드를 복사했습니다")}>코드 복사</DefaultButton>
        {notice && editor === null ? (
          <Typography variant="body2" color="primary" sx={{ textAlign: "center" }}>
            {notice}
          </Typography>
        ) : null}
      </ComponentFrame>

      <ComponentFrame>
        <Typography>약국장</Typography>
        {owner ? (
          <List disablePadding>
            <ListItem
              disablePadding
              secondaryAction={
                <Button
                  onClick={() => {
                    const link = inviteLink(owner.id)
                    if (link) void copy(link, "초대 링크를 복사했습니다")
                  }}
                >
                  링크
                </Button>
              }
            >
              <ListItemButton onClick={() => openEdit(owner.id, owner.name)} sx={{ px: 1, pr: 8 }}>
                <ListItemText primary={owner.name} secondary="이름과 PIN을 수정합니다" />
              </ListItemButton>
            </ListItem>
          </List>
        ) : null}
      </ComponentFrame>

      <ComponentFrame>
        <Typography>직원</Typography>
        {staff.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
            등록된 직원이 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {staff.map((item, index) => (
              <ListItem
                key={item.id}
                disablePadding
                divider={index < staff.length - 1}
                secondaryAction={
                  <Button
                    onClick={() => {
                      const link = inviteLink(item.id)
                      if (link) void copy(link, "초대 링크를 복사했습니다")
                    }}
                  >
                    링크
                  </Button>
                }
              >
                <ListItemButton onClick={() => openEdit(item.id, item.name)} sx={{ px: 1, pr: 8 }}>
                  <ListItemText primary={item.name} secondary="직원" />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </ComponentFrame>
    </>
  )
}
