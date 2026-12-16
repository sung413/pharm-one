import { useState } from "react"
import SearchIcon from "@mui/icons-material/Search"
import { Button, Drawer, Fab, List, ListItem, ListItemButton, ListItemText, Stack, TextField, Typography } from "@mui/material"
import { useScrollActivity } from "@/components/scroll-activity"
import { useLocations } from "@/features/location/locations"
import { useSoldouts } from "@/features/soldout/soldouts"
import { useTodos } from "@/features/todo/todos"

const MENU_HEIGHT = 62
const FAB_GAP = 16

const sheetPaperSx = {
  width: "100%",
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
  overflow: "hidden",
}

type SearchPanel = "location" | "soldout" | "todo"

const SheetHandle = () => (
  <Stack
    sx={{
      width: 36,
      height: 4,
      borderRadius: 999,
      bgcolor: "#EAD6DB",
      alignSelf: "center",
      flexShrink: 0,
    }}
  />
)

const TodoQuickPanel = () => {
  const { templates, completeNext, undoLast, resetTemplate } = useTodos()
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const selected = templates.find((template) => template.id === selectedId) ?? null

  if (!selected) {
    return (
      <>
        <Typography sx={{ fontWeight: 700, flexShrink: 0 }}>TODO</Typography>
        {templates.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
            등록된 TODO 템플릿이 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {templates.map((template) => {
              const doneCount = template.items.filter((item) => item.done).length

              return (
                <ListItemButton key={template.id} onClick={() => setSelectedId(template.id)} sx={{ px: 1, borderRadius: 2 }}>
                  <ListItemText primary={template.title || "이름 없음"} secondary={`${doneCount}/${template.items.length}`} />
                </ListItemButton>
              )
            })}
          </List>
        )}
      </>
    )
  }

  const doneCount = selected.items.filter((item) => item.done).length
  const nextIndex = selected.items.findIndex((item) => !item.done)
  const lastDoneIndex = selected.items.findLastIndex((item) => item.done)

  return (
    <>
      <Typography sx={{ fontWeight: 700, flexShrink: 0 }}>{selected.title || "TODO"}</Typography>
      {selected.items.length > 0 ? (
        <Typography variant="body2" color="text.secondary">
          {doneCount}/{selected.items.length} 완료
        </Typography>
      ) : null}
      <Stack direction="row" spacing={1}>
        <Button onClick={() => resetTemplate(selected.id)}>다시 시작</Button>
        <Button onClick={() => setSelectedId(null)}>템플릿 목록</Button>
      </Stack>
      {selected.items.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
          등록된 TODO가 없습니다
        </Typography>
      ) : (
        <List disablePadding>
          {selected.items.map((item, index) => {
            const isNext = index === nextIndex
            const isLastDone = index === lastDoneIndex

            return (
              <ListItem
                key={item.id}
                disablePadding
                divider={index < selected.items.length - 1}
                sx={{ display: "block", py: 1, bgcolor: isNext ? "action.selected" : "transparent" }}
              >
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <Typography sx={{ width: 28, flexShrink: 0 }}>{index + 1}</Typography>
                  <Typography
                    sx={{
                      flex: 1,
                      minWidth: 0,
                      overflowWrap: "anywhere",
                      textDecoration: item.done ? "line-through" : "none",
                      color: item.done ? "text.disabled" : "text.primary",
                    }}
                  >
                    {item.text}
                  </Typography>
                  {isNext ? (
                    <Button sx={{ flexShrink: 0 }} onClick={() => completeNext(selected.id)}>
                      완료
                    </Button>
                  ) : null}
                  {isLastDone ? (
                    <Button sx={{ flexShrink: 0 }} onClick={() => undoLast(selected.id)}>
                      되돌리기
                    </Button>
                  ) : null}
                </Stack>
              </ListItem>
            )
          })}
        </List>
      )}
      {selected.items.length > 0 && nextIndex < 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
          모두 처리했습니다.
        </Typography>
      ) : null}
    </>
  )
}

