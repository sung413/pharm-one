import ChevronRightIcon from "@mui/icons-material/ChevronRight"
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined"
import ChecklistOutlinedIcon from "@mui/icons-material/ChecklistOutlined"
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined"
import MedicationOutlinedIcon from "@mui/icons-material/MedicationOutlined"
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined"
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined"
import { Box, Stack, Typography } from "@mui/material"
import type { ElementType } from "react"
import { useNavigate } from "react-router"
import { ComponentFrame } from "@/components/ComponentFrame"
import { MORE_MENUS } from "@/features/guide/menus"

const MENU_META: Record<(typeof MORE_MENUS)[number]["path"], { caption: string; Icon: ElementType }> = {
  "/notice": { caption: "약국에 공유할 소식을 확인해요", Icon: CampaignOutlinedIcon },
  "/schedule": { caption: "달력으로 일정을 등록하고 공유해요", Icon: EventAvailableOutlinedIcon },
  "/manual": { caption: "조제와 운영 기준을 모아 두어요", Icon: MenuBookOutlinedIcon },
  "/location": { caption: "약 이름으로 위치를 찾아요", Icon: PlaceOutlinedIcon },
  "/soldout": { caption: "품절과 대체 안내를 확인해요", Icon: MedicationOutlinedIcon },
  "/todo": { caption: "반복되는 일을 차례로 처리해요", Icon: ChecklistOutlinedIcon },
}

export const GuideMain = () => {
  const navigate = useNavigate()

  return (
    <>
      <Stack spacing={0.5} sx={{ px: 0.5, pt: 0.5 }}>
        <Typography sx={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.25 }}>
          더보기
        </Typography>
        <Typography variant="body2" color="text.secondary">
          약국 운영에 필요한 자료를 여기서 관리해요
        </Typography>
      </Stack>
      <ComponentFrame>
        <Stack spacing={0.5}>
          {MORE_MENUS.map((link) => {
            const meta = MENU_META[link.path]
            const Icon = meta.Icon

            return (
              <Box
                key={link.path}
                component="button"
                type="button"
                onClick={() => navigate(link.path)}
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: 0.5,
                  py: 1.25,
                  border: 0,
                  borderRadius: "14px",
                  bgcolor: "transparent",
                  color: "inherit",
                  textAlign: "left",
                  cursor: "pointer",
                  font: "inherit",
                  "&:hover": { bgcolor: "action.hover" },
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: "12px",
                    bgcolor: "primary.light",
                    color: "primary.main",
                  }}
                >
                  <Icon fontSize="small" />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 800, letterSpacing: "-0.03em" }}>{link.label}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {meta.caption}
                  </Typography>
                </Box>
                <ChevronRightIcon sx={{ color: "#B0B8C1" }} />
              </Box>
            )
          })}
        </Stack>
      </ComponentFrame>
    </>
  )
}
