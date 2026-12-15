import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import { Button } from "@mui/material"
import { useNavigate } from "react-router"

type BackBarProps = {
  label: string
}

export const BackBar = ({ label }: BackBarProps) => {
  const navigate = useNavigate()

  return (
    <Button
      onClick={() => navigate("/guide")}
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
