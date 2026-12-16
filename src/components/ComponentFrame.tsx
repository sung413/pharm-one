import type { ReactNode } from "react"
import { Stack } from "@mui/material"

type ComponentFrameProps = {
  children: ReactNode
}

export const ComponentFrame = ({ children }: ComponentFrameProps) => {
  return (
    <Stack
      spacing={1.5}
      sx={{
        backgroundColor: "background.paper",
        borderRadius: "22px",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 8px 24px rgba(232, 145, 165, 0.08)",
        p: 2,
        "& > .MuiTypography-body1:first-child": {
          fontWeight: 800,
          fontSize: "1.02rem",
          letterSpacing: "-0.03em",
          lineHeight: 1.35,
        },
      }}
    >
      {children}
    </Stack>
  )
}
