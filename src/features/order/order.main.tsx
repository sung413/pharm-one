import { useEffect, useRef, useState, type ChangeEvent } from "react"
import EditOutlinedIcon from "@mui/icons-material/EditOutlined"
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined"
import { Box, Checkbox, Chip, FormControlLabel, List, ListItem, Menu, MenuItem, Radio, RadioGroup, Select, Snackbar, Stack, TextField, Typography } from "@mui/material"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { DefaultButton } from "@/components/DefaultButton"
import { EasyOrderRecord } from "@/components/order/EasyOrderRecord"
import { OrderRecord, type OrderPeriod } from "@/components/order/OrderRecord"
import { recognizeMemo } from "@/features/order/memo-ocr"
import { useOrders, type PharmacyOrder } from "@/features/order/orders"

type EasyOrderItem = {
  id: number
  recordTime: string
  who: string
  summary: string
}

const orderFilterLabelSx = {
  ml: 0,
  width: "fit-content",
  px: 1,
  py: 0.25,
  borderRadius: 1,
  "& .MuiFormControlLabel-label": {
    fontSize: "0.8125rem",
  },
  "&:has(.Mui-checked)": {
    bgcolor: "action.selected",
  },
}

const orderPeriodOf = (order: PharmacyOrder) => {
  if (order.period === "morning" || order.period === "afternoon") return order.period
  return new Date(order.registeredAt).getHours() < 12 ? "morning" : "afternoon"
}

const formatClockTime = (date: Date) => {
  const hours = String(date.getHours()).padStart(2, "0")
  const minutes = String(date.getMinutes()).padStart(2, "0")
  return `${hours}:${minutes}`
}

const formatKoreanTime = (date: Date) => {
  const time = new Intl.DateTimeFormat("ko-KR", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date)

  return `${time}`
}

