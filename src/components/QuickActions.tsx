import { useState } from "react"
import SearchIcon from "@mui/icons-material/Search"
import { Drawer, Fab, List, ListItemButton, ListItemText, Stack, TextField, Typography } from "@mui/material"
import { useLocations } from "@/features/location/locations"
import { useScrollActivity } from "@/components/scroll-activity"

const MENU_HEIGHT = 68
const FAB_GAP = 12

const sheetPaperSx = {
  width: "100%",
  borderTopLeftRadius: 20,
  borderTopRightRadius: 20,
  overflow: "hidden",
}

export const QuickActions = () => {
  const { hidden } = useScrollActivity()
  const { records } = useLocations()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")

  const keyword = query.trim().toLowerCase()
  const matches = keyword
    ? records.filter((record) => record.name.toLowerCase().includes(keyword))
    : []

  const openSearch = () => {
    setMenuOpen(false)
    setQuery("")
    setSearchOpen(true)
  }

  return (
    <>
      <Fab
        size="small"
        color="primary"
        aria-label="빠른 기능"
        onClick={() => setMenuOpen(true)}
        sx={{
          position: "absolute",
          right: 16,
          bottom: MENU_HEIGHT + FAB_GAP,
          zIndex: 2,
          opacity: hidden ? 0 : 1,
          transform: hidden ? "translateY(12px)" : "none",
          pointerEvents: hidden ? "none" : "auto",
          transition: "opacity 160ms ease, transform 160ms ease",
        }}
      >
        <SearchIcon />
      </Fab>

      <Drawer
        anchor="bottom"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        slotProps={{ paper: { sx: sheetPaperSx } }}
      >
        <Stack spacing={1} sx={{ px: 2, pt: 1.5, pb: 2 }}>
          <Stack
            sx={{
              width: 36,
              height: 4,
              borderRadius: 999,
              bgcolor: "divider",
              alignSelf: "center",
            }}
          />
          <Typography sx={{ fontWeight: 700 }}>빠른 기능</Typography>
          <List disablePadding>
            <ListItemButton onClick={openSearch} sx={{ px: 1, borderRadius: 2 }}>
              <ListItemText
                primary="약 위치 찾기"
                secondary="약 이름을 입력하면 좌표가 바로 나옵니다."
              />
            </ListItemButton>
          </List>
        </Stack>
      </Drawer>

      <Drawer
        anchor="bottom"
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        slotProps={{
          paper: {
            sx: {
              ...sheetPaperSx,
              maxHeight: "70svh",
              overflowY: "auto",
            },
          },
        }}
      >
        <Stack spacing={1} sx={{ px: 2, pt: 1.5, pb: 2, minHeight: 0 }}>
          <Stack
            sx={{
              width: 36,
              height: 4,
              borderRadius: 999,
              bgcolor: "divider",
              alignSelf: "center",
              flexShrink: 0,
            }}
          />
          <Typography sx={{ fontWeight: 700, flexShrink: 0 }}>약 위치 찾기</Typography>
          <TextField
            autoFocus
            size="small"
            placeholder="약 이름"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Stack spacing={1} sx={{ minHeight: 0, overflowY: "auto" }}>
            {keyword === "" ? (
              <Typography variant="body2" color="text.secondary">
                약 이름을 입력하면 좌표가 나옵니다.
              </Typography>
            ) : matches.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                검색된 약 위치가 없습니다.
              </Typography>
            ) : (
              matches.map((record) => (
                <Stack key={record.id} spacing={0.25} sx={{ py: 1 }}>
                  <Typography sx={{ overflowWrap: "anywhere" }}>{record.name}</Typography>
                  <Typography sx={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>
                    {record.location}
                  </Typography>
                </Stack>
              ))
            )}
          </Stack>
        </Stack>
      </Drawer>
    </>
  )
}
