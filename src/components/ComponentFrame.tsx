import type { ReactNode } from "react"
import { Stack } from "@mui/material"

type ComponentFrameProps = {
  children: ReactNode
}

export const ComponentFrame = ({ children }: ComponentFrameProps) => {
  return (
    <Stack
      spacing={1}
      sx={{
        backgroundColor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1.5,
        boxShadow: "0 1px 2px rgba(42, 28, 34, 0.06)",
        p: 2
      }}
    >
      {children}
    </Stack>
  )
}