export const OrderMain = () => {
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const libraryInputRef = useRef<HTMLInputElement>(null)
  const [now, setNow] = useState(() => new Date())
  const [historyOpen, setHistoryOpen] = useState(false)
  const [orderOpen, setOrderOpen] = useState(false)
  const [sourceMenu, setSourceMenu] = useState<HTMLElement | null>(null)
  const [reading, setReading] = useState(false)
  const [memoMessage, setMemoMessage] = useState("")
  const [memoError, setMemoError] = useState(false)
  const [memoErrorKey, setMemoErrorKey] = useState(0)
  const [summary, setSummary] = useState("")
  const [records, setRecords] = useState<EasyOrderItem[]>([])
  const [drugName, setDrugName] = useState("")
  const [quantity, setQuantity] = useState("")
  const [orderPeriod, setOrderPeriod] = useState<OrderPeriod>("auto")
  const [urgent, setUrgent] = useState(false)
  const { orders, registerOrder, deleteOrder, toggleOrderStatus } = useOrders()
  const [orderFilter, setOrderFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  const handleRecord = () => {
    const content = summary.trim()
    if (!content) return

    setRecords((prev) => [
      ...prev,
      {
        id: Date.now(),
        recordTime: formatKoreanTime(now),
        who: "담당자",
        summary: content,
      },
    ])
    setSummary("")
    setHistoryOpen(false)
  }

  const handleDelete = (id: number) => {
    setRecords((prev) => prev.filter((record) => record.id !== id))
  }

  const showMemoError = () => {
    setMemoMessage("")
    setMemoErrorKey((key) => key + 1)
    setMemoError(true)
  }

  const readMemo = async (file: File) => {
    setReading(true)
    setMemoMessage("글씨를 읽고 있습니다")
    try {
      const recognized = await recognizeMemo(file, setMemoMessage)
      const first = recognized[0]
      if (!first) {
        showMemoError()
        return
      }
      setDrugName(first.name)
      setQuantity(first.quantity)
      setMemoMessage(recognized.length > 1 ? "첫 번째 항목을 입력했습니다" : "")
      setOrderOpen(true)
    } catch {
      showMemoError()
    } finally {
      setReading(false)
    }
  }

  const chooseMemoImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (file) void readMemo(file)
  }

  const handleRegisterOrder = () => {
    const name = drugName.trim()
    if (!name) return

    registerOrder({
      name,
      quantity: quantity.trim(),
      period: orderPeriod,
      urgent,
      recordTime: formatClockTime(now),
      registeredAt: now.getTime(),
    })
    setDrugName("")
    setQuantity("")
    setUrgent(false)
    setOrderOpen(false)
  }

  const visibleOrders = orders
    .filter((order) => {
      const matchesPeriod = orderFilter === "all" || orderPeriodOf(order) === orderFilter
      const matchesStatus = statusFilter === "all" || order.status === statusFilter
      return matchesPeriod && matchesStatus
    })
    .toSorted((a, b) => Number(b.urgent) - Number(a.urgent))

  return (
    <>
      <ComponentFrame>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "stretch" }}>
          <Stack spacing={1} sx={{ flex: 1, minWidth: 0 }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2,
                  bgcolor: "primary.light",
                  color: "primary.main",
                }}
              >
                <EditOutlinedIcon fontSize="small" />
              </Box>
              <Stack spacing={0.25} sx={{ minWidth: 0 }}>
                <Typography variant="body2" color="text.secondary">
                  AI 메모 인식
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: "1.125rem", lineHeight: 1.3 }}>
                  손글씨 메모 등록
                </Typography>
              </Stack>
            </Stack>
            <Typography>
              {memoMessage || "사진을 촬영하거나 가져오면 약품명과 수량을 자동으로 입력해요."}
            </Typography>
          </Stack>
          <Box sx={{ display: "flex", flexShrink: 0, "& .MuiButton-root": { height: "100%", minWidth: 72, px: 0 } }}>
            <DefaultButton
              aria-label="메모 사진 선택"
              onClick={(event) => {
                if (reading) return
                setSourceMenu(event.currentTarget)
              }}
            >
              <PhotoCameraOutlinedIcon sx={{ fontSize: 40 }} />
            </DefaultButton>
            <Menu
              anchorEl={sourceMenu}
              open={sourceMenu !== null}
              onClose={() => setSourceMenu(null)}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem
                onClick={() => {
                  setSourceMenu(null)
                  cameraInputRef.current?.click()
                }}
              >
                사진 촬영
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setSourceMenu(null)
                  libraryInputRef.current?.click()
                }}
              >
                사진 가져오기
              </MenuItem>
            </Menu>
          </Box>
        </Stack>
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={chooseMemoImage}
        />
        <input
          ref={libraryInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={chooseMemoImage}
        />
      </ComponentFrame>
      <Snackbar
        key={memoErrorKey}
        open={memoError}
        autoHideDuration={4000}
        onClose={() => setMemoError(false)}
        message="글씨를 읽지 못했습니다"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={{ "&.MuiSnackbar-root": { bottom: "80px" } }}
      />
    
      <ComponentFrame >
        <Typography variant="button">간편 발주 히스토리</Typography>
        <DefaultButton onClick={() => setHistoryOpen(true)}>기록</DefaultButton>
        <BottomModal
          open={historyOpen}
          onClose={() => setHistoryOpen(false)}
          actions={<DefaultButton onClick={handleRecord}>기록</DefaultButton>}
        >
          <Stack spacing={1}>
            <Typography>간편 발주 기록</Typography>
            <Chip label={formatKoreanTime(now)} sx={{ alignSelf: "flex-start" }} />
            <TextField
              size="small"
              placeholder="발주 내역 요약 (예: 바로팜/인천 약품 오전분 주문 완료)"
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
            />
          </Stack>
        </BottomModal>
        <List disablePadding>
          {records.map((record, index) => (
            <ListItem
              key={record.id}
              disablePadding
              divider={index < records.length - 1}
              sx={{ display: "block" }}
            >
              <EasyOrderRecord
                recordTime={record.recordTime}
                who={record.who}
                summary={record.summary}
                onDelete={() => handleDelete(record.id)}
              />
            </ListItem>
          ))}
        </List>
      </ComponentFrame>

      <ComponentFrame>
        <DefaultButton onClick={() => setOrderOpen(true)}>직접 발주 등록</DefaultButton>
        <BottomModal
          open={orderOpen}
          onClose={() => setOrderOpen(false)}
          actions={<DefaultButton onClick={handleRegisterOrder}>등록</DefaultButton>}
        >
          <Stack spacing={1}>
            <Typography>직접 발주 등록</Typography>
            <Typography variant="body2" color="text.secondary">
              4일 경과 완료 내역 자동 정리
            </Typography>
            <TextField
              size="small"
              placeholder="약품명·수량 (예: 타이레놀 500mg)"
              value={drugName}
              onChange={(event) => setDrugName(event.target.value)}
            />
            <TextField
              size="small"
              placeholder="수량 (예: 5통)"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
            />
            <Select
              size="small"
              value={orderPeriod}
              onChange={(event) => setOrderPeriod(event.target.value as OrderPeriod)}
            >
              <MenuItem value="auto">자동</MenuItem>
              <MenuItem value="morning">오전 발주</MenuItem>
              <MenuItem value="afternoon">오후 발주</MenuItem>
            </Select>
            <FormControlLabel
              control={<Checkbox checked={urgent} onChange={(event) => setUrgent(event.target.checked)} />}
              label="긴급"
            />
          </Stack>
        </BottomModal>

        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
        <RadioGroup
          row
          name="order-period"
          value={orderFilter}
          onChange={(event) => setOrderFilter(event.target.value)}
        >
          <FormControlLabel value="all" control={<Radio sx={{ display: "none" }} />} label="전체" sx={orderFilterLabelSx} />
          <FormControlLabel value="morning" control={<Radio sx={{ display: "none" }} />} label="오전 발주" sx={orderFilterLabelSx} />
          <FormControlLabel value="afternoon" control={<Radio sx={{ display: "none" }} />} label="오후 발주" sx={orderFilterLabelSx} />
        </RadioGroup>
        <RadioGroup
          row
          name="order-status"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          sx={{ gap: 1 }}
        >
          <FormControlLabel value="all" control={<Radio sx={{ display: "none" }} />} label="모두" sx={orderFilterLabelSx} />
          <FormControlLabel value="waiting" control={<Radio sx={{ display: "none" }} />} label="발주대기" sx={orderFilterLabelSx} />
          <FormControlLabel value="done" control={<Radio sx={{ display: "none" }} />} label="완료" sx={orderFilterLabelSx} />
        </RadioGroup>
      </Stack>

      {visibleOrders.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
          등록된 발주가 없습니다
        </Typography>
      ) : null}
      <List disablePadding>
        {visibleOrders.map((order, index) => (
          <ListItem
            key={order.id}
            disablePadding
            divider={index < visibleOrders.length - 1}
            sx={{ display: "block" }}
          >
            <OrderRecord
              name={order.name}
              quantity={order.quantity}
              period={order.period}
              urgent={order.urgent}
              status={order.status}
              who={order.who}
              recordTime={order.recordTime}
              registeredHour={new Date(order.registeredAt).getHours()}
              onDelete={() => deleteOrder(order.id)}
              onToggleStatus={() => toggleOrderStatus(order.id)}
            />
          </ListItem>
        ))}
      </List>
      </ComponentFrame>
    </>
  )
}
