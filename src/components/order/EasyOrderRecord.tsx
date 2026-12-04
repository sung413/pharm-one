import CloseIcon from "@mui/icons-material/Close"
import { IconButton, Stack, Typography } from "@mui/material"

type EasyOrderRecordProps = {
  recordTime: string;
  who: string;
  summary: string;
  onDelete: () => void;
}

export const EasyOrderRecord = ({ recordTime, who, summary, onDelete }: EasyOrderRecordProps) => {
  return (
    <Stack 
      direction={"row"} 
      sx={{
        alignItems: "center",
        p: 1,
      }}
    >
      <Typography variant="body2">{recordTime}</Typography>
      <Typography variant="body2">{who}</Typography>
      <Typography variant="body2">{summary}</Typography>
      <IconButton size="small" aria-label="삭제" onClick={onDelete}>
        <CloseIcon fontSize="small" />
      </IconButton>
    </Stack>
  )
}