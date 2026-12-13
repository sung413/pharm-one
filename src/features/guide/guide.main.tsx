import ChevronRightIcon from "@mui/icons-material/ChevronRight"
import { List, ListItemButton, ListItemText } from "@mui/material"
import { useNavigate } from "react-router"
import { ComponentFrame } from "@/components/ComponentFrame"
import { MORE_MENUS } from "@/features/guide/menus"

export const GuideMain = () => {
  const navigate = useNavigate()

  return (
    <ComponentFrame>
      <List disablePadding>
        {MORE_MENUS.map((link, index) => (
          <ListItemButton
            key={link.path}
            divider={index < MORE_MENUS.length - 1}
            onClick={() => navigate(link.path)}
            sx={{ px: 1 }}
          >
            <ListItemText primary={link.label} />
            <ChevronRightIcon color="action" />
          </ListItemButton>
        ))}
      </List>
    </ComponentFrame>
  )
}
