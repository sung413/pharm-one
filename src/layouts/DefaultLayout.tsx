import { Box } from "@mui/material";
import { Body } from "@/components/Body";
import { Header } from "@/components/Header";
import { MenuBar } from "@/components/MenuBar";
import { QuickActions } from "@/components/QuickActions";
import { ScrollActivityProvider } from "@/components/scroll-activity";
import { LocationsProvider } from "@/features/location/locations";
import { OrdersProvider } from "@/features/order/orders";
import { SoldoutsProvider } from "@/features/soldout/soldouts";

export const DefaultLayout = () => {
  return (
    <OrdersProvider>
      <LocationsProvider>
        <SoldoutsProvider>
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
            <Header />
            <Body />
            <QuickActions />
            <MenuBar />
          </Box>
          </ScrollActivityProvider>
        </SoldoutsProvider>
      </LocationsProvider>
    </OrdersProvider>
  );
}