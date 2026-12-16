import { createContext, useContext, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Stack } from "@mui/material";
import { Outlet } from "react-router";
import { useScrollActivity } from "@/components/scroll-activity";

const PageActionSlotContext = createContext<HTMLElement | null>(null);
const PageActionAnchorContext = createContext<(node: HTMLElement | null) => void>(() => {});

export const PageActionProvider = ({ children }: { children: ReactNode }) => {
  const [pageActionSlot, setPageActionSlot] = useState<HTMLElement | null>(null);

  return (
    <PageActionAnchorContext.Provider value={setPageActionSlot}>
      <PageActionSlotContext.Provider value={pageActionSlot}>{children}</PageActionSlotContext.Provider>
    </PageActionAnchorContext.Provider>
  );
};

export const usePageActionAnchor = () => useContext(PageActionAnchorContext);

export const usePageAction = (action: ReactNode) => {
  const slot = useContext(PageActionSlotContext);
  if (!slot) return null;
  return createPortal(action, slot);
};

export const Body = () => {
  const { onScroll } = useScrollActivity();

  return (
    <Stack
      spacing={1.5}
      onScroll={onScroll}
      sx={{
        flex: 1,
        minHeight: 0,
        overflow: "auto",
        overscrollBehavior: "contain",
        px: 2,
        pt: 2,
        pb: 10,
        backgroundColor: "background.default",
      }}
    >
      <Outlet />
    </Stack>
  );
};
