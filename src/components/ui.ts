import type { SxProps, Theme } from "@mui/material/styles"

export const segmentSx: SxProps<Theme> = {
  ml: 0,
  mr: 0,
  width: "fit-content",
  px: 1.375,
  py: 0.75,
  borderRadius: 999,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  "& .MuiFormControlLabel-label": {
    fontSize: "0.8125rem",
    fontWeight: 700,
    color: "text.secondary",
    lineHeight: 1.2,
  },
  "&:has(.Mui-checked)": {
    bgcolor: "primary.main",
    borderColor: "primary.main",
    "& .MuiFormControlLabel-label": {
      color: "primary.contrastText",
    },
  },
}
