import { useEffect, useState } from "react";
import { AppBar, Avatar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';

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

const formatPeriod = (date: Date) =>
  date.getHours() < 12 ? "오전발주 시간대" : "오후발주 시간대";

export const Header = () => {
  const [now, setNow] = useState(() => formatNow(new Date()));
  const [period, setPeriod] = useState(() => formatPeriod(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      const date = new Date();
      setNow(formatNow(date));
      setPeriod(formatPeriod(date));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <AppBar position="static">
      <Toolbar>
        <Avatar>우리약국</Avatar>
        <Typography sx={{ ml: 2 }} variant="h6">{now}</Typography>
        <Typography sx={{ ml: 2 }} variant="h6">{period}</Typography>
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
          <IconButton
            size="large"
            edge="end"
            aria-label="account of current user"
            // aria-controls={menuId}
            aria-haspopup="true"
            // onClick={handleProfileMenuOpen}
            color="inherit"
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};