import { useEffect, useState } from "react";
import { AppBar, Avatar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import SettingsIcon from '@mui/icons-material/Settings';
import { OrderPeriodIcon } from "@/components/icons/OrderPeriodIcon";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;

const formatNow = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const weekday = WEEKDAYS[date.getDay()];
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}.${month}.${day} (${weekday}) ${hours}:${minutes}`;
};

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
        <Avatar alt="우리약국" src={`${import.meta.env.BASE_URL}favicon.svg`}>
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