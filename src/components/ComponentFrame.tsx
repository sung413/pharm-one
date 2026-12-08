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
        borderRadius: 3,
        boxShadow: "0 1px 2px rgba(28, 44, 39, 0.04)",
        p: 2
      }}
    >
      {children}
    </Stack>
  )
}