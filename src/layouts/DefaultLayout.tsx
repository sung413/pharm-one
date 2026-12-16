import { useEffect } from "react";
import { Box } from "@mui/material";
import { useSearchParams } from "react-router";
import { Body, PageActionProvider, usePageComposeAnchor } from "@/components/Body";
import { composeFabSlotSx } from "@/components/ComposeFab";
import { Header } from "@/components/Header";
import { MenuBar } from "@/components/MenuBar";
import { QuickActions } from "@/components/QuickActions";
import { ScrollActivityProvider } from "@/components/scroll-activity";
import { decodeInvite, useAuth } from "@/features/auth/auth";
import { AuthScreen, InviteScreen } from "@/features/auth/login";
import { HandoversProvider } from "@/features/handover/handovers";
import { LocationsProvider } from "@/features/location/locations";
import { OrdersProvider } from "@/features/order/orders";
import { SchedulesProvider } from "@/features/schedule/schedules";
import { SoldoutsProvider } from "@/features/soldout/soldouts";
import { TodosProvider } from "@/features/todo/todos";

const PageComposeSlot = () => {
  const setCompose = usePageComposeAnchor();
  return <Box ref={setCompose} sx={composeFabSlotSx} />;
};

export const DefaultLayout = () => {
  const { status, profile } = useAuth();
  const [params, setParams] = useSearchParams();
  const token = params.get("in") ?? "";
  const invite = decodeInvite(token);
  const pendingInvite = invite && profile?.id !== invite.id ? invite : null;
  const showApp = status === "ready" && !pendingInvite;

  useEffect(() => {
    if (!token || !invite || profile?.id !== invite.id) return;
    const next = new URLSearchParams(params);
    next.delete("in");
    setParams(next, { replace: true });
  }, [token, profile?.id, invite, params, setParams]);

  return (
    <OrdersProvider>
      <HandoversProvider>
        <LocationsProvider>
          <SoldoutsProvider>
            <TodosProvider>
              <SchedulesProvider>
                <ScrollActivityProvider>
                  <Box
                    sx={{
                      position: "relative",
                      flex: 1,
                      minHeight: 0,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box
                      aria-hidden={!showApp}
                      inert={!showApp ? true : undefined}
                      sx={{
                        display: showApp ? "flex" : "none",
                        flex: 1,
                        minHeight: 0,
                        flexDirection: "column",
                      }}
                    >
                      <PageActionProvider>
                        <Header />
                        <Body />
                        <PageComposeSlot />
                        <QuickActions />
                        <MenuBar />
                      </PageActionProvider>
                    </Box>
                    {showApp ? null : pendingInvite ? (
                      <InviteScreen
                        invite={pendingInvite}
                        onCancel={() => {
                          const next = new URLSearchParams(params);
                          next.delete("in");
                          setParams(next, { replace: true });
                        }}
                      />
                    ) : (
                      <AuthScreen />
                    )}
                  </Box>
                </ScrollActivityProvider>
              </SchedulesProvider>
            </TodosProvider>
          </SoldoutsProvider>
        </LocationsProvider>
      </HandoversProvider>
    </OrdersProvider>
  );
}