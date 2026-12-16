import { Stack, Typography } from "@mui/material"

export const PageHeading = ({ title, caption }: { title: string; caption?: string }) => (
  <Stack spacing={0.75} sx={{ px: 0.25, pt: 0.25, pb: 0.25 }}>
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
