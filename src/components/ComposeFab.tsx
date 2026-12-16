import AddIcon from "@mui/icons-material/Add"
import { Fab } from "@mui/material"
import { useScrollActivity } from "@/components/scroll-activity"

const MENU_HEIGHT = 62
const FAB_GAP = 16

type ComposeFabProps = {
  label: string
  onClick: () => void
}

export const ComposeFab = ({ label, onClick }: ComposeFabProps) => {
  const { hidden } = useScrollActivity()

  return (
    <Fab
      variant="extended"
      color="primary"
      onClick={onClick}
      aria-label={label}
      sx={{
        minHeight: 48,
        px: 2.25,
        borderRadius: 999,
        color: "primary.contrastText",
        boxShadow: "0 12px 28px rgba(232, 145, 165, 0.35)",
        "&:hover": {
          bgcolor: "primary.dark",
          color: "#fff",
        },
        opacity: hidden ? 0 : 1,
        transform: hidden ? "translateY(12px)" : "none",
        pointerEvents: hidden ? "none" : "auto",
        transition: "opacity 160ms ease, transform 160ms ease",
      }}
    >
      <AddIcon sx={{ mr: 0.75, fontSize: 22 }} />
      {label}
    </Fab>
  )
}

export const composeFabSlotSx = {
  position: "absolute" as const,
  left: 16,
  bottom: `calc(${MENU_HEIGHT + FAB_GAP}px + env(safe-area-inset-bottom))`,
  zIndex: 2,
  pointerEvents: "none" as const,
  "& > *": {
    pointerEvents: "auto",
  },
}
