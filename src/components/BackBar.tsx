import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import { Button } from "@mui/material"
import { useNavigate } from "react-router"

type BackBarProps = {
  label: string
  to?: string | -1
}

export const BackBar = ({ label, to = "/guide" }: BackBarProps) => {
  const navigate = useNavigate()

  return (
    <Button
      onClick={() => {
        if (to === -1) navigate(-1)
        else navigate(to)
      }}
      startIcon={<ArrowBackIcon />}
      aria-label={`${label}에서 뒤로`}
      sx={{
        alignSelf: "center",
        flexShrink: 0,
        color: "text.primary",
        fontWeight: 700,
        fontSize: "1rem",
        px: 1,
      }}
    >
      {label}
    </Button>
  )
}
