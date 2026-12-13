import { Box, Stack } from "@mui/material";
import { Outlet, useLocation } from "react-router";
import { BackBar } from "@/components/BackBar";
import { MORE_MENUS } from "@/features/guide/menus";

export const Body = () => {
  const { pathname } = useLocation();
  const menu = MORE_MENUS.find((item) => item.path === pathname);

  return (
    <Stack 
      spacing={1}
      sx={{
        flex: 1,
        minHeight: 0,
        overflow: "auto",
        p: 2,
        backgroundColor: "background.default",
      }}
    >
      {menu ? (
        <Box
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 1,
            mx: -2,
            mt: -2,
            px: 1,
            py: 0.5,
            bgcolor: "background.default",
          }}
        >
          <BackBar label={menu.label} />
        </Box>
      ) : null}
      <Outlet />
    </Stack>
  )
}