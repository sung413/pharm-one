import { createContext, useContext, useRef, useState, type ReactNode } from "react"

type ScrollActivityValue = {
  hidden: boolean
  onScroll: () => void
}

const ScrollActivityContext = createContext<ScrollActivityValue | null>(null)

const SHOW_DELAY_MS = 200

export const ScrollActivityProvider = ({ children }: { children: ReactNode }) => {
  const [hidden, setHidden] = useState(false)
  const timer = useRef<number | null>(null)

  const onScroll = () => {
    setHidden(true)
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setHidden(false)
      timer.current = null
    }, SHOW_DELAY_MS)
  }

  return (
    <ScrollActivityContext.Provider value={{ hidden, onScroll }}>
      {children}
    </ScrollActivityContext.Provider>
  )
}

export const useScrollActivity = () => {
  const value = useContext(ScrollActivityContext)
  if (!value) throw new Error("ScrollActivityProvider가 필요합니다.")
  return value
}
