import { useState, type FormEvent, type ReactNode } from "react"
import BackspaceOutlinedIcon from "@mui/icons-material/BackspaceOutlined"
import { Avatar, Box, Button, Stack, TextField, Typography } from "@mui/material"
import { DefaultButton } from "@/components/DefaultButton"
import { useAuth, type InvitePayload } from "@/features/auth/auth"
import appIcon from "@/assets/app-icon.svg"

const resultMessage = (result: "ok" | "mismatch" | "locked", mismatch: string) => {
  if (result === "locked") return "여러 번 틀려 30초 동안 잠겼습니다"
  if (result === "mismatch") return mismatch
  return ""
}

const AuthShell = ({ title, caption, children }: { title: string; caption: string; children: ReactNode }) => {
  return (
    <Box sx={{ flex: 1, minHeight: 0, overflow: "auto", px: 3, pt: 6, pb: 4, bgcolor: "background.default" }}>
      <Stack
        spacing={3}
        sx={{
          width: "100%",
          maxWidth: 400,
          mx: "auto",
          bgcolor: "background.paper",
          borderRadius: "28px",
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 12px 32px rgba(232, 145, 165, 0.12)",
          p: 3,
        }}
      >
        <Stack spacing={1.25}>
          <Avatar alt="우리약국" src={appIcon} variant="rounded" sx={{ width: 56, height: 56, borderRadius: "16px" }}>
            약
          </Avatar>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: "primary.dark", letterSpacing: "-0.02em" }}>
            우리약국
          </Typography>
          <Typography sx={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.25 }}>{title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {caption}
          </Typography>
        </Stack>
        <Stack spacing={1.25}>{children}</Stack>
        <Typography variant="caption" color="text.secondary" sx={{ textAlign: "center" }}>
          이 기기에만 저장됩니다
        </Typography>
      </Stack>
    </Box>
  )
}

const SecretField = ({
  label,
  value,
  onChange,
  autoComplete,
  numeric = false,
  text = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  autoComplete: string
  numeric?: boolean
  text?: boolean
}) => {
  return (
    <TextField
      size="small"
      placeholder={label}
      type={text ? "text" : "password"}
      value={value}
      onChange={(event) => onChange(numeric ? event.target.value.replace(/\D/g, "").slice(0, 4) : event.target.value)}
      slotProps={{
        htmlInput: {
          "aria-label": label,
          autoComplete,
          inputMode: numeric ? "numeric" : "text",
          maxLength: numeric ? 4 : undefined,
        },
      }}
    />
  )
}

export const SetupScreen = () => {
  const { createAccount } = useAuth()
  const [loginId, setLoginId] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [name, setName] = useState("")
  const [pin, setPin] = useState("")
  const [pinConfirm, setPinConfirm] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (password !== passwordConfirm) {
      setError("비밀번호가 서로 다릅니다")
      return
    }
    if (pin !== pinConfirm) {
      setError("PIN이 서로 다릅니다")
      return
    }
    setPending(true)
    const message = await createAccount({ loginId, password, name, pin })
    if (message) {
      setError(message)
      setPending(false)
    }
  }

  return (
    <AuthShell title="약국 계정 만들기" caption="만들면 약국코드가 생깁니다. 초대 링크와 PIN으로 들어올 수 있습니다.">
      <Box component="form" onSubmit={(event) => void submit(event)} sx={{ display: "contents" }}>
        <SecretField label="아이디" value={loginId} onChange={setLoginId} autoComplete="username" text />
        <SecretField label="비밀번호" value={password} onChange={setPassword} autoComplete="new-password" />
        <SecretField label="비밀번호 확인" value={passwordConfirm} onChange={setPasswordConfirm} autoComplete="new-password" />
        <SecretField label="약국장 이름" value={name} onChange={setName} autoComplete="name" text />
        <SecretField label="PIN 4자리" value={pin} onChange={setPin} autoComplete="off" numeric />
        <SecretField label="PIN 확인" value={pinConfirm} onChange={setPinConfirm} autoComplete="off" numeric />
        {error ? (
          <Typography variant="body2" color="error">
            {error}
          </Typography>
        ) : null}
        <DefaultButton type="submit" disabled={pending} fullWidth>
          만들기
        </DefaultButton>
      </Box>
    </AuthShell>
  )
}

export const LoginScreen = () => {
  const { login, resetAccount, openPinLogin, pharmacyCode } = useAuth()
  const [loginId, setLoginId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const [resetArmed, setResetArmed] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setPending(true)
    const result = await login(loginId, password)
    if (result !== "ok") {
      setError(resultMessage(result, "아이디 또는 비밀번호가 맞지 않습니다"))
      setPending(false)
    }
  }

  return (
    <AuthShell title="로그인" caption={pharmacyCode ? `약국코드 ${pharmacyCode}` : "약국장 아이디로 들어옵니다."}>
      <Box component="form" onSubmit={(event) => void submit(event)} sx={{ display: "contents" }}>
        <SecretField label="아이디" value={loginId} onChange={setLoginId} autoComplete="username" text />
        <SecretField label="비밀번호" value={password} onChange={setPassword} autoComplete="current-password" />
        {error ? (
          <Typography variant="body2" color="error">
            {error}
          </Typography>
        ) : null}
        <DefaultButton type="submit" disabled={pending} fullWidth>
          로그인
        </DefaultButton>
      </Box>
      <Button type="button" color="inherit" onClick={openPinLogin} sx={{ color: "text.secondary" }}>
        PIN으로 접속
      </Button>
      <Button
        type="button"
        color="inherit"
        onClick={() => {
          if (!resetArmed) {
            setResetArmed(true)
            return
          }
          resetAccount()
        }}
        sx={{ color: "text.secondary" }}
      >
        {resetArmed ? "한 번 더 누르면 계정이 삭제됩니다" : "계정을 지우고 다시 만들기"}
      </Button>
    </AuthShell>
  )
}

