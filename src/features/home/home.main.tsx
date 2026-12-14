import { useEffect, useState } from "react"
import { Chip, List, ListItem, Stack, Typography } from "@mui/material"
import { ComponentFrame } from "@/components/ComponentFrame"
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
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const groups = groupOrders(orders, now)

  if (groups.length === 0) {
    return (
      <ComponentFrame>
        <Typography>발주 도착</Typography>
        <Typography variant="body2" color="text.secondary">
          도착 예정인 발주가 없습니다.
        </Typography>
      </ComponentFrame>
    )
  }

  return (
    <>
      {groups.map((group) => (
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
      ))}
    </>
  )
}
