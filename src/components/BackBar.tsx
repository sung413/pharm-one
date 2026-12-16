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
        minWidth: 0,
        px: 0.5,
        color: "text.primary",
        fontWeight: 800,
        fontSize: "1.0625rem",
        letterSpacing: "-0.03em",
        "& .MuiButton-startIcon": {
          mr: 0.25,
          color: "text.primary",
        },
      }}
    >
      {label}
    </Button>
  )
}
