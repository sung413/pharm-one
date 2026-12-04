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
        backgroundColor: "#fff",
        borderRadius: 2,
        p: 2
      }}
    >
      {children}
    </Stack>
  )
}