import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import { Button, Chip, IconButton, Stack, Typography } from "@mui/material"
import { recordMetaSx, recordTitleSx } from "@/components/ui"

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
  morning: "오전",
  afternoon: "오후",
}

const STATUS_LABEL: Record<OrderStatus, string> = {
  waiting: "대기",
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
    <Stack spacing={1} sx={{ py: 1.5, opacity: completed ? 0.55 : 1 }}>
      <Stack direction="row" spacing={1.25} sx={{ alignItems: "flex-start" }}>
        <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            {urgent ? <Chip size="small" color="error" label="긴급" /> : null}
            <Typography
              sx={[
                recordTitleSx,
                {
                  textDecoration: completed ? "line-through" : "none",
                  color: completed ? "text.secondary" : "text.primary",
                },
              ]}
            >
              {name}
            </Typography>
          </Stack>
          <Typography variant="caption" sx={recordMetaSx}>
            {PERIOD_LABEL[displayPeriod]} · {recordTime} · {who}
          </Typography>
        </Stack>
        {quantity ? (
          <Typography
            sx={{
              flexShrink: 0,
              fontSize: "0.975rem",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: completed ? "text.disabled" : "primary.dark",
            }}
          >
            {quantity}
          </Typography>
        ) : null}
      </Stack>
      <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
        <Chip
          size="small"
          label={STATUS_LABEL[status]}
          color={completed ? "default" : "primary"}
          variant={completed ? "outlined" : "filled"}
        />
        <Stack direction="row" spacing={0.5} sx={{ flex: 1, justifyContent: "flex-end", alignItems: "center" }}>
          <Button size="small" onClick={onToggleStatus}>
            {completed ? "복원" : "발주완료"}
          </Button>
          <IconButton size="small" aria-label="삭제" onClick={onDelete}>
            <DeleteOutlinedIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>
    </Stack>
  )
}
