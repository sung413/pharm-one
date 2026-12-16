import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react"

const ACCOUNT_KEY = "pharm-one-account"
const SESSION_KEY = "pharm-one-session"
const LOCK_MS = 30_000
const MAX_ATTEMPTS = 5

export type ProfileRole = "owner" | "staff"

export type Profile = {
  id: string
  name: string
  pinHash: string
  role: ProfileRole
}

export type InvitePayload = {
  code: string
  id: string
  name: string
  role: ProfileRole
  pinHash: string
}

type Account = {
  code: string
  loginId: string
  passwordHash: string
  profiles: Profile[]
}

type StoredAccount = Omit<Account, "code"> & { code?: string }

type Session = {
  profileId: string | null
}

export type AuthStatus = "setup" | "login" | "pick" | "ready"

type AttemptResult = "ok" | "mismatch" | "locked"

type AuthContextValue = {
  status: AuthStatus
  profile: Profile | null
  profiles: Profile[]
  pharmacyCode: string
  createAccount: (input: { loginId: string; password: string; name: string; pin: string }) => Promise<string | null>
  login: (loginId: string, password: string) => Promise<AttemptResult>
  logout: () => void
  openPinLogin: () => void
  resetAccount: () => void
  selectByPin: (pin: string) => Promise<AttemptResult>
  acceptInvite: (invite: InvitePayload, pin: string) => Promise<AttemptResult | "other-pharmacy">
  inviteLink: (profileId: string) => string | null
  addStaff: (input: { name: string; pin: string }) => Promise<{ message: string | null; profile: Profile | null }>
  updateStaff: (id: string, input: { name: string; pin?: string }) => Promise<string | null>
  deleteStaff: (id: string) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const hashSecret = async (value: string) => {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`pharm-one:${value}`))
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")
}

const isProfile = (value: unknown): value is Profile => {
  if (!value || typeof value !== "object") return false
  const profile = value as Profile
  return (
    typeof profile.id === "string" &&
    typeof profile.name === "string" &&
    typeof profile.pinHash === "string" &&
    (profile.role === "owner" || profile.role === "staff")
  )
}

const isStoredAccount = (value: unknown): value is StoredAccount => {
  if (!value || typeof value !== "object") return false
  const account = value as StoredAccount
  return (
    typeof account.loginId === "string" &&
    typeof account.passwordHash === "string" &&
    (account.code === undefined || typeof account.code === "string") &&
    Array.isArray(account.profiles) &&
    account.profiles.length > 0 &&
    account.profiles.every(isProfile)
  )
}

const isSession = (value: unknown): value is Session => {
  if (!value || typeof value !== "object") return false
  const session = value as Session
  return session.profileId === null || typeof session.profileId === "string"
}

const readStored = <T,>(key: string, isValid: (value: unknown) => value is T) => {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    return isValid(parsed) ? parsed : null
  } catch {
    return null
  }
}

const readAccount = (): Account | null => {
  const stored = readStored(ACCOUNT_KEY, isStoredAccount)
  if (!stored) return null
  return { ...stored, code: stored.code || createPharmacyCode() }
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

export const createPharmacyCode = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  return Array.from(bytes, (byte) => CODE_ALPHABET[byte % CODE_ALPHABET.length]).join("")
}

