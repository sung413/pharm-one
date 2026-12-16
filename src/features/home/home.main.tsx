import { useEffect, useState } from "react"
import { Box, Chip, List, ListItem, Stack, Typography } from "@mui/material"
import { ComponentFrame } from "@/components/ComponentFrame"
import { emptyStateSx, recordBodySx, recordMetaSx, recordTitleSx, sectionTitleSx } from "@/components/ui"
import { useAuth } from "@/features/auth/auth"
import { useHandovers } from "@/features/handover/handovers"
import { orderArrival } from "@/features/order/arrival"
import { useOrders, type PharmacyOrder } from "@/features/order/orders"
import { useSchedules } from "@/features/schedule/schedules"

type ArrivalGroup = {
  key: string
  title: string
  sort: number
  orders: PharmacyOrder[]
}

const groupOrders = (orders: PharmacyOrder[], now: Date) => {
  const groups = new Map<string, ArrivalGroup>()

  for (const order of orders) {
    if (order.status !== "waiting") continue

    const arrival = orderArrival(order.registeredAt, now)
    const group = groups.get(arrival.key) ?? { ...arrival, orders: [] }
    group.orders.push(order)
    groups.set(arrival.key, group)
  }

  return [...groups.values()]
    .toSorted((a, b) => a.sort - b.sort)
    .map((group) => ({
      ...group,
      orders: group.orders.toSorted((a, b) => Number(b.urgent) - Number(a.urgent) || a.registeredAt - b.registeredAt),
    }))
}

const formatToday = (date: Date) =>
  new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" }).format(date)

const greetingFor = (date: Date) => {
  const hour = date.getHours()
  if (hour < 12) return "좋은 아침이에요"
  if (hour < 18) return "좋은 오후예요"
  return "좋은 저녁이에요"
}

const Metric = ({ label, value }: { label: string; value: number }) => (
  <Box
    sx={{
      flex: 1,
      minWidth: 0,
      px: 1.5,
      py: 1.25,
      borderRadius: "16px",
      bgcolor: "rgba(255,255,255,0.55)",
      border: "1px solid rgba(255,255,255,0.7)",
    }}
  >
    <Typography sx={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.02em", color: "#9B5B6A" }}>
      {label}
    </Typography>
    <Typography
      sx={{
        mt: 0.35,
        fontSize: "1.375rem",
        fontWeight: 800,
        letterSpacing: "-0.04em",
        lineHeight: 1.15,
        color: "#5A3340",
      }}
    >
      {value}
    </Typography>
  </Box>
)

export const HomeMain = () => {
  const { profile } = useAuth()
  const { orders } = useOrders()
  const { records } = useHandovers()
  const { forDate } = useSchedules()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const groups = groupOrders(orders, now)
  const handovers = [...records].toSorted(
    (a, b) => b.date.localeCompare(a.date) || b.registeredAt - a.registeredAt,
  )
  const todaySchedules = forDate(now)
  const waitingCount = groups.reduce((sum, group) => sum + group.orders.length, 0)

  return (
    <>
      <Box
        sx={{
          borderRadius: "24px",
          px: 2.25,
          py: 2.5,
          color: "#5A3340",
          background: "linear-gradient(150deg, #FFD6DF 0%, #FFB7C5 48%, #FFC9D4 100%)",
          boxShadow: "0 14px 32px rgba(232, 145, 165, 0.28)",
          border: "1px solid rgba(255,255,255,0.55)",
        }}
      >
        <Typography
          sx={{ fontSize: "0.8125rem", fontWeight: 700, letterSpacing: "-0.01em", color: "#9B5B6A" }}
        >
          {formatToday(now)}
        </Typography>
        <Typography
          sx={{
            mt: 0.75,
            fontSize: "1.5rem",
            fontWeight: 800,
            letterSpacing: "-0.045em",
            lineHeight: 1.28,
          }}
        >
          {greetingFor(now)}
          {profile ? `, ${profile.name}님` : ""}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Metric label="도착 예정" value={waitingCount} />
          <Metric label="인수인계" value={handovers.length} />
        </Stack>
      </Box>
      {groups.length === 0 ? (
        <ComponentFrame>
          <Typography sx={sectionTitleSx}>도착 예정</Typography>
          <Typography variant="body2" sx={emptyStateSx}>
            도착 예정인 발주가 없습니다
          </Typography>
        </ComponentFrame>
      ) : (
        groups.map((group) => (
          <ComponentFrame key={group.key}>
            <Typography sx={sectionTitleSx}>{group.title}</Typography>
            <List disablePadding>
              {group.orders.map((order, index) => (
                <ListItem
                  key={order.id}
                  disablePadding
                  divider={index < group.orders.length - 1}
                  sx={{ display: "block", py: 1.25 }}
                >
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    {order.urgent ? <Chip size="small" color="error" label="긴급" /> : null}
                    <Typography sx={[recordTitleSx, { flex: 1, minWidth: 0 }]}>
                      {order.name}
                    </Typography>
                    {order.quantity ? (
                      <Typography
                        sx={{
                          flexShrink: 0,
                          fontSize: "0.9375rem",
                          fontWeight: 800,
                          letterSpacing: "-0.03em",
                          color: "primary.dark",
                        }}
                      >
                        {order.quantity}
                      </Typography>
                    ) : null}
                  </Stack>
                </ListItem>
              ))}
            </List>
          </ComponentFrame>
        ))
      )}
      <ComponentFrame>
        <Typography sx={sectionTitleSx}>인수인계</Typography>
        {handovers.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            등록된 인수인계가 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {handovers.map((record, index) => (
              <ListItem
                key={record.id}
                disablePadding
                divider={index < handovers.length - 1}
                sx={{ display: "block", py: 1.25 }}
              >
                <Stack spacing={0.65}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Chip size="small" label={record.category} />
                    <Typography sx={[recordTitleSx, { flex: 1, minWidth: 0 }]}>
                      {record.title}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={recordBodySx}>
                    {record.content}
                  </Typography>
                  <Typography variant="caption" sx={recordMetaSx}>
                    {record.recordTime}
                  </Typography>
                </Stack>
              </ListItem>
            ))}
          </List>
        )}
      </ComponentFrame>
      <ComponentFrame>
        <Typography sx={sectionTitleSx}>오늘 일정</Typography>
        {todaySchedules.length === 0 ? (
          <Typography variant="body2" sx={emptyStateSx}>
            오늘 등록된 일정이 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {todaySchedules.map((record, index) => (
              <ListItem
                key={record.id}
                disablePadding
                divider={index < todaySchedules.length - 1}
                sx={{ display: "block", py: 1.25 }}
              >
                <Stack spacing={0.45}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Chip size="small" label={record.allDay ? "종일" : record.time || "시간 미정"} />
                    <Typography sx={[recordTitleSx, { flex: 1, minWidth: 0 }]}>
                      {record.title}
                    </Typography>
                  </Stack>
                  <Typography variant="caption" sx={recordMetaSx}>
                    {record.author}
                    {record.content ? ` · ${record.content}` : ""}
                  </Typography>
                </Stack>
              </ListItem>
            ))}
          </List>
        )}
      </ComponentFrame>
    </>
  )
}
