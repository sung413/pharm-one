import { createContext, useContext, useState, type ReactNode } from "react"

export type TodoItem = {
  id: number
  text: string
  done: boolean
}

export type TodoTemplate = {
  id: number
  title: string
  items: TodoItem[]
}

type TodosContextValue = {
  templates: TodoTemplate[]
  addTemplate: (template: Omit<TodoTemplate, "id">) => number
  updateTemplate: (next: TodoTemplate) => void
  deleteTemplate: (id: number) => void
  completeNext: (id: number) => void
  undoLast: (id: number) => void
  resetTemplate: (id: number) => void
}

const TodosContext = createContext<TodosContextValue | null>(null)

const resetProgress = (template: TodoTemplate): TodoTemplate => ({
  ...template,
  items: template.items.map((item) => ({ ...item, done: false })),
})

export const TodosProvider = ({ children }: { children: ReactNode }) => {
  const [templates, setTemplates] = useState<TodoTemplate[]>([])

  const addTemplate = (template: Omit<TodoTemplate, "id">) => {
    const id = Date.now()
    setTemplates((current) => [...current, { ...template, id }])
    return id
  }

  const updateTemplate = (next: TodoTemplate) => {
    setTemplates((current) => current.map((template) => (template.id === next.id ? next : template)))
  }

  const deleteTemplate = (id: number) => {
    setTemplates((current) => current.filter((template) => template.id !== id))
  }

  const completeNext = (id: number) => {
    setTemplates((current) =>
      current.map((template) => {
        if (template.id !== id) return template
        const index = template.items.findIndex((item) => !item.done)
        if (index < 0) return template
        return {
          ...template,
          items: template.items.map((item, itemIndex) => (itemIndex === index ? { ...item, done: true } : item)),
        }
      }),
    )
  }

  const undoLast = (id: number) => {
    setTemplates((current) =>
      current.map((template) => {
        if (template.id !== id) return template
        const index = template.items.findLastIndex((item) => item.done)
        if (index < 0) return template
        return {
          ...template,
          items: template.items.map((item, itemIndex) => (itemIndex === index ? { ...item, done: false } : item)),
        }
      }),
    )
  }

  const resetTemplate = (id: number) => {
    setTemplates((current) => current.map((template) => (template.id === id ? resetProgress(template) : template)))
  }

  return (
    <TodosContext.Provider
      value={{ templates, addTemplate, updateTemplate, deleteTemplate, completeNext, undoLast, resetTemplate }}
    >
      {children}
    </TodosContext.Provider>
  )
}

export const useTodos = () => {
  const value = useContext(TodosContext)
  if (!value) throw new Error("TodosProvider가 필요합니다.")
  return value
}
