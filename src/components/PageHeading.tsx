import { Stack, Typography } from "@mui/material"
import { sectionLabelSx } from "@/components/ui"

export const PageHeading = ({
  title,
  caption,
  label = "우리약국",
}: {
  title: string
  caption?: string
  label?: string | null
}) => (
  <Stack spacing={0.65} sx={{ px: 0.25, pt: 0.25, pb: 0.25 }}>
    {label ? (
      <Typography variant="overline" component="p" sx={sectionLabelSx}>
        {label}
      </Typography>
    ) : null}
    <Typography variant="h4" component="h1">
      {title}
    </Typography>
    {caption ? (
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          fontWeight: 500,
          lineHeight: 1.55,
          letterSpacing: "-0.01em",
          maxWidth: "32em",
        }}
      >
        {caption}
      </Typography>
    ) : null}
  </Stack>
)