const keyButtonSx = {
  minWidth: 0,
  width: 72,
  height: 72,
  p: 0,
  borderRadius: "50%",
  fontSize: "1.45rem",
  fontWeight: 700,
  color: "text.primary",
  bgcolor: "background.default",
  "&:hover": { bgcolor: "primary.light" },
  "&.Mui-disabled": { bgcolor: "background.default" },
}

const PinKeypad = ({
  value,
  disabled,
  error,
  onChange,
  onComplete,
}: {
  value: string
  disabled?: boolean
  error: string
  onChange: (value: string) => void
  onComplete: (value: string) => void
}) => {
  const press = (digit: string) => {
    if (disabled || value.length >= 4) return
    const next = `${value}${digit}`
    onChange(next)
    if (next.length === 4) onComplete(next)
  }

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "back"]

  return (
    <Stack spacing={2} sx={{ alignItems: "center", pt: 0.5 }}>
      <Stack direction="row" spacing={1.75} aria-label={`PIN ${value.length}자리 입력됨`}>
        {Array.from({ length: 4 }, (_, index) => (
          <Box
            key={index}
            sx={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              border: "2px solid",
              borderColor: error ? "error.main" : "primary.main",
              bgcolor: index < value.length ? (error ? "error.main" : "primary.main") : "transparent",
            }}
          />
        ))}
      </Stack>
      {error ? (
        <Typography variant="body2" color="error" role="alert" sx={{ textAlign: "center" }}>
          {error}
        </Typography>
      ) : null}
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 72px)", gap: 1.5 }}>
        {keys.map((key) => {
          if (!key) return <Box key="spacer" />
          if (key === "back") {
            return (
              <Button
                key="back"
                type="button"
                aria-label="한 자리 지우기"
                disabled={disabled || value.length === 0}
                onClick={() => onChange(value.slice(0, -1))}
                sx={keyButtonSx}
              >
                <BackspaceOutlinedIcon />
              </Button>
            )
          }
          return (
            <Button key={key} type="button" disabled={disabled} onClick={() => press(key)} sx={keyButtonSx}>
              {key}
            </Button>
          )
        })}
      </Box>
    </Stack>
  )
}

export const ProfilePickScreen = () => {
  const { selectByPin, logout, pharmacyCode } = useAuth()
  const [pin, setPin] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  const submit = async (nextPin: string) => {
    setPending(true)
    const result = await selectByPin(nextPin)
    if (result !== "ok") {
      setError(resultMessage(result, "PIN이 맞지 않습니다"))
      setPin("")
      setPending(false)
    }
  }

  return (
    <AuthShell
      title="PIN으로 접속"
      caption={pharmacyCode ? `약국코드 ${pharmacyCode}. PIN에 해당하는 계정으로 들어갑니다.` : "PIN에 해당하는 계정으로 들어갑니다."}
    >
      <PinKeypad
        value={pin}
        disabled={pending}
        error={error}
        onChange={(next) => {
          setPin(next)
          if (next.length < 4) setError("")
        }}
        onComplete={(next) => void submit(next)}
      />
      <Button type="button" color="inherit" onClick={logout} sx={{ color: "text.secondary" }}>
        로그아웃
      </Button>
    </AuthShell>
  )
}

export const InviteScreen = ({ invite, onCancel }: { invite: InvitePayload; onCancel: () => void }) => {
  const { acceptInvite } = useAuth()
  const [pin, setPin] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const ownerInvite = invite.role === "owner"

  const submit = async (nextPin: string) => {
    if (ownerInvite) return
    setPending(true)
    const result = await acceptInvite(invite, nextPin)
    if (result === "ok") return
    setError(result === "other-pharmacy" ? "이 브라우저에는 다른 약국이 연결되어 있습니다" : resultMessage(result, "PIN이 맞지 않습니다"))
    setPin("")
    setPending(false)
  }

  return (
    <AuthShell
      title="PIN으로 접속"
      caption={ownerInvite ? "약국장 계정은 초대 링크로 접속할 수 없습니다." : `약국코드 ${invite.code}`}
    >
      <Typography sx={{ fontWeight: 700, textAlign: "center" }}>{invite.name}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
        {ownerInvite ? "약국장" : "직원"}
      </Typography>
      {ownerInvite ? (
        <Typography variant="body2" color="error" role="alert" sx={{ textAlign: "center" }}>
          약국장은 아이디·비밀번호로만 로그인할 수 있습니다.
        </Typography>
      ) : (
        <PinKeypad
          value={pin}
          disabled={pending}
          error={error}
          onChange={(next) => {
            setPin(next)
            if (next.length < 4) setError("")
          }}
          onComplete={(next) => void submit(next)}
        />
      )}
      <Button type="button" color="inherit" onClick={onCancel} sx={{ color: "text.secondary" }}>
        취소
      </Button>
    </AuthShell>
  )
}

export const AuthScreen = () => {
  const { status } = useAuth()
  if (status === "setup") return <SetupScreen />
  if (status === "login") return <LoginScreen />
  return <ProfilePickScreen />
}
