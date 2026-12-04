import type { MouseEventHandler, ReactNode } from "react"
import { Button } from "@mui/material"

type DefaultButtonProps = {
  children: ReactNode
  onClick?: MouseEventHandler<HTMLButtonElement>
}

export const DefaultButton = ({ children, onClick }: DefaultButtonProps) => {
  return (
    <Button variant="contained" color="primary" onClick={onClick}>
      {children}
    </Button>
  )
}
