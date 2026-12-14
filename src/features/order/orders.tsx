import { createContext, useContext, useState, type ReactNode } from "react"
import type { OrderPeriod, OrderStatus } from "@/components/order/OrderRecord"

export type PharmacyOrder = {
  id: number
  name: string
  quantity: string
  period: OrderPeriod
  urgent: boolean
  status: OrderStatus
  who: string
  recordTime: string
  registeredAt: number
}

type RegisterOrderInput = {
  name: string
  quantity: string
  period: OrderPeriod
  urgent: boolean
  recordTime: string
  registeredAt: number
}

type OrdersContextValue = {
  orders: PharmacyOrder[]
  registerOrder: (input: RegisterOrderInput) => void
  deleteOrder: (id: number) => void
  toggleOrderStatus: (id: number) => void
}

const OrdersContext = createContext<OrdersContextValue | null>(null)

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<PharmacyOrder[]>([])

  const registerOrder = (input: RegisterOrderInput) => {
    setOrders((current) => [
      ...current,
      {
        ...input,
        id: Date.now(),
        status: "waiting",
        who: "담당자",
      },
    ])
  }

  const deleteOrder = (id: number) => {
    setOrders((current) => current.filter((order) => order.id !== id))
  }

  const toggleOrderStatus = (id: number) => {
    setOrders((current) =>
      current.map((order) =>
        order.id === id
          ? { ...order, status: order.status === "done" ? "waiting" : "done" }
          : order,
      ),
    )
  }

  return (
    <OrdersContext.Provider value={{ orders, registerOrder, deleteOrder, toggleOrderStatus }}>
      {children}
    </OrdersContext.Provider>
  )
}

export const useOrders = () => {
  const value = useContext(OrdersContext)
  if (!value) throw new Error("OrdersProvider가 필요합니다.")
  return value
}
