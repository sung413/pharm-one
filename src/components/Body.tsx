import { createContext, useContext, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Box, Stack } from "@mui/material";
import { Outlet, useLocation } from "react-router";
import { BackBar } from "@/components/BackBar";
import { useScrollActivity } from "@/components/scroll-activity";
import { MORE_MENUS } from "@/features/guide/menus";

const PageActionSlotContext = createContext<HTMLElement | null>(null);

export const usePageAction = (action: ReactNode) => {
  const slot = useContext(PageActionSlotContext);
  if (!slot) return null;
  return createPortal(action, slot);
};

export const Body = () => {
  const { pathname } = useLocation();
  const { onScroll } = useScrollActivity();
  const menu = MORE_MENUS.find((item) => item.path === pathname);
  const pageTitle = menu?.label ?? (pathname === "/staff" ? "직원 관리" : null);
  const [pageActionSlot, setPageActionSlot] = useState<HTMLElement | null>(null);

  return (
    <PageActionSlotContext.Provider value={pageActionSlot}>
    <Stack 
      spacing={1}
      onScroll={onScroll}
      sx={{
        flex: 1,
        minHeight: 0,
        overflow: "auto",
        px: 2,
        pt: 2,
        pb: 9,
        backgroundColor: "background.default",
      }}
    >
      <Box
        sx={{
          display: pageTitle ? "block" : "none",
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
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
          {pageTitle ? (
            <BackBar label={pageTitle} to={pathname === "/staff" ? -1 : "/guide"} />
          ) : null}
          <Box ref={setPageActionSlot} sx={{ display: "flex", alignItems: "center", flexShrink: 0 }} />
        </Stack>
      </Box>
      <Outlet />
    </Stack>
    </PageActionSlotContext.Provider>
  )
}