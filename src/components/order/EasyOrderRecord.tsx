import CloseIcon from "@mui/icons-material/Close"
import { IconButton, Stack, Typography } from "@mui/material"
import { recordMetaSx, recordTitleSx } from "@/components/ui"

type EasyOrderRecordProps = {
  recordTime: string;
  who: string;
  summary: string;
  onDelete: () => void;
}

export const EasyOrderRecord = ({ recordTime, who, summary, onDelete }: EasyOrderRecordProps) => {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center", py: 1.25 }}>
      <Stack spacing={0.25} sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={recordTitleSx}>{summary}</Typography>
        <Typography variant="caption" sx={recordMetaSx}>
          {recordTime} · {who}
        </Typography>
      </Stack>
      <IconButton size="small" aria-label="삭제" onClick={onDelete}>
        <CloseIcon fontSize="small" />
      </IconButton>
    </Stack>
  )
}