export const QuickActions = () => {
  const { hidden } = useScrollActivity()
  const { records: locations } = useLocations()
  const { records: soldouts } = useSoldouts()
  const [menuOpen, setMenuOpen] = useState(false)
  const [panel, setPanel] = useState<SearchPanel | null>(null)
  const [query, setQuery] = useState("")
  const [todoKey, setTodoKey] = useState(0)

  const keyword = query.trim().toLowerCase()
  const locationMatches = keyword
    ? locations.filter((record) => record.name.toLowerCase().includes(keyword))
    : []
  const soldoutMatches = keyword
    ? soldouts.filter((record) => {
        const drugMatched = record.drugName.toLowerCase().includes(keyword)
        const wholesalerMatched = record.wholesalers.some((name) => name.toLowerCase().includes(keyword))
        return drugMatched || wholesalerMatched
      })
    : []

  const openPanel = (next: SearchPanel) => {
    setMenuOpen(false)
    setQuery("")
    setPanel(next)
  }

  return (
    <>
      <Fab
        color="primary"
        aria-label="빠른 기능"
        onClick={() => setMenuOpen(true)}
        sx={{
          position: "absolute",
          right: 16,
          bottom: `calc(${MENU_HEIGHT + FAB_GAP}px + env(safe-area-inset-bottom))`,
          zIndex: 2,
          color: "primary.contrastText",
          opacity: hidden ? 0 : 1,
          transform: hidden ? "translateY(12px)" : "none",
          pointerEvents: hidden ? "none" : "auto",
          transition: "opacity 160ms ease, transform 160ms ease",
          "&:hover": {
            bgcolor: "primary.dark",
            color: "#fff",
          },
        }}
      >
        <SearchIcon />
      </Fab>

      <Drawer
        anchor="bottom"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              ...sheetPaperSx,
              maxHeight: "70svh",
              overflowY: "auto",
            },
          },
        }}
      >
        <Stack spacing={1} sx={{ px: 2, pt: 1.5, pb: 2 }}>
          <SheetHandle />
          <Typography sx={{ fontWeight: 700 }}>빠른 기능</Typography>
          <List disablePadding>
            <ListItemButton onClick={() => openPanel("location")} sx={{ px: 1, borderRadius: 2 }}>
              <ListItemText
                primary="약 위치 찾기"
                secondary="약 이름을 입력하면 좌표가 바로 나옵니다."
              />
            </ListItemButton>
            <ListItemButton onClick={() => openPanel("soldout")} sx={{ px: 1, borderRadius: 2 }}>
              <ListItemText
                primary="품절약 검색"
                secondary="약 이름을 입력하면 품절 상태가 바로 나옵니다."
              />
            </ListItemButton>
            <ListItemButton
              onClick={() => {
                setTodoKey((key) => key + 1)
                openPanel("todo")
              }}
              sx={{ px: 1, borderRadius: 2 }}
            >
              <ListItemText
                primary="TODO"
                secondary="만든 템플릿을 골라 할 일을 차례로 완료합니다."
              />
            </ListItemButton>
          </List>
        </Stack>
      </Drawer>

      <Drawer
        anchor="bottom"
        open={panel !== null}
        onClose={() => setPanel(null)}
        slotProps={{
          paper: {
            sx: {
              ...sheetPaperSx,
              maxHeight: "70svh",
              overflowY: "auto",
            },
          },
        }}
      >
        <Stack spacing={1} sx={{ px: 2, pt: 1.5, pb: 2, minHeight: 0 }}>
          <SheetHandle />
          {panel === "todo" ? (
            <TodoQuickPanel key={todoKey} />
          ) : (
            <>
          <Typography sx={{ fontWeight: 700, flexShrink: 0 }}>
            {panel === "soldout" ? "품절약 검색" : "약 위치 찾기"}
          </Typography>
          <TextField
            autoFocus
            size="small"
            placeholder={panel === "soldout" ? "품절약 또는 도매상" : "약 이름"}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Stack spacing={1} sx={{ minHeight: 0, overflowY: "auto" }}>
            {panel === "soldout" ? (
              keyword === "" ? (
                <Typography variant="body2" color="text.secondary">
                  약 이름을 입력하면 품절 상태가 나옵니다.
                </Typography>
              ) : soldoutMatches.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
                  검색된 품절약이 없습니다
                </Typography>
              ) : (
                soldoutMatches.map((record) => (
                  <Stack key={record.id} spacing={0.25} sx={{ py: 1 }}>
                    <Typography sx={{ overflowWrap: "anywhere" }}>{record.drugName}</Typography>
                    <Typography sx={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2 }}>
                      {record.status}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {record.wholesalers.join(", ")}
                    </Typography>
                    {record.notice ? (
                      <Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
                        {record.notice}
                      </Typography>
                    ) : null}
                  </Stack>
                ))
              )
            ) : keyword === "" ? (
              <Typography variant="body2" color="text.secondary">
                약 이름을 입력하면 좌표가 나옵니다.
              </Typography>
            ) : locationMatches.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
                검색된 약 위치가 없습니다
              </Typography>
            ) : (
              locationMatches.map((record) => (
                <Stack key={record.id} spacing={0.25} sx={{ py: 1 }}>
                  <Typography sx={{ overflowWrap: "anywhere" }}>{record.name}</Typography>
                  <Typography sx={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>
                    {record.location}
                  </Typography>
                </Stack>
              ))
            )}
          </Stack>
            </>
          )}
        </Stack>
      </Drawer>
    </>
  )
}
