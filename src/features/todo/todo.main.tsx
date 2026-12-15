import { useState } from "react"
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward"
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import { Button, Chip, IconButton, List, ListItem, Stack, TextField, Typography } from "@mui/material"
import { usePageAction } from "@/components/Body"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { DefaultButton } from "@/components/DefaultButton"

type TodoItem = {
  id: number
  text: string
  done: boolean
}

type TodoTemplate = {
  id: number
  title: string
  items: TodoItem[]
}

type Screen = "list" | "edit" | "use"

const createId = () => Date.now() + Math.floor(Math.random() * 1000)

const resetProgress = (template: TodoTemplate): TodoTemplate => ({
  ...template,
  items: template.items.map((item) => ({ ...item, done: false })),
})

export const TodoMain = () => {
  const [templates, setTemplates] = useState<TodoTemplate[]>([])
  const [screen, setScreen] = useState<Screen>("list")
  const [activeId, setActiveId] = useState<number | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [titleError, setTitleError] = useState("")
  const [draftItems, setDraftItems] = useState<TodoItem[]>([])
  const [draftTask, setDraftTask] = useState("")
  const [itemsError, setItemsError] = useState("")
  const [task, setTask] = useState("")

  const active = templates.find((template) => template.id === activeId) ?? null

  const showList = () => {
    setActiveId(null)
    setScreen("list")
  }

  const switcher = (
    <ComponentFrame>
      <Typography>템플릿</Typography>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
        {templates.map((template) => {
          const selected = template.id === activeId

          return (
            <Chip
              key={template.id}
              label={template.title || "이름 없음"}
              clickable
              color={selected ? "primary" : "default"}
              variant={selected ? "filled" : "outlined"}
              onClick={() => openTemplate(template, screen === "list" ? "use" : screen)}
            />
          )
        })}
        <Button onClick={showList}>새 템플릿</Button>
      </Stack>
    </ComponentFrame>
  )

  const openTemplate = (template: TodoTemplate, nextScreen: Screen) => {
    setActiveId(template.id)
    setTask("")
    setScreen(nextScreen)
  }

  const updateActive = (next: TodoTemplate) => {
    setTemplates((current) => current.map((template) => (template.id === next.id ? next : template)))
  }

  const addDraftItem = () => {
    const text = draftTask.trim()
    if (!text) return

    setDraftItems((current) => [...current, { id: createId(), text, done: false }])
    setDraftTask("")
    setItemsError("")
  }

  const updateDraftItem = (itemId: number, text: string) => {
    setDraftItems((current) => current.map((item) => (item.id === itemId ? { ...item, text } : item)))
  }

  const removeDraftItem = (itemId: number) => {
    setDraftItems((current) => current.filter((item) => item.id !== itemId))
  }

  const moveDraftItem = (index: number, direction: -1 | 1) => {
    setDraftItems((current) => {
      const nextIndex = index + direction
      if (nextIndex < 0 || nextIndex >= current.length) return current

      const items = [...current]
      const [item] = items.splice(index, 1)
      items.splice(nextIndex, 0, item)
      return items
    })
  }

  const createTemplate = () => {
    const nextTitle = title.trim()
    const pending = draftTask.trim()
    const items = pending
      ? [...draftItems, { id: createId(), text: pending, done: false }]
      : draftItems.filter((item) => item.text.trim() !== "")

    if (!nextTitle || items.length === 0) {
      setTitleError(nextTitle ? "" : "템플릿 이름을 입력해 주세요.")
      setItemsError(items.length === 0 ? "할 일을 하나 이상 등록해 주세요." : "")
      return
    }

    const template: TodoTemplate = {
      id: createId(),
      title: nextTitle,
      items: items.map((item) => ({ ...item, text: item.text.trim(), done: false })),
    }
    setTemplates((current) => [...current, template])
    setTitle("")
    setTitleError("")
    setDraftItems([])
    setDraftTask("")
    setItemsError("")
    setCreateOpen(false)
  }

  const deleteTemplate = (id: number) => {
    setTemplates((current) => current.filter((template) => template.id !== id))
    if (activeId === id) {
      setActiveId(null)
      setScreen("list")
    }
  }

  const addTask = () => {
    if (!active) return
    const text = task.trim()
    if (!text) return

    updateActive({
      ...active,
      items: [...active.items, { id: createId(), text, done: false }],
    })
    setTask("")
  }

  const updateTask = (itemId: number, text: string) => {
    if (!active) return
    updateActive({
      ...active,
      items: active.items.map((item) => (item.id === itemId ? { ...item, text } : item)),
    })
  }

  const removeTask = (itemId: number) => {
    if (!active) return
    updateActive(resetProgress({
      ...active,
      items: active.items.filter((item) => item.id !== itemId),
    }))
  }

  const moveTask = (index: number, direction: -1 | 1) => {
    if (!active) return
    const nextIndex = index + direction
    if (nextIndex < 0 || nextIndex >= active.items.length) return

    const items = [...active.items]
    const [item] = items.splice(index, 1)
    items.splice(nextIndex, 0, item)
    updateActive(resetProgress({ ...active, items }))
  }

  const completeNext = () => {
    if (!active) return
    const index = active.items.findIndex((item) => !item.done)
    if (index < 0) return

    updateActive({
      ...active,
      items: active.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, done: true } : item,
      ),
    })
  }

  const undoLast = () => {
    if (!active) return
    const index = active.items.findLastIndex((item) => item.done)
    if (index < 0) return

    updateActive({
      ...active,
      items: active.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, done: false } : item,
      ),
    })
  }

  const pageAction = usePageAction(
    !active || screen === "list" ? (
      <DefaultButton onClick={() => setCreateOpen(true)}>만들기</DefaultButton>
    ) : null,
  )

  if (!active || screen === "list") {
    return (
      <>
        {pageAction}
        <BottomModal
            open={createOpen}
            onClose={() => setCreateOpen(false)}
            actions={<DefaultButton onClick={createTemplate}>만들기</DefaultButton>}
          >
            <Stack spacing={1}>
              <Typography>TODO 템플릿 이름</Typography>
              <TextField
                size="small"
                placeholder="템플릿 이름 (예: 출근시 할 일)"
                value={title}
                error={titleError !== ""}
                helperText={titleError}
                onChange={(event) => {
                  setTitle(event.target.value)
                  setTitleError("")
                }}
              />
              <Typography>TODO</Typography>
              {draftItems.map((item, index) => (
                <Stack key={item.id} direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <Typography sx={{ width: 24, flexShrink: 0 }}>{index + 1}</Typography>
                  <TextField
                    size="small"
                    value={item.text}
                    onChange={(event) => updateDraftItem(item.id, event.target.value)}
                    sx={{ flex: 1 }}
                  />
                  <IconButton
                    size="small"
                    aria-label="위로"
                    disabled={index === 0}
                    onClick={() => moveDraftItem(index, -1)}
                  >
                    <ArrowUpwardIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    aria-label="아래로"
                    disabled={index === draftItems.length - 1}
                    onClick={() => moveDraftItem(index, 1)}
                  >
                    <ArrowDownwardIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" aria-label="삭제" onClick={() => removeDraftItem(item.id)}>
                    <DeleteOutlinedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ))}
              <Stack direction="row" spacing={1}>
                <TextField
                  size="small"
                  placeholder="TODO (예: 문 열기)"
                  value={draftTask}
                  error={itemsError !== ""}
                  helperText={itemsError}
                  onChange={(event) => {
                    setDraftTask(event.target.value)
                    setItemsError("")
                  }}
                  sx={{ flex: 1 }}
                />
                <DefaultButton onClick={addDraftItem}>추가</DefaultButton>
              </Stack>
            </Stack>
        </BottomModal>

        <ComponentFrame>
          {templates.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
              등록된 TODO 템플릿이 없습니다
            </Typography>
          ) : (
            <List disablePadding>
              {templates.map((template, index) => {
                const doneCount = template.items.filter((item) => item.done).length

                return (
                  <ListItem
                    key={template.id}
                    disablePadding
                    divider={index < templates.length - 1}
                    sx={{ display: "block", py: 1 }}
                  >
                    <Stack spacing={1}>
                      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                        <Typography sx={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>
                          {template.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ flexShrink: 0 }}>
                          {doneCount}/{template.items.length}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={1}>
                        <Button onClick={() => openTemplate(template, "use")}>사용</Button>
                        <Button onClick={() => openTemplate(template, "edit")}>편집</Button>
                        <Button onClick={() => deleteTemplate(template.id)}>삭제</Button>
                      </Stack>
                    </Stack>
                  </ListItem>
                )
              })}
            </List>
          )}
        </ComponentFrame>
      </>
    )
  }

  if (screen === "edit") {
    return (
      <>
        {switcher}
        <ComponentFrame>
          <Typography>템플릿 편집</Typography>
          <TextField
            size="small"
            placeholder="템플릿 이름"
            value={active.title}
            onChange={(event) => updateActive({ ...active, title: event.target.value })}
          />
          <Stack direction="row" spacing={1}>
            <Button onClick={() => setScreen("use")}>사용</Button>
            <Button onClick={showList}>템플릿 목록</Button>
          </Stack>
        </ComponentFrame>

        <ComponentFrame>
          <Typography>TODO 순서</Typography>
          {active.items.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
              등록된 TODO가 없습니다
            </Typography>
          ) : (
            <Stack spacing={1}>
              {active.items.map((item, index) => (
                <Stack key={item.id} direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <Typography sx={{ width: 24, flexShrink: 0 }}>{index + 1}</Typography>
                  <TextField
                    size="small"
                    value={item.text}
                    onChange={(event) => updateTask(item.id, event.target.value)}
                    sx={{ flex: 1 }}
                  />
                  <IconButton
                    size="small"
                    aria-label="위로"
                    disabled={index === 0}
                    onClick={() => moveTask(index, -1)}
                  >
                    <ArrowUpwardIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    aria-label="아래로"
                    disabled={index === active.items.length - 1}
                    onClick={() => moveTask(index, 1)}
                  >
                    <ArrowDownwardIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" aria-label="삭제" onClick={() => removeTask(item.id)}>
                    <DeleteOutlinedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          )}
          <Stack direction="row" spacing={1}>
            <TextField
              size="small"
              placeholder="TODO (예: 문 열기)"
              value={task}
              onChange={(event) => setTask(event.target.value)}
              sx={{ flex: 1 }}
            />
            <DefaultButton onClick={addTask}>추가</DefaultButton>
          </Stack>
        </ComponentFrame>
      </>
    )
  }

  const doneCount = active.items.filter((item) => item.done).length
  const nextIndex = active.items.findIndex((item) => !item.done)
  const lastDoneIndex = active.items.findLastIndex((item) => item.done)

  return (
    <>
      {switcher}
      <ComponentFrame>
        <Typography>{active.title || "TODO"}</Typography>
        <Typography variant="body2" color="text.secondary">
          위에서부터 차례로 완료하면 해당 줄에 줄이 그어집니다.
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ textAlign: active.items.length === 0 ? "center" : "left" }}
        >
          {active.items.length === 0 ? "등록된 TODO가 없습니다" : `${doneCount}/${active.items.length} 완료`}
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button onClick={() => updateActive(resetProgress(active))}>다시 시작</Button>
          <Button onClick={() => setScreen("edit")}>편집</Button>
          <Button onClick={showList}>템플릿 목록</Button>
        </Stack>
      </ComponentFrame>

      <ComponentFrame>
        {active.items.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
            등록된 TODO가 없습니다
          </Typography>
        ) : (
          <List disablePadding>
            {active.items.map((item, index) => {
              const isNext = index === nextIndex
              const isLastDone = index === lastDoneIndex

              return (
                <ListItem
                  key={item.id}
                  disablePadding
                  divider={index < active.items.length - 1}
                  sx={{ display: "block", py: 1, bgcolor: isNext ? "action.selected" : "transparent" }}
                >
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center", px: 1 }}>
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
                      <Button sx={{ flexShrink: 0 }} onClick={completeNext}>
                        완료
                      </Button>
                    ) : null}
                    {isLastDone ? (
                      <Button sx={{ flexShrink: 0 }} onClick={undoLast}>
                        되돌리기
                      </Button>
                    ) : null}
                  </Stack>
                </ListItem>
              )
            })}
          </List>
        )}
        {active.items.length > 0 && nextIndex < 0 ? (
          <Typography variant="body2" color="text.secondary">
            모두 처리했습니다.
          </Typography>
        ) : null}
      </ComponentFrame>
    </>
  )
}
