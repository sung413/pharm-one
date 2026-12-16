import type { MouseEventHandler, ReactNode } from "react"
import { Button } from "@mui/material"

type DefaultButtonProps = {
  children: ReactNode
  onClick?: MouseEventHandler<HTMLButtonElement>
  type?: "button" | "submit"
  disabled?: boolean
  fullWidth?: boolean
  /** 기본(핑크 배경·흰 글자)과 반대로 흰 배경·핑크 글자로 표시합니다. */
  inverted?: boolean
  "aria-label"?: string
}

export const DefaultButton = ({
  children,
  onClick,
  type = "button",
  disabled,
  fullWidth,
  inverted = false,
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
      sx={
        inverted
          ? {
              bgcolor: "primary.light",
              color: "primary.dark",
              boxShadow: "none",
              "&:hover": {
                bgcolor: "primary.main",
                color: "primary.contrastText",
                boxShadow: "none",
              },
            }
          : undefined
      }
    >
      {children}
    </Button>
  )
}
