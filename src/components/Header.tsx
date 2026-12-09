import { useEffect, useState } from "react";
import { AppBar, Avatar, Box, IconButton, Toolbar } from "@mui/material";
import SettingsIcon from '@mui/icons-material/Settings';
import { OrderPeriodIcon } from "@/components/icons/OrderPeriodIcon";
import appIcon from "@/assets/app-icon.svg";

type OrderPeriod = "morning" | "afternoon";

const getOrderPeriod = (date: Date): OrderPeriod =>
  date.getHours() < 12 ? "morning" : "afternoon";

export const Header = () => {
  const [period, setPeriod] = useState<OrderPeriod>(() => getOrderPeriod(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      const date = new Date();
      setPeriod(getOrderPeriod(date));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <AppBar
      position="static"
      elevation={0}
      color="inherit"
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar>
        <Avatar alt="우리약국" src={appIcon}>
          우리약국
        </Avatar>
        <Box sx={{ flexGrow: 1 }} />
        <OrderPeriodIcon 
          period={period} 
          sx={{ mt: 1 }}
        />
        <IconButton
          size="large"
          edge="end"
          aria-label="설정"
          // aria-controls={menuId}
          aria-haspopup="true"
          // onClick={handleProfileMenuOpen}
          sx={{ color: "text.secondary" }}
        >
          <SettingsIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};