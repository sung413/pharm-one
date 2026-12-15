import type { MouseEventHandler, ReactNode } from "react"
import { Button } from "@mui/material"

type DefaultButtonProps = {
  children: ReactNode
  onClick?: MouseEventHandler<HTMLButtonElement>
  "aria-label"?: string
}

export const DefaultButton = ({ children, onClick, "aria-label": ariaLabel }: DefaultButtonProps) => {
  return (
    <Button variant="contained" color="primary" onClick={onClick} aria-label={ariaLabel}>
      {children}
    </Button>
  )
}
