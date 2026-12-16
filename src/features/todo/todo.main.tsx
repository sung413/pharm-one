import { useState, type KeyboardEvent } from "react"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import RadioButtonUncheckedOutlinedIcon from "@mui/icons-material/RadioButtonUncheckedOutlined"
import { Button, IconButton, List, ListItem, ListItemButton, Stack, TextField, Typography } from "@mui/material"
import { usePageCompose } from "@/components/Body"
import { BottomModal } from "@/components/BottomModal"
import { ComponentFrame } from "@/components/ComponentFrame"
import { ComposeFab } from "@/components/ComposeFab"
import { DefaultButton } from "@/components/DefaultButton"
import { useTodos, type TodoItem, type TodoTemplate } from "@/features/todo/todos"

type Editor =
  | { mode: "create" }
  | { mode: "edit"; template: TodoTemplate }
  | null

const createId = () => Date.now() + Math.floor(Math.random() * 1000)

export const TodoMain = () => {
  const { templates, addTemplate, updateTemplate, deleteTemplate, resetTemplate } = useTodos()
  const [activeId, setActiveId] = useState<number | null>(null)
  const [editor, setEditor] = useState<Editor>(null)
  const [title, setTitle] = useState("")
  const [draftItems, setDraftItems] = useState<TodoItem[]>([])
  const [draftTask, setDraftTask] = useState("")
  const [titleError, setTitleError] = useState("")
  const [itemsError, setItemsError] = useState("")

  const active = templates.find((template) => template.id === activeId) ?? null

  const openCreate = () => {
    setTitle("")
    setDraftItems([])
    setDraftTask("")
    setTitleError("")
    setItemsError("")
    setEditor({ mode: "create" })
  }

  const openEdit = (template: TodoTemplate) => {
    setTitle(template.title)
    setDraftItems(template.items.map((item) => ({ ...item, done: false })))
    setDraftTask("")
    setTitleError("")
    setItemsError("")
    setEditor({ mode: "edit", template })
  }

  const closeEditor = () => setEditor(null)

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

  const onDraftKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return
    event.preventDefault()
    addDraftItem()
  }

  const saveEditor = () => {
    const nextTitle = title.trim()
    const pending = draftTask.trim()
    const items = pending
      ? [...draftItems, { id: createId(), text: pending, done: false }]
      : draftItems.filter((item) => item.text.trim() !== "")

    if (!nextTitle) {
      setTitleError("이름을 입력해 주세요")
      return
    }
    if (items.length === 0) {
      setItemsError("할 일을 하나 이상 등록해 주세요")
      return
    }

    const nextItems = items.map((item) => ({ ...item, text: item.text.trim(), done: false }))

    if (editor?.mode === "create") {
      const id = addTemplate({ title: nextTitle, items: nextItems })
      setActiveId(id)
      closeEditor()
      return
    }

    if (editor?.mode === "edit") {
      updateTemplate({
        ...editor.template,
        title: nextTitle,
        items: nextItems,
      })
      closeEditor()
    }
  }

  const toggleItem = (itemId: number) => {
    if (!active) return
    updateTemplate({
      ...active,
      items: active.items.map((item) => (item.id === itemId ? { ...item, done: !item.done } : item)),
    })
  }

  const compose = usePageCompose(active ? null : <ComposeFab label="만들기" onClick={openCreate} />)

  const editorSheet = (
    <BottomModal
      open={editor !== null}
      onClose={closeEditor}
      actions={<DefaultButton onClick={saveEditor}>{editor?.mode === "create" ? "만들기" : "저장"}</DefaultButton>}
    >
      <Stack spacing={1.25}>
        <Typography sx={{ fontWeight: 800 }}>{editor?.mode === "edit" ? "템플릿 편집" : "템플릿 만들기"}</Typography>
        <TextField
          size="small"
          placeholder="이름 (예: 출근 체크)"
          value={title}
          error={titleError !== ""}
          helperText={titleError}
          onChange={(event) => {
            setTitle(event.target.value)
            setTitleError("")
          }}
        />
        <Typography sx={{ fontWeight: 700 }}>할 일</Typography>
        {draftItems.map((item, index) => (
          <Stack key={item.id} direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography sx={{ width: 24, flexShrink: 0 }}>{index + 1}</Typography>
            <TextField
              size="small"
              value={item.text}
              onChange={(event) => updateDraftItem(item.id, event.target.value)}
              sx={{ flex: 1 }}
            />
            <IconButton size="small" aria-label="삭제" onClick={() => removeDraftItem(item.id)}>
              <DeleteOutlinedIcon fontSize="small" />
            </IconButton>
          </Stack>
        ))}
        <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
          <TextField
            size="small"
            placeholder="할 일 (예: 문 열기)"
            value={draftTask}
            error={itemsError !== ""}
            helperText={itemsError}
            onChange={(event) => {
              setDraftTask(event.target.value)
              setItemsError("")
            }}
            onKeyDown={onDraftKeyDown}
            sx={{ flex: 1 }}
          />
          <DefaultButton onClick={addDraftItem}>추가</DefaultButton>
        </Stack>
        {editor?.mode === "edit" ? (
          <Button
            color="error"
            onClick={() => {
              deleteTemplate(editor.template.id)
              if (activeId === editor.template.id) setActiveId(null)
              closeEditor()
            }}
          >
            템플릿 삭제
          </Button>
        ) : null}
      </Stack>
    </BottomModal>
  )

  if (active) {
    const doneCount = active.items.filter((item) => item.done).length
    const allDone = active.items.length > 0 && doneCount === active.items.length

    return (
      <>
        {compose}
        {editorSheet}
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", px: 0.5 }}>
          <IconButton aria-label="목록으로" onClick={() => setActiveId(null)}>
            <ArrowBackIcon />
          </IconButton>
          <Stack spacing={0.25} sx={{ minWidth: 0, flex: 1 }}>
            <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em", overflowWrap: "anywhere" }}>
              {active.title || "TODO"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {active.items.length === 0 ? "할 일이 없습니다" : `${doneCount}/${active.items.length} 완료`}
            </Typography>
          </Stack>
          <Button size="small" onClick={() => openEdit(active)}>
            편집
          </Button>
        </Stack>

        <ComponentFrame>
          {active.items.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: "center" }}>
              할 일이 없습니다. 편집에서 추가해 주세요.
            </Typography>
          ) : (
            <List disablePadding>
              {active.items.map((item, index) => (
                <ListItem key={item.id} disablePadding divider={index < active.items.length - 1}>
                  <ListItemButton onClick={() => toggleItem(item.id)} sx={{ px: 0.5, py: 1.25, borderRadius: 2, gap: 1.25 }}>
                    {item.done ? (
                      <CheckCircleOutlineOutlinedIcon color="primary" />
                    ) : (
                      <RadioButtonUncheckedOutlinedIcon sx={{ color: "text.disabled" }} />
                    )}
                    <Typography
                      sx={{
                        flex: 1,
                        minWidth: 0,
                        overflowWrap: "anywhere",
                        textDecoration: item.done ? "line-through" : "none",
                        color: item.done ? "text.disabled" : "text.primary",
                        fontWeight: item.done ? 500 : 700,
                      }}
                    >
                      {item.text}
                    </Typography>
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          )}
          {allDone ? (
            <Typography variant="body2" color="primary" sx={{ fontWeight: 700, textAlign: "center", pt: 1 }}>
              모두 끝났어요
            </Typography>
          ) : null}
          <Button fullWidth variant="outlined" onClick={() => resetTemplate(active.id)} sx={{ mt: 0.5 }}>
            다시 시작
          </Button>
        </ComponentFrame>
      </>
    )
  }

  return (
    <>
      {compose}
      {editorSheet}
      <ComponentFrame>
        <Typography>TODO</Typography>
        <Typography variant="body2" color="text.secondary">
          템플릿을 눌러 바로 체크하고, 필요할 때만 편집하세요.
        </Typography>
        {templates.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: "center" }}>
            아직 템플릿이 없습니다. 아래에서 만들어 보세요.
          </Typography>
        ) : (
          <List disablePadding>
            {templates.map((template, index) => {
              const doneCount = template.items.filter((item) => item.done).length
              const total = template.items.length
              const preview = template.items[0]?.text ?? ""

              return (
                <ListItem
                  key={template.id}
                  disablePadding
                  divider={index < templates.length - 1}
                  secondaryAction={
                    <Button size="small" onClick={() => openEdit(template)}>
                      편집
                    </Button>
                  }
                >
                  <ListItemButton
                    onClick={() => setActiveId(template.id)}
                    sx={{ px: 0.5, py: 1.5, pr: 8, borderRadius: 2, alignItems: "flex-start" }}
                  >
                    <Stack spacing={0.5} sx={{ minWidth: 0, flex: 1 }}>
                      <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em", overflowWrap: "anywhere" }}>
                        {template.title || "이름 없음"}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: "anywhere" }}>
                        {total === 0 ? "할 일 없음" : `${doneCount}/${total} 완료`}
                        {preview ? ` · ${preview}` : ""}
                        {total > 1 ? " 외" : ""}
                      </Typography>
                    </Stack>
                  </ListItemButton>
                </ListItem>
              )
            })}
          </List>
        )}
      </ComponentFrame>
    </>
  )
}
