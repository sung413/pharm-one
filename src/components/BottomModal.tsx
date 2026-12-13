import type { ReactNode } from "react"
import { Button, Drawer, Stack } from "@mui/material"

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
            height: "80svh",
            maxHeight: "80svh",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          },
        },
      }}
    >
      <Stack
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          overscrollBehavior: "contain",
          touchAction: "pan-y",
          p: 2,
        }}
      >
        {children}
      </Stack>
      <Stack
        direction="row"
        sx={{
          flexShrink: 0,
          borderTop: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          "& > .MuiButton-root": {
            flex: 1,
            minWidth: 0,
            height: 48,
            borderRadius: 0,
          },
        }}
      >
        {actions}
        <Button variant="outlined" color="primary" onClick={onClose}>
          닫기
        </Button>
      </Stack>
    </Drawer>
  )
}
