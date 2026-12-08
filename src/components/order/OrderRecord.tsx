import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import { Button, Chip, IconButton, Stack, Typography } from "@mui/material"

export type OrderPeriod = "auto" | "morning" | "afternoon"
export type OrderStatus = "waiting" | "done"

type OrderRecordProps = {
  name: string
  quantity: string
  period: OrderPeriod
  urgent: boolean
  status: OrderStatus
  who: string
  recordTime: string
  registeredHour: number
  onDelete: () => void
  onToggleStatus: () => void
}

const PERIOD_LABEL: Record<OrderPeriod, string> = {
  auto: "자동",
  morning: "오전 발주",
  afternoon: "오후 발주",
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  waiting: "발주대기",
  done: "완료",
}

export const OrderRecord = ({
  name,
  quantity,
  period,
  urgent,
  status,
  who,
  recordTime,
  registeredHour,
  onDelete,
  onToggleStatus,
}: OrderRecordProps) => {
  const completed = status === "done"
  const displayPeriod = period === "auto"
    ? registeredHour < 12 ? "morning" : "afternoon"
    : period

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center", p: 1 }}>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: "center",
          flex: 1,
          minWidth: 0,
          filter: completed ? "blur(2px)" : "none",
        }}
      >
        {urgent ? <Chip size="small" color="error" label="긴급" /> : null}
        <Typography variant="body2">{PERIOD_LABEL[displayPeriod]}</Typography>
        <Typography variant="body2">{recordTime}</Typography>
        <Typography variant="body2">{who}</Typography>
        <Typography variant="body2">{name}</Typography>
        <Typography variant="body2">{quantity}</Typography>
        <Typography variant="body2">{STATUS_LABEL[status]}</Typography>
      </Stack>
      <Button size="small" onClick={onToggleStatus} sx={{ flexShrink: 0 }}>
        {completed ? "복원" : "발주완료"}
      </Button>
      <IconButton size="small" aria-label="삭제" onClick={onDelete} sx={{ flexShrink: 0 }}>
        <DeleteOutlinedIcon fontSize="small" />
      </IconButton>
    </Stack>
  )
}
