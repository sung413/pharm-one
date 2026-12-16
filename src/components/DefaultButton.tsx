import type { MouseEventHandler, ReactNode } from "react"
import { Button } from "@mui/material"

type DefaultButtonProps = {
  children: ReactNode
  onClick?: MouseEventHandler<HTMLButtonElement>
  type?: "button" | "submit"
  disabled?: boolean
  fullWidth?: boolean
  "aria-label"?: string
}

export const DefaultButton = ({
  children,
  onClick,
  type = "button",
  disabled,
  fullWidth,
  "aria-label": ariaLabel,
}: DefaultButtonProps) => {
  return (
    <Button
      variant="contained"
      color="primary"
      type={type}
      disabled={disabled}
      fullWidth={fullWidth}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </Button>
  )
}
