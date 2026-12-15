import { useEffect, useState } from "react"
import { Chip, List, ListItem, Stack, Typography } from "@mui/material"
import { ComponentFrame } from "@/components/ComponentFrame"
import { registeredThroughYesterday, useHandovers } from "@/features/handover/handovers"
import { orderArrival } from "@/features/order/arrival"
import { useOrders, type PharmacyOrder } from "@/features/order/orders"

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

export const HomeMain = () => {
  const { orders } = useOrders()
  const { records } = useHandovers()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const groups = groupOrders(orders, now)
  const handovers = records.filter((record) => registeredThroughYesterday(record.registeredAt, now))

  return (
    <>
      {groups.length === 0 ? (
        <ComponentFrame>
          <Typography>발주 도착</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
            도착 예정인 발주가 없습니다
          </Typography>
        </ComponentFrame>
      ) : (
        groups.map((group) => (
          <ComponentFrame key={group.key}>
            <Typography>{group.title}</Typography>
            <List disablePadding>
              {group.orders.map((order, index) => (
                <ListItem
                  key={order.id}
                  disablePadding
                  divider={index < group.orders.length - 1}
                  sx={{ display: "block", py: 1 }}
                >
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    {order.urgent ? <Chip size="small" color="error" label="긴급" /> : null}
                    <Typography sx={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>
                      {order.name}
                    </Typography>
                    {order.quantity ? (
                      <Typography sx={{ flexShrink: 0 }}>{order.quantity}</Typography>
                    ) : null}
                  </Stack>
                </ListItem>
              ))}
            </List>
          </ComponentFrame>
        ))
      )}
      <ComponentFrame>
        <Typography>인수인계</Typography>
        {handovers.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
            어제까지 등록된 인수인계가 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {handovers.map((record, index) => (
              <ListItem
                key={record.id}
                disablePadding
                divider={index < handovers.length - 1}
                sx={{ display: "block", py: 1 }}
              >
                <Stack spacing={0.5}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Chip size="small" label={record.category} />
                    <Typography sx={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>
                      {record.title}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
                    {record.content}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {record.recordTime}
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
