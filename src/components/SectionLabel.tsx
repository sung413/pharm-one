import type { ReactNode } from "react"
import { Stack, Typography } from "@mui/material"
import { sectionLabelSx } from "@/components/ui"

type SectionLabelProps = {
  children: ReactNode
  action?: ReactNode
}

/** 프레임·목록 위를 가르는 작은 오버라인 라벨 */
export const SectionLabel = ({ children, action }: SectionLabelProps) => (
  <Stack
    direction="row"
    spacing={1}
    sx={{ alignItems: "center", justifyContent: "space-between", minHeight: 24 }}
  >
    <Typography variant="overline" component="h2" sx={sectionLabelSx}>
      {children}
    </Typography>
    {action}
  </Stack>
)