export const buildInviteUrl = (payload: InvitePayload) => {
  const path = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`
  const url = new URL(path, window.location.origin)
  url.searchParams.set("in", encodeInvite(payload))
  return url.toString()
}

const encodeInvite = (payload: InvitePayload) => {
  const bytes = new TextEncoder().encode(JSON.stringify(payload))
  let binary = ""
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
}

export const decodeInvite = (token: string): InvitePayload | null => {
  if (!token) return null
  try {
    const binary = atob(token.replace(/-/g, "+").replace(/_/g, "/"))
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes))
    if (!isInvite(parsed)) return null
    return parsed
  } catch {
    return null
  }
}

const isInvite = (value: unknown): value is InvitePayload => {
  if (!value || typeof value !== "object") return false
  const invite = value as InvitePayload
  return (
    typeof invite.code === "string" &&
    invite.code.length > 0 &&
    typeof invite.id === "string" &&
    typeof invite.name === "string" &&
    typeof invite.pinHash === "string" &&
    (invite.role === "owner" || invite.role === "staff")
  )
}

const pinMessage = (pin: string) => (/^\d{4}$/.test(pin) ? null : "PIN은 숫자 4자리로 입력해 주세요")

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [account, setAccount] = useState<Account | null>(readAccount)
  const [session, setSession] = useState<Session | null>(() => readStored(SESSION_KEY, isSession))
  const attempts = useRef<Record<string, { count: number; lockedUntil: number }>>({})

  useEffect(() => {
    if (account) localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account))
    else localStorage.removeItem(ACCOUNT_KEY)
  }, [account])

  useEffect(() => {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    else localStorage.removeItem(SESSION_KEY)
  }, [session])

  const profile = account?.profiles.find((item) => item.id === session?.profileId) ?? null
  const status: AuthStatus = !account
    ? "setup"
    : !session
      ? account.passwordHash
        ? "login"
        : "pick"
      : profile
        ? "ready"
        : "pick"

  const locked = (key: string) => (attempts.current[key]?.lockedUntil ?? 0) > Date.now()

  const fail = (key: string): AttemptResult => {
    const now = Date.now()
    const current = attempts.current[key]
    const count = !current || current.lockedUntil > now ? 1 : current.count + 1
    if (count >= MAX_ATTEMPTS) {
      attempts.current[key] = { count: 0, lockedUntil: now + LOCK_MS }
      return "locked"
    }
    attempts.current[key] = { count, lockedUntil: 0 }
    return "mismatch"
  }

  const createAccount = async (input: { loginId: string; password: string; name: string; pin: string }) => {
    const loginId = input.loginId.trim()
    const name = input.name.trim()
    if (!loginId) return "아이디를 입력해 주세요"
    if (input.password.length < 4) return "비밀번호는 4자 이상으로 입력해 주세요"
    if (!name) return "이름을 입력해 주세요"
    const invalidPin = pinMessage(input.pin)
    if (invalidPin) return invalidPin
    if (account) return "이미 약국 계정이 있습니다"

    const ownerId = crypto.randomUUID()
    const [passwordHash, pinHash] = await Promise.all([hashSecret(input.password), hashSecret(input.pin)])
    setAccount({
      code: createPharmacyCode(),
      loginId,
      passwordHash,
      profiles: [{ id: ownerId, name, pinHash, role: "owner" }],
    })
    setSession({ profileId: ownerId })
    return null
  }

  const login = async (loginId: string, password: string) => {
    if (!account) return "mismatch"
    if (locked("login")) return "locked"
    const passwordHash = await hashSecret(password)
    if (account.loginId !== loginId.trim() || account.passwordHash !== passwordHash) return fail("login")
    attempts.current.login = { count: 0, lockedUntil: 0 }
    const owner = account.profiles.find((item) => item.role === "owner")
    setSession({ profileId: owner?.id ?? null })
    return "ok"
  }

  const acceptInvite = async (invite: InvitePayload, pin: string) => {
    if (invite.role === "owner") return "mismatch" as const
    if (account && account.code !== invite.code) return "other-pharmacy" as const
    if (locked(invite.id)) return "locked" as const
    const pinHash = await hashSecret(pin)
    if (pinHash !== invite.pinHash) return fail(invite.id)
    attempts.current[invite.id] = { count: 0, lockedUntil: 0 }
    const nextProfile: Profile = {
      id: invite.id,
      name: invite.name,
      pinHash: invite.pinHash,
      role: invite.role,
    }
    setAccount((current) => {
      if (!current || current.code !== invite.code) {
        return { code: invite.code, loginId: "", passwordHash: "", profiles: [nextProfile] }
      }
      const exists = current.profiles.some((item) => item.id === invite.id)
      return {
        ...current,
        profiles: exists
          ? current.profiles.map((item) => (item.id === invite.id ? nextProfile : item))
          : [...current.profiles, nextProfile],
      }
    })
    setSession({ profileId: invite.id })
    return "ok" as const
  }

  const inviteLink = (profileId: string) => {
    if (!account) return null
    const target = account.profiles.find((item) => item.id === profileId)
    if (!target || target.role === "owner") return null
    return buildInviteUrl({
      code: account.code,
      id: target.id,
      name: target.name,
      role: target.role,
      pinHash: target.pinHash,
    })
  }

  const pinInUse = async (pin: string, exceptId?: string) => {
    const pinHash = await hashSecret(pin)
    return account?.profiles.some((item) => item.id !== exceptId && item.pinHash === pinHash) ?? false
  }

  const selectByPin = async (pin: string) => {
    if (!account || !/^\d{4}$/.test(pin)) return "mismatch" as const
    if (locked("pin")) return "locked" as const
    const pinHash = await hashSecret(pin)
    const matches = account.profiles.filter((item) => item.pinHash === pinHash)
    if (matches.length !== 1) return fail("pin")
    attempts.current.pin = { count: 0, lockedUntil: 0 }
    setSession({ profileId: matches[0].id })
    return "ok" as const
  }

  const addStaff = async (input: { name: string; pin: string }) => {
    const name = input.name.trim()
    if (!name) return { message: "이름을 입력해 주세요", profile: null }
    const invalidPin = pinMessage(input.pin)
    if (invalidPin) return { message: invalidPin, profile: null }
    if (await pinInUse(input.pin)) return { message: "이미 사용 중인 PIN입니다", profile: null }
    const nextProfile: Profile = {
      id: crypto.randomUUID(),
      name,
      pinHash: await hashSecret(input.pin),
      role: "staff",
    }
    setAccount((current) =>
      current ? { ...current, profiles: [...current.profiles, nextProfile] } : current,
    )
    return { message: null, profile: nextProfile }
  }

  const updateStaff = async (id: string, input: { name: string; pin?: string }) => {
    const name = input.name.trim()
    if (!name) return "이름을 입력해 주세요"
    if (input.pin) {
      const invalidPin = pinMessage(input.pin)
      if (invalidPin) return invalidPin
      if (await pinInUse(input.pin, id)) return "이미 사용 중인 PIN입니다"
    }
    const pinHash = input.pin ? await hashSecret(input.pin) : null
    setAccount((current) =>
      current
        ? {
            ...current,
            profiles: current.profiles.map((item) =>
              item.id === id ? { ...item, name, pinHash: pinHash ?? item.pinHash } : item,
            ),
          }
        : current,
    )
    return null
  }

  const deleteStaff = (id: string) => {
    setAccount((current) =>
      current
        ? {
            ...current,
            profiles: current.profiles.filter((item) => item.id !== id || item.role === "owner"),
          }
        : current,
    )
  }

  const logout = () => setSession(null)

  const openPinLogin = () => {
    if (account) setSession({ profileId: null })
  }

  const resetAccount = () => {
    setAccount(null)
    setSession(null)
  }

  return (
    <AuthContext.Provider
      value={{
        status,
        profile,
        profiles: account?.profiles ?? [],
        pharmacyCode: account?.code ?? "",
        createAccount,
        login,
        logout,
        openPinLogin,
        resetAccount,
        selectByPin,
        acceptInvite,
        inviteLink,
        addStaff,
        updateStaff,
        deleteStaff,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const value = useContext(AuthContext)
  if (!value) throw new Error("AuthProvider가 필요합니다.")
  return value
}
