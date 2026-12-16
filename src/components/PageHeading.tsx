import { Stack, Typography } from "@mui/material"

export const PageHeading = ({ title, caption }: { title: string; caption?: string }) => (
  <Stack spacing={0.5} sx={{ px: 0.5, pt: 0.5 }}>
    <Typography sx={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.25 }}>
      {title}
    </Typography>
    {caption ? (
      <Typography variant="body2" color="text.secondary">
        {caption}
      </Typography>
    ) : null}
  </Stack>
)
