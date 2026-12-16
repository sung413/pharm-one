import type { ReactNode } from "react"
import { Box, Button, Drawer, Stack } from "@mui/material"

type BottomModalProps = {
  open: boolean
  onClose: () => void
  children: ReactNode
  actions?: ReactNode
}

export const BottomModal = ({ open, onClose, children, actions }: BottomModalProps) => {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: "100%",
            maxWidth: 440,
            mx: "auto",
            height: "80svh",
            maxHeight: "80svh",
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          },
        },
      }}
    >
      <Stack sx={{ alignItems: "center", pt: 1.25, pb: 0.5, flexShrink: 0 }}>
        <Box sx={{ width: 36, height: 4, borderRadius: 999, bgcolor: "#E5E8EB" }} />
      </Stack>
      <Stack
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          overscrollBehavior: "contain",
          touchAction: "pan-y",
          px: 2.5,
          pt: 1,
          pb: 2,
        }}
      >
        {children}
      </Stack>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          flexShrink: 0,
          px: 2,
          pt: 1.5,
          pb: "calc(12px + env(safe-area-inset-bottom))",
          borderTop: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          "& > .MuiButton-root": {
            flex: 1,
            minWidth: 0,
          },
        }}
      >
        <Button variant="outlined" color="inherit" onClick={onClose} sx={{ color: "text.primary", borderColor: "divider" }}>
          닫기
        </Button>
        {actions}
      </Stack>
    </Drawer>
  )
}
